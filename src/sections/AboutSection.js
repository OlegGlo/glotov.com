
import React from 'react';
import me from '../content/me.png';
import './AboutSection.css';

export const AboutSection = () => {


    return (
        <section className='aboutBackground'>
            <div className='aboutSectionText'>
                <div className='aboutSectionTitle'>
                    <h1 className='sectionNumber'> 01.</h1>
                    <h2 className='sectionTitle'> About me</h2>
                </div>
                <div>
                    <p>
                        I am a third-year student at McMaster university with a major in software engineering and a minor in finance. My primary interest lies within the financial technology sphere, with areas such as algorithmic trading and big data analysis. 
                    </p>
                    <br></br>
                    <p>
                        Here are some technologies I have been working with:
                    </p>
                </div>
                <div>
                    <ul>
                        <li>Python</li>
                        <li>R</li>
                        <li>Java</li>
                        <li>Javascript</li>
                        <li>HTML and CSS</li>
                        <li>React.js</li>
                    </ul>
                </div>
                <div>
                    <p>
                        Outside of work, I'm interested in creating personal projects like this website and meeting new people with similar interests.
                    </p>
                </div>
            </div>
            <div className='aboutSectionImage'>
                <img src = {me} alt = 'myself'/>
            </div>
        </section>
    )
}