import { lazy, Suspense, useState } from 'react';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import DownloadIcon from '@mui/icons-material/Download';
import { Reveal } from "react-awesome-reveal";

import './IntroSection.css'
import resume from '../content/Oleg_Glotov_resume.pdf';

// The Spline runtime is large, so it loads after the text has painted.
const Spline = lazy(() => import('@splinetool/react-spline'));

const SCENE_URL = "https://prod.spline.design/kaqR3bd5tHhm-nNc/scene.splinecode";

export const IntroSection = () => {

    // IntroSection.css gives the scene no room below 900px, and the Spline renderer throws on a zero-size canvas.
    const hasRoomForScene = useMediaQuery('(min-width:901px)');
    const [sceneLoaded, setSceneLoaded] = useState(false);

    const handleSceneLoad = (spline) => {
        // The duotone treatment in IntroSection.css expects a dark object on a white background.
        spline.setBackgroundColor('#ffffff');
        setSceneLoaded(true);
    };

    return (
        <section className='section intro' id='intro'>
            <div className='introText'>
                <p className='introEyebrow'>Hi, my name is</p>
                <h1 className='introName'>Oleg Glotov</h1>
                <p className='introTagline'>Welcome to my portfolio</p>
                <p className='introStatus'>Currently a masters student in <span className="introHighlight">financial mathematics</span> with a concentration in <span className="introHighlight">machine learning</span> at University of Chicago.</p>
                <Reveal from={{ opacity: 0 }} duration={3000} delay={400}>
                    <Button
                        href={resume}
                        variant="contained"
                        disableElevation
                        endIcon={<DownloadIcon />}
                        sx={{
                            height: "56px",
                            padding: "0 30px",
                            borderRadius: "28px",
                            border: "1px solid var(--fg)",
                            color: "var(--bg)",
                            backgroundColor: "var(--fg)",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.82rem",
                            fontWeight: 500,
                            letterSpacing: "0.2em",
                            '&:hover': { color: "var(--fg)", backgroundColor: "transparent" },
                        }}
                    >
                        Resume
                    </Button>
                </Reveal>
            </div>

            {hasRoomForScene && (
                <div className={sceneLoaded ? 'introScene introSceneLoaded' : 'introScene'}>
                    <Suspense fallback={null}>
                        <Spline scene={SCENE_URL} onLoad={handleSceneLoad} />
                    </Suspense>
                </div>
            )}

            <a className='introScrollCue' href='#about'>Scroll</a>
        </section>
    )
}
