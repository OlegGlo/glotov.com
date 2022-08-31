
// import Spline from '@splinetool/react-spline';
import React from 'react';
import './IntroSection.css'

//experimental
// import useMediaQuery from '@mui/material/useMediaQuery';

export const IntroSection = () => {

    //for size checking
    // const matches = useMediaQuery('(min-width:600px)');

    return (
        <section className='introBackground'>
            <div className='introContentSection'>
                <div className='sectionNumber'> Hi, my name is</div>
                <h1> Oleg Glotov </h1>
                <h2> Software Engineer </h2>
                <p> I am a software engineering student at mcmaster U, currently looking for interesting projects to work on. This website is still in development, and everything is subject to change. Nam eu felis sed dolor suscipit interdum eget quis purus. </p>
                <button> resume </button>
            </div>
            <div className='introSplineSection'>
                {/* {matches && (<iframe title = 'title' src='https://my.spline.design/untitled-a0b69fa2c0061c28134dbb27a24ecb3a/' frameBorder='0' width='100%' height='100%'></iframe>)} */}
                <iframe title = 'title' src='https://my.spline.design/untitled-a0b69fa2c0061c28134dbb27a24ecb3a/' frameBorder='0' width='100%' height='100%'></iframe>
                {/* <iframe className='introSpline' title = 'title' src='https://my.spline.design/untitled-a0b69fa2c0061c28134dbb27a24ecb3a/' ></iframe> */}
            </div>
        </section>
    )
}