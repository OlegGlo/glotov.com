import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

import { ExtrudedPart } from './ExtrudedPart';
import { GEARBOX } from './gearboxConfig';
import { circleProfile, externalGearProfile, ringGearOpeningProfile } from './gearProfile';
import { checkToothCounts, gearboxPose, planetOrbitRadius } from './planetaryKinematics';

checkToothCounts(GEARBOX);

// The outlines depend only on the settings, so they are worked out once.
const toothShape = { module: GEARBOX.module, pressureAngle: GEARBOX.pressureAngle, backlash: GEARBOX.backlash };

const sunOutline = externalGearProfile({ teeth: GEARBOX.sunTeeth, ...toothShape });
const planetOutline = externalGearProfile({ teeth: GEARBOX.planetTeeth, ...toothShape });
const ringOpening = ringGearOpeningProfile({ teeth: GEARBOX.ringTeeth, ...toothShape });

const sunPitchRadius = (GEARBOX.module * GEARBOX.sunTeeth) / 2;
const planetPitchRadius = (GEARBOX.module * GEARBOX.planetTeeth) / 2;
const ringPitchRadius = (GEARBOX.module * GEARBOX.ringTeeth) / 2;
// The bottom of the ring's gaps sits 1.25 modules outside its pitch circle.
const ringOuterRadius = ringPitchRadius + 1.25 * GEARBOX.module + GEARBOX.ringRimThickness;

const sunHoles = [circleProfile(sunPitchRadius * GEARBOX.boreRatio)];
const planetHoles = [circleProfile(planetPitchRadius * GEARBOX.boreRatio)];
const ringOutline = circleProfile(ringOuterRadius, 144);
const ringHoles = [ringOpening];

const orbitRadius = planetOrbitRadius(GEARBOX);
const startPose = gearboxPose(GEARBOX, 0);

// How much of the smaller side of the canvas the ring gear fills.
const FILL = 0.92;

// The assembled set: a turning sun, planets rolling around it, and a fixed ring.
export const PlanetaryGearbox = ({ faceColor, lineColor, lineWidth, spinning }) => {

    const sunAngle = useRef(0);
    const sun = useRef(null);
    const planets = useRef([]);

    // The camera maps one unit to one pixel, so this scales the set to fit whatever room it has.
    const size = useThree((state) => state.size);
    const scale = (FILL * Math.min(size.width, size.height)) / (2 * ringOuterRadius);

    // Runs before every frame. Positions are written straight to the 3D objects,
    // which avoids re-rendering React sixty times a second.
    useFrame((state, delta) => {
        if (!spinning) {
            return;
        }
        // Cap the step so the gears do not jump after the tab has been in the background.
        sunAngle.current += GEARBOX.sunSpeed * Math.min(delta, 0.1);

        const pose = gearboxPose(GEARBOX, sunAngle.current);
        sun.current.rotation.z = sunAngle.current;
        pose.planets.forEach((planet, index) => {
            const object = planets.current[index];
            object.position.x = orbitRadius * Math.cos(planet.orbitAngle);
            object.position.y = orbitRadius * Math.sin(planet.orbitAngle);
            object.rotation.z = planet.rotation;
        });
    });

    const look = { thickness: GEARBOX.thickness, faceColor, lineColor, lineWidth };

    return (
        <group scale={scale}>
            <ExtrudedPart outline={ringOutline} holes={ringHoles} {...look} />

            <group ref={sun}>
                <ExtrudedPart outline={sunOutline} holes={sunHoles} {...look} />
            </group>

            {startPose.planets.map((planet, index) => (
                <group
                    key={index}
                    ref={(object) => { planets.current[index] = object; }}
                    position={[orbitRadius * Math.cos(planet.orbitAngle), orbitRadius * Math.sin(planet.orbitAngle), 0]}
                    rotation={[0, 0, planet.rotation]}
                >
                    <ExtrudedPart outline={planetOutline} holes={planetHoles} {...look} />
                </group>
            ))}
        </group>
    );
};
