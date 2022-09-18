
import React from 'react';
import me from '../content/me.png';
import './AboutSection.css';

// animation package
import { Slide } from "react-awesome-reveal";

export const AboutSection = () => {

    const writeup = {
        first: "My primary interest lies within the financial technology sphere, with areas such as algorithmic trading and big data analysis. Currently, I am looking for opportunities to learn and expand my knowledge in these fields.",
        second: "Some technologies I have been working with:",
        stack: [
            "Python",
            "R",
            "Java",
            "Javascript",
            "HTML and CSS",
            "React.js",],
        third: "Outside of work, I'm interested in creating personal projects like this website and meeting new people with similar interests.",
    }

    return (
        <section className='aboutBackground'>
            <div className='aboutSectionText'>
                <div className='aboutSectionTitle'>
                    <h1 className='sectionNumber'> 01.</h1>
                    <h2 className='sectionTitle'> About me</h2>
                </div>
                <Slide>

                    <div className='aboutSectionMainText'>
                        <p>{writeup["first"]}</p>
                        <p>{writeup["second"]}</p>
                        <div className='aboutSectionSkills'>
                            <ul className="tech-stack">
                                {writeup["stack"].map(function (tech, i) {
                                    return (
                                        // <FadeInSection delay={`${i + 1}00ms`}>
                                        <li key={i}>{tech}</li>
                                        // </FadeInSection>
                                    );
                                })}
                            </ul>
                        </div>
                        <p>{writeup["third"]}</p>
                    </div>
                </Slide>

            </div>
            <div className='aboutSectionImage'>
                <img src={me} alt='myself' />
            </div>
        </section>
    )
}