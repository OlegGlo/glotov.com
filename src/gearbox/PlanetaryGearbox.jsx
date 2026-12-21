import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

import { ExtrudedPart } from './ExtrudedPart';
import { GearGuide } from './GearGuide';
import { HoverDisc } from './HoverDisc';
import { GEARBOX } from './gearboxConfig';
import { circleProfile, externalGearProfile, ringGearOpeningProfile } from './gearProfile';
import { describeParts } from './partDescriptions';
import { checkToothCounts, gearboxPose, planetOrbitRadius } from './planetaryKinematics';
import { useGuideTour } from './useGuideTour';

checkToothCounts(GEARBOX);

// Everything below depends only on the settings, so it is worked out once.
const toothShape = { module: GEARBOX.module, pressureAngle: GEARBOX.pressureAngle, backlash: GEARBOX.backlash };

const sunOutline = externalGearProfile({ teeth: GEARBOX.sunTeeth, ...toothShape });
const planetOutline = externalGearProfile({ teeth: GEARBOX.planetTeeth, ...toothShape });
const ringOpening = ringGearOpeningProfile({ teeth: GEARBOX.ringTeeth, ...toothShape });

const sunPitchRadius = (GEARBOX.module * GEARBOX.sunTeeth) / 2;
const planetPitchRadius = (GEARBOX.module * GEARBOX.planetTeeth) / 2;
const ringPitchRadius = (GEARBOX.module * GEARBOX.ringTeeth) / 2;
// The bottom of the ring's gaps sits 1.25 modules outside its pitch circle.
const ringOuterRadius = ringPitchRadius + 1.25 * GEARBOX.module + GEARBOX.ringRimThickness;

const sunBoreRadius = sunPitchRadius * GEARBOX.boreRatio;
const planetBoreRadius = planetPitchRadius * GEARBOX.boreRatio;

const sunHoles = [circleProfile(sunBoreRadius)];
const planetHoles = [circleProfile(planetBoreRadius)];
const ringOutline = circleProfile(ringOuterRadius, 144);
const ringHoles = [ringOpening];

const orbitRadius = planetOrbitRadius(GEARBOX);
const startPose = gearboxPose(GEARBOX, 0);
const sunSpeed = (GEARBOX.inputRpm * 2 * Math.PI) / 60;

const descriptions = describeParts(GEARBOX);

// How much of the room it is given the ring gear fills.
const FILL = 0.92;
// Where a guide's text starts: above the ring, a little right of centre, clear of the gears.
const LABEL_X = 0.18 * ringOuterRadius;
const LABEL_Y = 1.12 * ringOuterRadius;
// Pixels kept free between the start of the text and the right edge of the canvas, so the longest line fits.
const LABEL_ROOM = 196;
// Guides are drawn just in front of the gears' front faces,
// far enough out that an arrow's tube lying in this plane clears them.
const GUIDE_DEPTH = GEARBOX.thickness / 2 + 0.6;
// Proportions of the guides' 3D arrows, tied to the tooth size so they suit any gear set.
const ARROW_SIZE = {
    tubeRadius: 0.17 * GEARBOX.module,
    headLength: 1.3 * GEARBOX.module,
    headRadius: 0.5 * GEARBOX.module,
};
// How far a guide's axis arrow reaches, measured from the plane the guides are drawn in:
// it starts well behind the gear, passes through its hole, and ends in front of it.
const AXIS_ARROW = {
    back: GEARBOX.thickness + 10 * GEARBOX.module,
    front: 9 * GEARBOX.module,
};
const setCentre = () => [0, 0];

