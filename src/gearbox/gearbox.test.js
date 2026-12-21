import { describe, expect, test } from 'vitest';
import { GEARBOX } from './gearboxConfig';
import { externalGearProfile, gearProfile, ringGearOpeningProfile } from './gearProfile';
import { describeParts } from './partDescriptions';
import { checkToothCounts, gearboxPose, gearboxSpeeds, planetOffsets, planetOrbitRadius } from './planetaryKinematics';

// --- Small geometry helpers used only by these tests ---

const isInside = (point, polygon) => {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const crosses = yi > point[1] !== yj > point[1];
    if (crosses && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
};

const distanceToOutline = (point, polygon) => {
  let nearest = Infinity;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, ay] = polygon[j];
    const [bx, by] = polygon[i];
    const dx = bx - ax;
    const dy = by - ay;
    const along = Math.max(0, Math.min(1, ((point[0] - ax) * dx + (point[1] - ay) * dy) / (dx * dx + dy * dy)));
    nearest = Math.min(nearest, Math.hypot(point[0] - ax - along * dx, point[1] - ay - along * dy));
  }
  return nearest;
};

// Rotates an outline about its own centre, then moves that centre to (x, y).
const place = (outline, rotation, x, y) => {
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  return outline.map(([px, py]) => [x + px * cos - py * sin, y + px * sin + py * cos]);
};

// How far any corner of `a` pokes into `b`, or of `b` into `a`. Zero means they do not overlap.
const overlapDepth = (a, b) => {
  let deepest = 0;
  for (const point of a) {
    if (isInside(point, b)) {
      deepest = Math.max(deepest, distanceToOutline(point, b));
    }
  }
  for (const point of b) {
    if (isInside(point, a)) {
      deepest = Math.max(deepest, distanceToOutline(point, a));
    }
  }
  return deepest;
};

// How far any corner of `inner` pokes outside `opening`, or of `opening` into `inner`.
const escapeDepth = (inner, opening) => {
  let deepest = 0;
  for (const point of inner) {
    if (!isInside(point, opening)) {
      deepest = Math.max(deepest, distanceToOutline(point, opening));
    }
  }
  for (const point of opening) {
    if (isInside(point, inner)) {
      deepest = Math.max(deepest, distanceToOutline(point, inner));
    }
  }
  return deepest;
};

const smallestGap = (a, b) => {
  let nearest = Infinity;
  for (const point of a) {
    nearest = Math.min(nearest, distanceToOutline(point, b));
  }
  return nearest;
};

const shape = { module: GEARBOX.module, pressureAngle: GEARBOX.pressureAngle, backlash: GEARBOX.backlash };
const sun = externalGearProfile({ teeth: GEARBOX.sunTeeth, ...shape });
const planet = externalGearProfile({ teeth: GEARBOX.planetTeeth, ...shape });
const ringOpening = ringGearOpeningProfile({ teeth: GEARBOX.ringTeeth, ...shape });
const orbitRadius = planetOrbitRadius(GEARBOX);

// Sun angles covering several teeth passing through each mesh.
const sunAngles = [];
const sunToothPitch = (2 * Math.PI) / GEARBOX.sunTeeth;
for (let step = 0; step < 36; step++) {
  sunAngles.push((3 * sunToothPitch * step) / 36);
}

const placePlanet = (pose) => {
  return place(planet, pose.rotation, orbitRadius * Math.cos(pose.orbitAngle), orbitRadius * Math.sin(pose.orbitAngle));
};

describe('tooth counts', () => {
  test('the configured gearbox is a valid planetary set', () => {
    expect(() => checkToothCounts(GEARBOX)).not.toThrow();
  });

  test('a ring that does not fit the sun and planets is rejected', () => {
    expect(() => checkToothCounts({ ...GEARBOX, ringTeeth: 76 })).toThrow(/Ring teeth/);
  });

  test('more planets than fit around the sun are rejected', () => {
    expect(() => checkToothCounts({ ...GEARBOX, planetCount: 8 })).toThrow(/too large or too many/);
  });
});

describe('reference calculator values', () => {
  const speeds = gearboxSpeeds(GEARBOX);

  test('pitch diameters are 68 / 40 / 148 mm', () => {
    expect(GEARBOX.module * GEARBOX.sunTeeth).toBe(68);
    expect(GEARBOX.module * GEARBOX.planetTeeth).toBe(40);
    expect(GEARBOX.module * GEARBOX.ringTeeth).toBe(148);
  });

  test('the sun-to-planet centre distance is 54 mm', () => {
    expect(planetOrbitRadius(GEARBOX)).toBe(54);
  });

  test('the ratio is 3.176 : 1 and a 5 rpm input gives a 1.57 rpm output', () => {
    expect(speeds.ratio).toBeCloseTo(3.176, 3);
    expect(speeds.sun).toBe(5);
    expect(speeds.carrier).toBeCloseTo(1.57, 2);
  });

  test('each planet spins backwards at 4.25 rpm', () => {
    expect(speeds.planet).toBeCloseTo(-4.25, 12);
  });
});

