// Where every part of a planetary gear set is, and how fast it turns.
// Pure math with no rendering, so it can be tested on its own.
//
// The set has a sun gear in the middle, planet gears around it, and a fixed ring gear outside.
// The planets are held by a carrier, which is the output.
// Every gear is drawn with one tooth centred on its own +x axis (see gearProfile.js),
// and all angles are in radians, counter-clockwise.

// Distance from the centre of the set to the centre of each planet.
export const planetOrbitRadius = ({ sunTeeth, planetTeeth, module }) => {
    return (module * (sunTeeth + planetTeeth)) / 2;
};

// Throws if the tooth counts cannot form a working planetary set.
export const checkToothCounts = ({ sunTeeth, planetTeeth, ringTeeth, planetCount, module }) => {
    // The sun, a planet, and the planet again must span exactly from the centre to the ring.
    if (ringTeeth !== sunTeeth + 2 * planetTeeth) {
        throw new Error('Ring teeth must equal sun teeth plus twice the planet teeth.');
    }
    // Neighbouring planets must not touch: compare the gap between their centres with their tip diameter.
    const centreGap = 2 * planetOrbitRadius({ sunTeeth, planetTeeth, module }) * Math.sin(Math.PI / planetCount);
    const tipDiameter = module * (planetTeeth + 2);
    if (centreGap <= tipDiameter) {
        throw new Error('The planets are too large or too many to fit around the sun.');
    }
};

// Where each planet sits around the carrier, as an angle from the first planet.
//
// A planet only meshes with both the sun and the ring at certain positions:
// whole steps of a full turn divided by (sun teeth + ring teeth).
// If that sum divides by the number of planets they are spaced perfectly evenly.
// If not, each planet takes the nearest position that works, as real gearboxes do,
// which here is at most a fraction of one such step away from even.
export const planetOffsets = ({ sunTeeth, ringTeeth, planetCount }) => {
    const positions = sunTeeth + ringTeeth;
    const offsets = [];
    for (let index = 0; index < planetCount; index++) {
        const nearestPosition = Math.round((index * positions) / planetCount);
        offsets.push((2 * Math.PI * nearestPosition) / positions);
    }
    return offsets;
};

// Returns the position of the planet carrier and of each planet, for a sun gear turned to `sunAngle`.
//
// Both results follow from requiring teeth to sit in gaps where gears touch:
//
// 1. Sun and planet touch on the line between their centres, which points at `orbitAngle`.
//    They turn in opposite directions, so a sun tooth on that line must meet a planet gap.
//    Counting in teeth, the sun's position on the line plus the planet's must be a half.
//
// 2. Planet and ring touch on the same line, further out.
//    A ring gear turns the same way as the gear inside it, so a planet tooth on that line
//    must sit in a ring gap. The ring is fixed with a gap centred on its +x axis.
//
// Solving 1 and 2 together gives the carrier angle, which is the usual planetary gear
// relation: carrier speed = sun speed * sunTeeth / (sunTeeth + ringTeeth).
// Putting that back into 1 gives each planet's own rotation.
export const gearboxPose = (config, sunAngle) => {
    const { sunTeeth, planetTeeth, ringTeeth } = config;
    const carrierAngle = (sunAngle * sunTeeth + Math.PI * (1 - planetTeeth)) / (sunTeeth + ringTeeth);

    const planets = [];
    for (const offset of planetOffsets(config)) {
        const orbitAngle = carrierAngle + offset;
        const rotation =
            orbitAngle + Math.PI - Math.PI / planetTeeth + ((orbitAngle - sunAngle) * sunTeeth) / planetTeeth;
        planets.push({ orbitAngle, rotation });
    }

    return { carrierAngle, planets };
};

// How fast each part turns, in the same unit as `inputRpm`, with the ring held still.
// Positive is counter-clockwise, the direction the sun is driven in.
export const gearboxSpeeds = ({ sunTeeth, planetTeeth, ringTeeth, inputRpm }) => {
    const ratio = (sunTeeth + ringTeeth) / sunTeeth;
    const carrier = inputRpm / ratio;
    // A planet rolls around the inside of the fixed ring, so it spins backwards as it is carried forwards.
    const planet = carrier * (1 - ringTeeth / planetTeeth);
    return { ratio, sun: inputRpm, carrier, planet, ring: 0 };
};
