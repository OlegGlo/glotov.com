import { useEffect, useRef, useState } from 'react';
import { PresentationControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

import { PlanetaryGearbox } from './PlanetaryGearbox';

// The drawing uses the site's two palette colours, read from the tokens in theme.css.
const readToken = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// How the set is turned towards the viewer before anyone drags it: [tilt back, turn aside, roll].
const RESTING_ROTATION = [-0.38, 0.4, 0];

// The 3D planetary gearbox, sized to fill its parent element.
// This is the only file in src/gearbox that the rest of the site imports.
export default function GearboxScene({ onReady }) {

    const [colors] = useState(() => ({ face: readToken('--bg'), line: readToken('--fg') }));

    // Visitors who ask their system for less motion get a still drawing.
    const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Stop drawing frames while the scene is scrolled out of view.
    const container = useRef(null);
    const [inView, setInView] = useState(true);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
        observer.observe(container.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={container} style={{ width: '100%', height: '100%' }} role='img' aria-label='A planetary gearbox with turning gears'>
            <Canvas
                orthographic
                flat
                dpr={[1, 2]}
                frameloop={inView ? 'always' : 'never'}
                camera={{ position: [0, 0, 2000], near: 1, far: 4000 }}
                onCreated={onReady}
            >
                {/* Drag anywhere on the canvas to turn the set, it eases back when released. */}
                <PresentationControls global snap rotation={RESTING_ROTATION} polar={[-0.7, 0.7]} azimuth={[-1, 1]} speed={1.4}>
                    <PlanetaryGearbox faceColor={colors.face} lineColor={colors.line} lineWidth={1.4} spinning={!reducedMotion} />
                </PresentationControls>
            </Canvas>
        </div>
    );
}