describe('gear outline', () => {
  test('every point lies between the root circle and the tip circle', () => {
    const pitchRadius = (GEARBOX.module * GEARBOX.sunTeeth) / 2;
    for (const [x, y] of sun) {
      const radius = Math.hypot(x, y);
      expect(radius).toBeGreaterThanOrEqual(pitchRadius - 1.25 * GEARBOX.module - 1e-9);
      expect(radius).toBeLessThanOrEqual(pitchRadius + GEARBOX.module + 1e-9);
    }
  });

  test('the outline repeats exactly once per tooth', () => {
    const pointsPerTooth = sun.length / GEARBOX.sunTeeth;
    expect(Number.isInteger(pointsPerTooth)).toBe(true);
    const turned = place(sun.slice(0, pointsPerTooth), sunToothPitch, 0, 0);
    turned.forEach(([x, y], index) => {
      expect(x).toBeCloseTo(sun[pointsPerTooth + index][0], 9);
      expect(y).toBeCloseTo(sun[pointsPerTooth + index][1], 9);
    });
  });

  test('teeth that would come to a point are rejected', () => {
    // Teeth twice the normal height narrow to nothing before they reach their tip.
    const tooTall = { teeth: 12, module: 1, pressureAngle: GEARBOX.pressureAngle, addendum: 2, dedendum: 1.25 };
    expect(() => gearProfile(tooTall)).toThrow(/pointed/);
  });
});

describe('motion', () => {
  test('the carrier turns at sun speed times sun / (sun + ring)', () => {
    const before = gearboxPose(GEARBOX, 0).carrierAngle;
    const after = gearboxPose(GEARBOX, 1).carrierAngle;
    expect(after - before).toBeCloseTo(GEARBOX.sunTeeth / (GEARBOX.sunTeeth + GEARBOX.ringTeeth), 12);
  });

  test('the configured planets are exactly 120 degrees apart', () => {
    const degrees = planetOffsets(GEARBOX).map((offset) => (offset * 180) / Math.PI);
    expect(degrees[0]).toBeCloseTo(0, 9);
    expect(degrees[1]).toBeCloseTo(120, 9);
    expect(degrees[2]).toBeCloseTo(240, 9);
  });

  test('tooth counts that do not divide evenly get the nearest positions that mesh', () => {
    // 30 + 70 teeth gives 100 possible positions, which three planets cannot share equally,
    // so they sit at positions 0, 33 and 67: within 1.2 degrees of even.
    const degrees = planetOffsets({ sunTeeth: 30, ringTeeth: 70, planetCount: 3 }).map((offset) => (offset * 180) / Math.PI);
    expect(degrees[1]).toBeCloseTo(118.8, 9);
    expect(degrees[2]).toBeCloseTo(241.2, 9);
  });

  test('no planet ever overlaps the sun', () => {
    for (const sunAngle of sunAngles) {
      const sunPlaced = place(sun, sunAngle, 0, 0);
      for (const pose of gearboxPose(GEARBOX, sunAngle).planets) {
        expect(overlapDepth(placePlanet(pose), sunPlaced)).toBe(0);
      }
    }
  });

  test('no planet ever cuts into the ring', () => {
    for (const sunAngle of sunAngles) {
      for (const pose of gearboxPose(GEARBOX, sunAngle).planets) {
        expect(escapeDepth(placePlanet(pose), ringOpening)).toBe(0);
      }
    }
  });

  test('the teeth really are engaged, not just clear of each other', () => {
    // The tooth pitch is about 3.14 modules, so a gap this small means flanks are side by side.
    // It is not zero because of the backlash, and because below a planet's base circle the
    // flank is drawn as a straight line, which leaves slightly more room than a real cut gear.
    for (const sunAngle of sunAngles) {
      const sunPlaced = place(sun, sunAngle, 0, 0);
      for (const pose of gearboxPose(GEARBOX, sunAngle).planets) {
        const planetPlaced = placePlanet(pose);
        expect(smallestGap(planetPlaced, sunPlaced)).toBeLessThan(0.15 * GEARBOX.module);
        expect(smallestGap(planetPlaced, ringOpening)).toBeLessThan(0.15 * GEARBOX.module);
      }
    }
  });

  test('a planet turned half a tooth out of step does collide, so the checks above can fail', () => {
    const sunPlaced = place(sun, 0, 0, 0);
    const [pose] = gearboxPose(GEARBOX, 0).planets;
    const halfTooth = Math.PI / GEARBOX.planetTeeth;
    const misplaced = placePlanet({ orbitAngle: pose.orbitAngle, rotation: pose.rotation + halfTooth });
    expect(overlapDepth(misplaced, sunPlaced)).toBeGreaterThan(0.2 * GEARBOX.module);
    expect(escapeDepth(misplaced, ringOpening)).toBeGreaterThan(0.2 * GEARBOX.module);
  });
});

describe('hover guide text', () => {
  const parts = describeParts(GEARBOX);

  test('the sun shows its diameter, teeth and input speed, and spins counter-clockwise', () => {
    expect(parts.sun.lines).toEqual(['Ø 68 mm · 34 teeth', '5 rpm · input']);
    expect(parts.sun.spin).toBe(1);
  });

  test('a planet shows its diameter, spin and orbit, and spins clockwise while orbiting counter-clockwise', () => {
    expect(parts.planet.lines).toEqual(['Ø 40 mm · 20 teeth', 'Spin 4.25 rpm', 'Orbit 1.57 rpm · output']);
    expect(parts.planet.spin).toBe(-1);
    expect(parts.planet.orbit).toBe(1);
  });

  test('the ring shows its diameter, that it is fixed, and the ratio', () => {
    expect(parts.ring.lines).toEqual(['Ø 148 mm · 74 teeth', 'Fixed · ratio 3.18 : 1']);
    expect(parts.ring.spin).toBe(0);
  });
});
