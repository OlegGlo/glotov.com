
// import Spline from '@splinetool/react-spline';
import React from 'react';
import Button from '@mui/material/Button';
import DownloadIcon from '@mui/icons-material/Download';
import './IntroSection.css'
import resume from '../content/Oleg Glotov - Resume.pdf';

//experimental
// import useMediaQuery from '@mui/material/useMediaQuery';

export const IntroSection = () => {

    const writeup = {
        intro : "I am a third-year student at McMaster university with a major in software engineering and a minor in finance. My primary interest lies within the financial technology sphere, with areas such as algorithmic trading and big data analysis."
    }

    //for size checking
    // const matches = useMediaQuery('(min-width:600px)');

    return (
        <section className='introBackground'>
            <div className='introContentSection'>
                <div className='sectionNumber fontSpaceMono' id = 'myName'> Hi, my name is</div>
                <h1 className='introName fontHelveticaNeue'> Oleg Glotov </h1>
                <h2 className='introQuote fontHelveticaNeue'> I build stuff sometimes </h2>
                <p className='introWriteup'> {writeup["intro"]} </p>
                <Button
                    href={resume}
                    target ="_blank"
                    variant="contained" 
                    endIcon={<DownloadIcon />} 
                    sx={{
                        color:"black", 
                        backgroundColor:"yellowgreen",
                        height: "70px", 
                        width: "200px", 
                        borderRadius: "35px",
                        fontSize: "16px",
                        letterSpacing: "3px",
                        '&:hover':{backgroundColor:"white"},
                        // position: 'absolute',
                        // bottom:'20%',
                        }}
                    >
                    Resume
                </Button>
            </div>
            <div className='introSplineSection'>

                {/* <iframe title = 'title' src='https://my.spline.design/untitled-a0b69fa2c0061c28134dbb27a24ecb3a/' frameborder='0' width='100%' height='100%'></iframe> */}
                {/* <iframe title='spline' src='https://my.spline.design/untitled-a0b69fa2c0061c28134dbb27a24ecb3a/' frameborder='0' width='100%' height='100%'></iframe> */}
                {/* <iframe title='spline' src='https://my.spline.design/testing-81f157e2f76abb72181d63a7d5c149e7/' frameborder='0' width='100%' height='100%'></iframe> */}
                {/* <iframe src='https://my.spline.design/testing-81f157e2f76abb72181d63a7d5c149e7/' frameborder='0' width='100%' height='100%'></iframe> */}
                {/* <iframe title='spline' src='https://my.spline.design/glotovcom-c267dbb6dd353530acda781a1b440bc9/' frameborder='0' width='100%' height='100%'></iframe> */}
                <iframe title='spline' src='https://my.spline.design/f1key-a15d8c9d39c9e6ad5aff6270a4f45ad0/' frameborder='0' width='100%' height='100%'></iframe>
            </div>
        </section>
    )
}