
import React from 'react';
import Button from '@mui/material/Button';
import DownloadIcon from '@mui/icons-material/Download';
import './IntroSection.css'
import resume from '../content/DFIC - Oleg Glotov.pdf';

import Spline from '@splinetool/react-spline';

import { Fade } from "react-awesome-reveal";

const isMobile = window.innerWidth < 600;

// experimental
// import useMediaQuery from '@mui/material/useMediaQuery';

export const IntroSection = () => {

    // const writeup = {
    //     intro : "I am a third-year student at McMaster university with a major in software engineering and a minor in finance. My primary interest lies within the financial technology sphere, with areas such as algorithmic trading and big data analysis."
    // }

    // for size checking
    // const matches = useMediaQuery('(min-width:600px)');

    return (
        <section className='introBackground'>
            <div style={{background: "red"}}>

            </div>
        </section>
    )
}