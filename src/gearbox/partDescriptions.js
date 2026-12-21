// The text shown in the guide that appears when a part of the gearbox is hovered.
// Pure data worked out from the settings, with no rendering, so it can be tested on its own.
import { gearboxSpeeds } from './planetaryKinematics';

// Up to two decimals, without trailing zeros: 5, 1.5, 3.75, 3.33.
const formatNumber = (value) => String(Number(value.toFixed(2)));

// For each kind of part: a title, lines of facts, and which way it spins
// (+1 counter-clockwise, -1 clockwise, 0 for a part that does not turn).
export const describeParts = (config) => {
    const speeds = gearboxSpeeds(config);

    const pitchDiameter = (teeth) => `Ø ${formatNumber(config.module * teeth)} mm`;

    return {
        sun: {
            title: 'Sun gear',
            lines: [
                `${pitchDiameter(config.sunTeeth)} · ${config.sunTeeth} teeth`,
                `${formatNumber(Math.abs(speeds.sun))} rpm · input`,
            ],
            spin: Math.sign(speeds.sun),
        },
        planet: {
            title: 'Planet gear',
            lines: [
                `${pitchDiameter(config.planetTeeth)} · ${config.planetTeeth} teeth`,
                `Spin ${formatNumber(Math.abs(speeds.planet))} rpm`,
                `Orbit ${formatNumber(Math.abs(speeds.carrier))} rpm · output`,
            ],
            spin: Math.sign(speeds.planet),
            orbit: Math.sign(speeds.carrier),
        },
        ring: {
            title: 'Ring gear',
            lines: [
                `${pitchDiameter(config.ringTeeth)} · ${config.ringTeeth} teeth`,
                `Fixed · ratio ${formatNumber(speeds.ratio)} : 1`,
            ],
            spin: 0,
        },
    };
};
