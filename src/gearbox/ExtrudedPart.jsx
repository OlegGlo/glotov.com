import { useMemo } from 'react';
import { Edges } from '@react-three/drei';
import { ExtrudeGeometry, Path, Shape, Vector2 } from 'three';

const toVectors = (outline) => outline.map(([x, y]) => new Vector2(x, y));

// A flat 2D outline, with optional holes, pushed out into a solid of the given thickness.
// It is drawn as a technical drawing: faces in one flat colour, so they hide what is behind
// them, and a line along every sharp edge.
// `onHoverStart` and `onHoverEnd` fire as the pointer moves onto and off the solid.
export const ExtrudedPart = ({ outline, holes, thickness, faceColor, lineColor, lineWidth, onHoverStart, onHoverEnd }) => {

    const geometry = useMemo(() => {
        const shape = new Shape(toVectors(outline));
        for (const hole of holes) {
            shape.holes.push(new Path(toVectors(hole)));
        }
        const solid = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
        // Centre the solid on its own mid-plane, so gears of any thickness line up.
        solid.translate(0, 0, -thickness / 2);
        return solid;
    }, [outline, holes, thickness]);

    const handlePointerOver = (event) => {
        // Only the part nearest the viewer reacts, not the ones behind it.
        event.stopPropagation();
        onHoverStart();
    };

    return (
        <mesh geometry={geometry} onPointerOver={handlePointerOver} onPointerOut={onHoverEnd}>
            {/* polygonOffset nudges the faces back a hair so the lines lying on them stay visible. */}
            <meshBasicMaterial color={faceColor} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
            {/* Only edges sharper than 20 degrees get a line, which leaves curved tooth flanks clean. */}
            <Edges color={lineColor} lineWidth={lineWidth} threshold={20} />
        </mesh>
    );
};
