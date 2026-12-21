// Every number that defines the gearbox, in one place.
// Lengths are in millimetres, speeds in revolutions per minute.
//
// The tooth counts, module and input speed come from a planetary gear calculator:
// 34 / 20 / 74 teeth at module 2 gives pitch diameters of 68 / 40 / 148 mm,
// a 54 mm sun-to-planet centre distance, and a 3.176 : 1 reduction from sun to carrier.
// 34 + 74 divides by the three planets, so they sit exactly 120 degrees apart.
export const GEARBOX = {
    sunTeeth: 34,
    planetTeeth: 20,
    // Must equal sunTeeth + 2 * planetTeeth.
    ringTeeth: 74,
    planetCount: 3,

    // Tooth size: pitch diameter divided by the number of teeth.
    module: 2,
    pressureAngle: (20 * Math.PI) / 180,
    // Gap left between meshing flanks, as a fraction of the tooth pitch.
    backlash: 0.04,

    // How thick the gears are, front to back.
    thickness: 9,
    // How far the ring gear's body extends beyond the bottom of its gaps.
    ringRimThickness: 4,
    // Radius of the hole in the sun and planets, as a fraction of each gear's pitch radius.
    boreRatio: 0.42,

    // How fast the sun gear is driven. The animation runs at this real speed.
    inputRpm: 5,
};
