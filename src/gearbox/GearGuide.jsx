import { useMemo, useRef } from 'react';
import { Html, Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

import { GuideArrow } from './GuideArrow';
import { arcPoints, axisArrowShaft, revealProgress, rotationArrowShaft } from './guideShapes';
import './gearbox.css';

// The curved spin arrow covers this part of a circle. Its opening is at the upper right,
// which is where the axis arrow passes in front of it in the resting view.
const ARC_SPAN_START = (105 * Math.PI) / 180;
const ARC_SPAN_END = (335 * Math.PI) / 180;

// The spin arrow floats this far in front of the flat lines, so it reads as an object in space.
const ARROW_LIFT = 1.4;

// The order things are drawn in, later being on top.
// The flat lines ignore depth so that they always show over the gears, which also means they
// would paint over anything drawn before them, however near the viewer it is.
// The arrows are therefore drawn after the lines, and so appear in front of them.
const LINE_ORDER = 10;
const ARROW_ORDER = 20;

// When each piece draws itself on, in seconds after the guide appears: [delay, duration].
// The text's own timing is in gearbox.css.
const REVEAL = {
    pitchCircle: [0, 0.7],
    leader: [0.05, 0.4],
    axisArrow: [0.1, 0.55],
    spinArrow: [0.35, 0.6],
    orbitPath: [0, 0.9],
    orbitArrow: [0.5, 0.5],
};

// Shows the first part of a line, as a fraction of its length.
const revealLine = (line, progress) => {
    const segmentCount = line.geometry.attributes.instanceStart.count;
    line.geometry.instanceCount = Math.ceil(segmentCount * progress);
    line.visible = progress > 0;
};

// The guide shown while a part is hovered:
//   a dashed pitch circle, the circle the part's stated diameter refers to
//   for a part that turns, a 3D arrow along its axis, passing through the middle of the gear
//   and a curved 3D arrow around that axis, showing which way it spins
//   for a planet, its dashed path around the sun and a 3D arrow showing which way it travels
//   a leader line from the part's edge to a block of text
//
// Each piece draws itself on when the guide appears.
// `getCentre` is called every frame, because a planet's guide has to follow it around.
export const GearGuide = ({
    getCentre,
    pitchRadius,
    edgeRadius,
    spinRadius,
    spin,
    axis,
    orbit,
    labelAnchor,
    title,
    lines,
    lineColor,
    accentColor,
    arrowSize,
}) => {

    // Seconds since this guide appeared. Each piece reads it to time its own reveal.
    const elapsed = useRef(0);

    const atCentre = useRef(null);
    const alongOrbit = useRef(null);
    const pitchCircle = useRef(null);
    const orbitPath = useRef(null);
    const leader = useRef(null);

    const shapes = useMemo(() => {
        const built = {
            pitchCircle: arcPoints(pitchRadius, 0, 2 * Math.PI, 96),
        };
        if (spin !== 0) {
            built.axisArrow = axisArrowShaft(axis.back, axis.front, arrowSize.headLength);
            built.spinArrow = rotationArrowShaft(spinRadius, ARC_SPAN_START, ARC_SPAN_END, spin, arrowSize.headLength);
        }
        if (orbit) {
            built.orbitPath = arcPoints(orbit.radius, 0, 2 * Math.PI, 144);
            // A short arrow on the path, just ahead of the planet.
            const clearOfPlanet = Math.asin(edgeRadius / orbit.radius) + 0.08;
            built.orbitArrow = rotationArrowShaft(orbit.radius, clearOfPlanet, clearOfPlanet + 0.42, orbit.direction, arrowSize.headLength);
        }
        return built;
    }, [pitchRadius, edgeRadius, spinRadius, spin, axis, orbit, arrowSize]);

    useFrame((state, delta) => {
        elapsed.current += delta;

        const [x, y] = getCentre();
        atCentre.current.position.set(x, y, 0);
        revealLine(pitchCircle.current, revealProgress(elapsed.current, ...REVEAL.pitchCircle));

        if (orbitPath.current) {
            revealLine(orbitPath.current, revealProgress(elapsed.current, ...REVEAL.orbitPath));
            alongOrbit.current.rotation.z = Math.atan2(y, x);
        }

        // The leader grows from the nearest point on the part's edge out to the text.
        const towardsLabel = Math.atan2(labelAnchor[1] - y, labelAnchor[0] - x);
        const edgeX = x + edgeRadius * Math.cos(towardsLabel);
        const edgeY = y + edgeRadius * Math.sin(towardsLabel);
        const reach = revealProgress(elapsed.current, ...REVEAL.leader);
        leader.current.geometry.setPositions([
            edgeX, edgeY, 0,
            edgeX + (labelAnchor[0] - edgeX) * reach, edgeY + (labelAnchor[1] - edgeY) * reach, 0,
        ]);
        leader.current.visible = reach > 0;
    });

    // The flat lines are always drawn on top of the gears, whatever angle the set is turned to.
    // They need no "hidden at first" setting: the frame callback above runs before the first draw.
    // (drei's Line passes extra props to its material as well, so `visible={false}` here would
    // switch the material off for good.)
    const flatLine = { color: lineColor, depthTest: false, renderOrder: LINE_ORDER };
    const dashes = { dashed: true, dashSize: 1.6, gapSize: 1.6 };
    const arrow = { color: accentColor, renderOrder: ARROW_ORDER, elapsed, ...arrowSize };
    const timing = ([delay, duration]) => ({ delay, duration });

    return (
        <group>
            <group ref={atCentre}>
                <Line ref={pitchCircle} points={shapes.pitchCircle} lineWidth={1} {...dashes} {...flatLine} />
                {spin !== 0 && (
                    <>
                        <GuideArrow shaft={shapes.axisArrow} {...arrow} {...timing(REVEAL.axisArrow)} />
                        <group position={[0, 0, ARROW_LIFT]}>
                            <GuideArrow shaft={shapes.spinArrow} {...arrow} {...timing(REVEAL.spinArrow)} />
                        </group>
                    </>
                )}
            </group>

            {orbit && (
                <>
                    <Line ref={orbitPath} points={shapes.orbitPath} lineWidth={1} {...dashes} {...flatLine} />
                    {/* The orbit arrow is not lifted: its tube is centred on the dashed path,
                        so it covers that stretch of the path from every viewing angle. */}
                    <group ref={alongOrbit}>
                        <GuideArrow shaft={shapes.orbitArrow} {...arrow} {...timing(REVEAL.orbitArrow)} />
                    </group>
                </>
            )}

            <Line ref={leader} points={[[0, 0, 0], [1, 0, 0]]} lineWidth={1.2} {...flatLine} />

            <Html position={[labelAnchor[0], labelAnchor[1], 0]} pointerEvents='none' zIndexRange={[5, 0]}>
                <div className='gearGuideLabel'>
                    <span className='gearGuideTitle'>{title}</span>
                    {lines.map((line) => (
                        <span key={line}>{line}</span>
                    ))}
                </div>
            </Html>
        </group>
    );
};
