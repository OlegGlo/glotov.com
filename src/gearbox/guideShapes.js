// Point lists for the lines and arrows a guide is drawn with, and the timing of their reveal.
// Pure math with no rendering. Points are [x, y, z] with z left at 0.

// Points along a circular arc around the origin, from startAngle to endAngle (radians).
// Going from a larger angle to a smaller one draws the arc clockwise.
export const arcPoints = (radius, startAngle, endAngle, segments = 48) => {
    const points = [];
    for (let step = 0; step <= segments; step++) {
        const angle = startAngle + ((endAngle - startAngle) * step) / segments;
        points.push([radius * Math.cos(angle), radius * Math.sin(angle), 0]);
    }
    return points;
};

// The shaft of a straight arrow along the z axis, the axis a gear turns about.
// It starts `back` behind the origin and points forwards, stopping `headLength` short
// of `front`, where the arrowhead takes over.
export const axisArrowShaft = (back, front, headLength) => {
    return [
        [0, 0, -back],
        [0, 0, front - headLength],
    ];
};

// The shaft of a curved arrow showing a direction of rotation.
// `direction` is +1 for counter-clockwise and -1 for clockwise.
// The arrow always covers the same span, so the opening in it stays in the same place either way.
// The shaft stops short of the end of the span, leaving room for the arrowhead.
export const rotationArrowShaft = (radius, spanStart, spanEnd, direction, headLength) => {
    const headAngle = headLength / radius;
    if (direction > 0) {
        return arcPoints(radius, spanStart, spanEnd - headAngle);
    }
    return arcPoints(radius, spanEnd, spanStart + headAngle);
};

// How far along its reveal something is, from 0 (not started) to 1 (fully drawn).
// `elapsed` is the time since the guide appeared, all three in seconds.
// The reveal starts quickly and eases to a stop.
export const revealProgress = (elapsed, delay, duration) => {
    const linear = Math.max(0, Math.min(1, (elapsed - delay) / duration));
    return 1 - Math.pow(1 - linear, 3);
};
