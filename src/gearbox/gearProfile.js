// 2D outline of an involute gear, as a closed polygon of [x, y] points.
// Pure math with no rendering, so it can be tested on its own.
//
// Terms used below:
//   module         tooth size: pitch diameter divided by the number of teeth
//   pitch circle   the circle on which two meshing gears roll against each other
//   base circle    the circle the involute tooth flank is unwound from
//   addendum       how far a tooth rises above the pitch circle
//   dedendum       how far the gap between teeth drops below the pitch circle
//   pressure angle the angle at which the teeth push on each other, 20 degrees is the standard

// The "involute function": the polar angle swept by an involute curve
// by the time it reaches the point where its pressure angle is `angle`.
const involute = (angle) => Math.tan(angle) - angle;

const polarPoint = (radius, angle) => [radius * Math.cos(angle), radius * Math.sin(angle)];

// Number of straight segments used to approximate each curved part of a tooth.
const FLANK_SEGMENTS = 8;
const ARC_SEGMENTS = 3;

// Returns the outline of a gear centred on the origin, with one tooth centred on the +x axis.
// Points run counter-clockwise.
//
// `backlash` narrows every tooth by that fraction of the tooth pitch, leaving a small gap
// between meshing flanks so they never overlap on screen.
//
// A ring gear's opening is the same shape with addendum and dedendum swapped,
// see ringGearOpeningProfile below.
export const gearProfile = ({ teeth, module, pressureAngle, addendum, dedendum, backlash = 0 }) => {
    const pitchRadius = (module * teeth) / 2;
    const baseRadius = pitchRadius * Math.cos(pressureAngle);
    const tipRadius = pitchRadius + addendum;
    const rootRadius = pitchRadius - dedendum;
    const toothPitchAngle = (2 * Math.PI) / teeth;

    // Half the angle a tooth covers on the pitch circle: a quarter of the pitch, minus the backlash.
    const halfToothAtPitch = (toothPitchAngle / 4) * (1 - 2 * backlash);
    // Half the angle a tooth covers on the base circle, where it is widest.
    const halfToothAtBase = halfToothAtPitch + involute(pressureAngle);

    // Half the angle the tooth covers at a given radius on its involute flank.
    const halfToothAt = (radius) => halfToothAtBase - involute(Math.acos(baseRadius / radius));

    // The involute only exists outside the base circle.
    // If the root is below it, the flank continues straight down along a radius.
    const flankStartRadius = Math.max(baseRadius, rootRadius);
    const halfToothAtRoot = halfToothAt(flankStartRadius);

    if (halfToothAt(tipRadius) <= 0) {
        throw new Error(`A ${teeth}-tooth gear with these proportions has pointed teeth.`);
    }
    if (halfToothAtRoot >= toothPitchAngle / 2) {
        throw new Error(`A ${teeth}-tooth gear with these proportions has no gap between teeth.`);
    }

    const points = [];

    for (let tooth = 0; tooth < teeth; tooth++) {
        const centre = tooth * toothPitchAngle;

        // Rising flank, from the root up to the tip.
        if (rootRadius < flankStartRadius) {
            points.push(polarPoint(rootRadius, centre - halfToothAtRoot));
        }
        for (let step = 0; step <= FLANK_SEGMENTS; step++) {
            const radius = flankStartRadius + ((tipRadius - flankStartRadius) * step) / FLANK_SEGMENTS;
            points.push(polarPoint(radius, centre - halfToothAt(radius)));
        }

        // Across the tip. The end points were added by the two flanks.
        const halfToothAtTip = halfToothAt(tipRadius);
        for (let step = 1; step < ARC_SEGMENTS; step++) {
            const angle = centre - halfToothAtTip + (2 * halfToothAtTip * step) / ARC_SEGMENTS;
            points.push(polarPoint(tipRadius, angle));
        }

        // Falling flank, from the tip back down to the root.
        for (let step = FLANK_SEGMENTS; step >= 0; step--) {
            const radius = flankStartRadius + ((tipRadius - flankStartRadius) * step) / FLANK_SEGMENTS;
            points.push(polarPoint(radius, centre + halfToothAt(radius)));
        }
        if (rootRadius < flankStartRadius) {
            points.push(polarPoint(rootRadius, centre + halfToothAtRoot));
        }

        // Along the root to the start of the next tooth. The end points belong to the flanks.
        const rootStart = centre + halfToothAtRoot;
        const rootEnd = centre + toothPitchAngle - halfToothAtRoot;
        for (let step = 1; step < ARC_SEGMENTS; step++) {
            const angle = rootStart + ((rootEnd - rootStart) * step) / ARC_SEGMENTS;
            points.push(polarPoint(rootRadius, angle));
        }
    }

    return points;
};

// Outline of an ordinary gear with teeth on the outside (the sun and the planets).
export const externalGearProfile = ({ teeth, module, pressureAngle, backlash }) => {
    return gearProfile({
        teeth,
        module,
        pressureAngle,
        addendum: module,
        dedendum: 1.25 * module,
        backlash,
    });
};

// Outline of the opening in a ring gear, whose teeth point inwards.
//
// The gaps of a ring gear have exactly the shape of the teeth of an ordinary gear with the
// same tooth count, so the opening is an ordinary gear outline with the proportions swapped:
// the opening's "teeth" are the ring's gaps (deep), and its "gaps" are the ring's teeth (short).
// A negative backlash widens the opening's teeth, which narrows the ring's own teeth.
export const ringGearOpeningProfile = ({ teeth, module, pressureAngle, backlash }) => {
    return gearProfile({
        teeth,
        module,
        pressureAngle,
        addendum: 1.25 * module,
        dedendum: module,
        backlash: -backlash,
    });
};

// Outline of a plain circle, used for the holes in the gears and the outside of the ring.
export const circleProfile = (radius, segments = 72) => {
    const points = [];
    for (let step = 0; step < segments; step++) {
        points.push(polarPoint(radius, (2 * Math.PI * step) / segments));
    }
    return points;
};
