// Every number that defines the gearbox, in one place.
// Lengths are in modules (see gearProfile.js), so the whole set scales as one.
// Tooth counts were chosen to resemble a classic three-planet set:
// a sun slightly larger than its planets, inside a ring roughly three times the sun's size.
export const GEARBOX = {
    sunTeeth: 18,
    planetTeeth: 15,
    // Must equal sunTeeth + 2 * planetTeeth, and sunTeeth + ringTeeth must divide by planetCount.
    ringTeeth: 48,
    planetCount: 3,

    module: 1,
    pressureAngle: (20 * Math.PI) / 180,
    // Gap left between meshing flanks, as a fraction of the tooth pitch.
    backlash: 0.04,

    // How thick the gears are, front to back.
    thickness: 3,
    // How far the ring gear's body extends beyond the bottom of its gaps.
    ringRimThickness: 1.4,
    // Radius of the hole in the sun and planets, as a fraction of each gear's pitch radius.
    boreRatio: 0.42,

    // How fast the sun gear turns, in radians per second.
    sunSpeed: 0.7,
};
