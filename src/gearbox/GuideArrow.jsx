import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, Quaternion, TubeGeometry, Vector3 } from 'three';

import { revealProgress } from './guideShapes';

// The shaft is a tube with this many sides, which reads as round at this size.
const TUBE_SIDES = 8;
// The arrowhead pops in over the last part of the reveal, once the shaft has nearly arrived.
const HEAD_STARTS_AT = 0.8;
// The direction a cone points in before it is turned.
const CONE_AXIS = new Vector3(0, 1, 0);

// A solid 3D arrow: a tube that follows `shaft`, ending in a cone.
// Being a real solid, it keeps its shape from any viewing angle, where a flat line
// drawing of an arrow thins out and loses its head when seen from the side.
//
// It draws itself on: the tube grows along its path, then the head appears.
// `elapsed` is a ref holding the seconds since the guide appeared.
// `renderOrder` sets when it is drawn relative to other things, higher is later (see GearGuide.jsx).
export const GuideArrow = ({ shaft, color, tubeRadius, headLength, headRadius, renderOrder, elapsed, delay, duration }) => {

    const tube = useRef(null);
    const head = useRef(null);

    const { geometry, segments, headPosition, headTurn } = useMemo(() => {
        const path = shaft.map(([x, y, z]) => new Vector3(x, y, z));
        const tubeSegments = Math.max(12, path.length - 1);
        const tubeGeometry = new TubeGeometry(new CatmullRomCurve3(path), tubeSegments, tubeRadius, TUBE_SIDES, false);
        // Nothing is drawn until the first frame of the reveal.
        tubeGeometry.setDrawRange(0, 0);

        // The head carries on from the end of the shaft, in the direction the shaft was travelling.
        const end = path[path.length - 1];
        const travel = end.clone().sub(path[path.length - 2]).normalize();
        const position = end.clone().addScaledVector(travel, headLength / 2);
        const turn = new Quaternion().setFromUnitVectors(CONE_AXIS, travel);

        return { geometry: tubeGeometry, segments: tubeSegments, headPosition: position, headTurn: turn };
    }, [shaft, tubeRadius, headLength]);

    useFrame(() => {
        const progress = revealProgress(elapsed.current, delay, duration);

        // The tube's triangles are stored in order along its path, so drawing only the first
        // part of them shows the tube up to that point.
        const shaftProgress = Math.min(1, progress / HEAD_STARTS_AT);
        tube.current.geometry.setDrawRange(0, Math.round(shaftProgress * segments) * TUBE_SIDES * 6);

        const headProgress = Math.max(0, (progress - HEAD_STARTS_AT) / (1 - HEAD_STARTS_AT));
        head.current.visible = headProgress > 0;
        head.current.scale.setScalar(Math.max(headProgress, 0.001));
    });

    return (
        <group>
            <mesh ref={tube} geometry={geometry} renderOrder={renderOrder}>
                <meshBasicMaterial color={color} />
            </mesh>
            <mesh ref={head} position={headPosition} quaternion={headTurn} renderOrder={renderOrder} visible={false}>
                <coneGeometry args={[headRadius, headLength, 16]} />
                <meshBasicMaterial color={color} />
            </mesh>
        </group>
    );
};
