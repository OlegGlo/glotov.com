
import React from 'react';
import me from '../content/me.png';
import './AboutSection.css';

export const AboutSection = () => {

    const writeup = {
        first: "I am a third-year student at McMaster university with a major in software engineering and a minor in finance. My primary interest lies within the financial technology sphere, with areas such as algorithmic trading and big data analysis.",
        second: "Here are some technologies I have been working with:",
        third: "Outside of work, I'm interested in creating personal projects like this website and meeting new people with similar interests.",
        stack: [
            "Python",
            "R",
            "Java",
            "Javascript",
            "HTML and CSS",
            "React.js",]
    }

    return (
        <section className='aboutBackground'>
            <div className='aboutSectionText'>
                <div className='aboutSectionTitle'>
                    <h1 className='sectionNumber'> 01.</h1>
                    <h2 className='sectionTitle'> About me</h2>
                </div>
                <div>
                    <p>{writeup["first"]}</p>
                    <br></br>
                    <p>{writeup["second"]}</p>
                </div>
                <div className='aboutSectionSkills'>
                    <ul className="tech-stack">
                        {writeup["stack"].map(function (tech, i) {
                            return (
                                // <FadeInSection delay={`${i + 1}00ms`}>
                                <li>{tech}</li>     
                                // </FadeInSection>
                            );
                        })}
                    </ul>
                </div>
                <div>
                    <p>{writeup["third"]}</p>
                </div>
            </div>
            <div className='aboutSectionImage'>
                <img src={me} alt='myself' />
            </div>
        </section>
    )
}