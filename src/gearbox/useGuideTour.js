import { useEffect, useState } from 'react';

// How long the gearbox has to be left alone before the tour starts, and how long each guide stays up.
const IDLE_SECONDS = 2.2;
const STAY_SECONDS = 8;
// The order of the tour, repeated for as long as it runs.
// 'planet' stands for one of the planets, picked at random each time it comes round.
const ORDER = ['planet', 'sun', 'ring'];

// Shows the guides by themselves while nobody is using the gearbox.
// `running` says whether the gearbox is being left alone. Each time it turns true the wait starts
// from zero, and the tour then begins at the first stop; the moment it turns false the tour ends.
// Returns the part whose guide to show: 'sun', 'ring', a planet's index, or null for none.
export const useGuideTour = (running, planetCount) => {

    const [part, setPart] = useState(null);

    useEffect(() => {
        if (!running) {
            return undefined;
        }

        let stop = 0;
        let timer = null;
        const showNext = () => {
            const name = ORDER[stop % ORDER.length];
            setPart(name === 'planet' ? Math.floor(Math.random() * planetCount) : name);
            stop += 1;
            timer = setTimeout(showNext, STAY_SECONDS * 1000);
        };
        timer = setTimeout(showNext, IDLE_SECONDS * 1000);

        return () => {
            clearTimeout(timer);
            setPart(null);
        };
    }, [running, planetCount]);

    return running ? part : null;
};