// The assembled set: a turning sun, planets rolling around it, and a fixed ring.
// Hovering a part shows a guide describing it. With `guideTour` on, the guides also
// show themselves one after another whenever no part is being hovered.
export const PlanetaryGearbox = ({ faceColor, lineColor, accentColor, lineWidth, spinning, guideTour, verticalMargin }) => {

    const sunAngle = useRef(0);
    const sun = useRef(null);
    // Each planet has an outer group that travels around the sun and an inner group that spins.
    const planetPositions = useRef([]);
    const planetSpins = useRef([]);

    // Which part the pointer is on: 'sun', 'ring', a planet's index, or null.
    const [hovered, setHovered] = useState(null);
    const hoverHandlers = (part) => ({
        onHoverStart: () => setHovered(part),
        onHoverEnd: () => setHovered((current) => (current === part ? null : current)),
    });

    // The part whose guide is up: the one under the pointer, or failing that the tour's current stop.
    const toured = useGuideTour(guideTour && hovered === null, GEARBOX.planetCount);
    const shown = hovered ?? toured;

    // The camera maps one unit to one pixel, so this scales the set to fit the room it has.
    // The canvas is taller than that room by `verticalMargin` at top and bottom, for the guides' text.
    const size = useThree((state) => state.size);
    const room = Math.min(size.width, size.height - 2 * verticalMargin);
    const scale = (FILL * room) / (2 * ringOuterRadius);

    // Runs before every frame. Positions are written straight to the 3D objects,
    // which avoids re-rendering React sixty times a second.
    useFrame((state, delta) => {
        if (!spinning) {
            return;
        }
        // Cap the step so the gears do not jump after the tab has been in the background.
        sunAngle.current += sunSpeed * Math.min(delta, 0.1);

        const pose = gearboxPose(GEARBOX, sunAngle.current);
        sun.current.rotation.z = sunAngle.current;
        pose.planets.forEach((planet, index) => {
            planetPositions.current[index].position.x = orbitRadius * Math.cos(planet.orbitAngle);
            planetPositions.current[index].position.y = orbitRadius * Math.sin(planet.orbitAngle);
            planetSpins.current[index].rotation.z = planet.rotation;
        });
    });

    const look = { thickness: GEARBOX.thickness, faceColor, lineColor };
    // The part whose guide is up is drawn with a heavier line.
    const lineWidthFor = (part) => (shown === part ? lineWidth * 1.3 : lineWidth);

    // On a narrow canvas the text starts further left, so it is never cut off at the right edge.
    const labelAnchor = useMemo(() => {
        return [Math.min(LABEL_X, (size.width / 2 - LABEL_ROOM) / scale), LABEL_Y];
    }, [size.width, scale]);

    const guideLook = { labelAnchor, lineColor, accentColor, arrowSize: ARROW_SIZE, axis: AXIS_ARROW };

    return (
        <group scale={scale}>
            <ExtrudedPart outline={ringOutline} holes={ringHoles} lineWidth={lineWidthFor('ring')} {...look} {...hoverHandlers('ring')} />

            <group ref={sun}>
                <ExtrudedPart outline={sunOutline} holes={sunHoles} lineWidth={lineWidthFor('sun')} {...look} {...hoverHandlers('sun')} />
                <HoverDisc radius={sunBoreRadius} {...hoverHandlers('sun')} />
            </group>

            {startPose.planets.map((planet, index) => (
                <group
                    key={index}
                    ref={(object) => { planetPositions.current[index] = object; }}
                    position={[orbitRadius * Math.cos(planet.orbitAngle), orbitRadius * Math.sin(planet.orbitAngle), 0]}
                >
                    <group ref={(object) => { planetSpins.current[index] = object; }} rotation={[0, 0, planet.rotation]}>
                        <ExtrudedPart outline={planetOutline} holes={planetHoles} lineWidth={lineWidthFor(index)} {...look} {...hoverHandlers(index)} />
                        <HoverDisc radius={planetBoreRadius} {...hoverHandlers(index)} />
                    </group>
                </group>
            ))}

            <group position={[0, 0, GUIDE_DEPTH]}>
                {shown === 'sun' && (
                    <GearGuide
                        getCentre={setCentre}
                        pitchRadius={sunPitchRadius}
                        edgeRadius={sunPitchRadius + GEARBOX.module}
                        spinRadius={sunBoreRadius * 0.62}
                        {...descriptions.sun}
                        {...guideLook}
                    />
                )}
                {shown === 'ring' && (
                    <GearGuide
                        getCentre={setCentre}
                        pitchRadius={ringPitchRadius}
                        edgeRadius={ringOuterRadius}
                        {...descriptions.ring}
                        {...guideLook}
                    />
                )}
                {typeof shown === 'number' && (
                    <GearGuide
                        key={shown}
                        getCentre={() => [planetPositions.current[shown].position.x, planetPositions.current[shown].position.y]}
                        pitchRadius={planetPitchRadius}
                        edgeRadius={planetPitchRadius + GEARBOX.module}
                        spinRadius={planetBoreRadius * 0.62}
                        {...descriptions.planet}
                        orbit={{ radius: orbitRadius, direction: descriptions.planet.orbit }}
                        {...guideLook}
                    />
                )}
            </group>
        </group>
    );
};
