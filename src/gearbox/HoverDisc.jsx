import { DoubleSide } from 'three';

// A disc that draws nothing but reacts to the pointer exactly like a solid part.
// It fills the hole in the middle of a gear, so the pointer is still "on the gear" there:
// without it the pointer passes straight through the hole and the gear's guide disappears.
// The disc lies in the gear's mid-plane, which every line of sight through the hole has to cross.
export const HoverDisc = ({ radius, onHoverStart, onHoverEnd }) => {

    const handlePointerOver = (event) => {
        // Only the part nearest the viewer reacts, not the ones behind it.
        event.stopPropagation();
        onHoverStart();
    };

    return (
        <mesh onPointerOver={handlePointerOver} onPointerOut={onHoverEnd}>
            <circleGeometry args={[radius, 32]} />
            {/* Writing neither colour nor depth leaves the picture untouched, while the pointer still finds the disc. */}
            <meshBasicMaterial colorWrite={false} depthWrite={false} side={DoubleSide} />
        </mesh>
    );
};
