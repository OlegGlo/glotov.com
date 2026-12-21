import { lazy, Suspense, useState } from 'react';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import DownloadIcon from '@mui/icons-material/Download';
import { Reveal } from "react-awesome-reveal";

import './IntroSection.css'
import resume from '../content/Oleg_Glotov_resume.pdf';

// The 3D libraries are large, so the gearbox loads after the text has painted.
const GearboxScene = lazy(() => import('../gearbox/GearboxScene'));

export const IntroSection = () => {

    // On narrow screens the gearbox is a backdrop behind the text, so it must not react to touch.
    const sceneIsBesideText = useMediaQuery('(min-width:901px)');
    const [sceneLoaded, setSceneLoaded] = useState(false);

    return (
        <section className='section intro' id='intro'>
            <div className='introText'>
                <p className='introEyebrow'>Hi, my name is</p>
                <h1 className='introName'>Oleg Glotov</h1>
                <p className='introStatus'>Currently a master's student in <span className="introHighlight">financial mathematics</span> with a concentration in <span className="introHighlight">machine learning</span> at the University of Chicago.</p>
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

            {/* Beside the text on wide screens, behind it on narrow ones: see IntroSection.css. */}
            <div className={sceneLoaded ? 'introScene introSceneLoaded' : 'introScene'}>
                <Suspense fallback={null}>
                    <GearboxScene interactive={sceneIsBesideText} onReady={() => setSceneLoaded(true)} />
                </Suspense>
            </div>

            <a className='introScrollCue' href='#about'>Scroll</a>
        </section>
    )
}
