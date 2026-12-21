import { useEffect, useRef, useState } from 'react';
import { PresentationControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

import { PlanetaryGearbox } from './PlanetaryGearbox';

// The drawing uses the site's two palette colours, read from the tokens in theme.css.
const readToken = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// --- Dragging the gearbox ---
// All angles are in radians: 1 radian is about 57 degrees, and 3.14 is half a turn.

// How the set is turned towards the viewer before anyone drags it: [tilt back, turn aside, roll].
const RESTING_ROTATION = [-0.38, 0.4, 0];
// How far it can be dragged away from that resting pose before it stops following the pointer.
// Tilting is dragging up and down, turning is dragging left and right: [one way, the other way].
const TILT_LIMITS = [-0.7, 0.7];
const TURN_LIMITS = [-1, 1];
// How far it turns for a given drag: at 1, dragging across the whole canvas turns it half a turn.
const DRAG_SPEED = 1.4;
// What happens on release: true eases it back to the resting pose, false leaves it where it was dragged.
// A number also eases it back, taking roughly that many seconds (true is about a quarter of a second).
const RETURN_TO_REST = false;

// The canvas reaches this many pixels above and below its parent element,
// which gives the hover guides room for their text without shrinking the gearbox.
const VERTICAL_MARGIN = 90;

// The 3D planetary gearbox, sized to fill its parent element.
// With `interactive` off it is only a picture: it cannot be dragged, parts show no guides,
// and the pointer or a finger passes through to whatever is behind it.
// This is the only file in src/gearbox that the rest of the site imports.
export default function GearboxScene({ onReady, interactive = true }) {

    const [colors] = useState(() => ({ face: readToken('--bg'), line: readToken('--fg'), accent: readToken('--accent') }));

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

    // Whether a mouse button or finger is down on the gearbox, which is how it is dragged.
    const [pressed, setPressed] = useState(false);
    const release = () => setPressed(false);

    // The guides show themselves while the gearbox is on screen and left alone (see useGuideTour.js).
    // A still drawing and a backdrop that cannot be touched do not get the tour.
    const guideTour = interactive && !reducedMotion && inView && !pressed;

    return (
        <div
            ref={container}
            style={{ position: 'relative', width: '100%', height: '100%' }}
            role='img'
            aria-label='A planetary gearbox with turning gears'
            onPointerDown={() => setPressed(true)}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
        >
            <div style={{ position: 'absolute', left: 0, right: 0, top: -VERTICAL_MARGIN, bottom: -VERTICAL_MARGIN }}>
                <Canvas
                    orthographic
                    flat
                    dpr={[1, 2]}
                    frameloop={inView ? 'always' : 'never'}
                    camera={{ position: [0, 0, 2000], near: 1, far: 4000 }}
                    onCreated={onReady}
                    style={{ pointerEvents: interactive ? 'auto' : 'none' }}
                >
                    {/* Drag anywhere on the canvas to turn the set, it eases back when released. */}
                    <PresentationControls enabled={interactive} global snap={RETURN_TO_REST} rotation={RESTING_ROTATION} polar={TILT_LIMITS} azimuth={TURN_LIMITS} speed={DRAG_SPEED}>
                        <PlanetaryGearbox
                            faceColor={colors.face}
                            lineColor={colors.line}
                            accentColor={colors.accent}
                            lineWidth={1.4}
                            spinning={!reducedMotion}
                            guideTour={guideTour}
                            verticalMargin={VERTICAL_MARGIN}
                        />
                    </PresentationControls>
                </Canvas>
            </div>
        </div>
    );
}
