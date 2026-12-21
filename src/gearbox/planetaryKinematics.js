// Where every part of a planetary gear set is, for a given angle of the sun gear.
// Pure math with no rendering, so it can be tested on its own.
//
// The set has a sun gear in the middle, planet gears around it, and a fixed ring gear outside.
// Every gear is drawn with one tooth centred on its own +x axis (see gearProfile.js),
// and all angles are in radians, counter-clockwise.

// Throws if the tooth counts cannot form a working planetary set.
export const checkToothCounts = ({ sunTeeth, planetTeeth, ringTeeth, planetCount }) => {
    // The sun, a planet, and the planet again must span exactly from the centre to the ring.
    if (ringTeeth !== sunTeeth + 2 * planetTeeth) {
        throw new Error('Ring teeth must equal sun teeth plus twice the planet teeth.');
    }
    // Evenly spaced planets only all mesh at once if this divides exactly.
    if ((sunTeeth + ringTeeth) % planetCount !== 0) {
        throw new Error('Sun teeth plus ring teeth must be divisible by the number of planets.');
    }
};

// Distance from the centre of the set to the centre of each planet.
export const planetOrbitRadius = ({ sunTeeth, planetTeeth, module }) => {
    return (module * (sunTeeth + planetTeeth)) / 2;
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
export const gearboxPose = ({ sunTeeth, planetTeeth, ringTeeth, planetCount }, sunAngle) => {
    const carrierAngle = (sunAngle * sunTeeth + Math.PI * (1 - planetTeeth)) / (sunTeeth + ringTeeth);

    const planets = [];
    for (let index = 0; index < planetCount; index++) {
        const orbitAngle = carrierAngle + (2 * Math.PI * index) / planetCount;
        const rotation =
            orbitAngle + Math.PI - Math.PI / planetTeeth + ((orbitAngle - sunAngle) * sunTeeth) / planetTeeth;
        planets.push({ orbitAngle, rotation });
    }

    return { carrierAngle, planets };
};
