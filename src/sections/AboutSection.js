
import React from 'react';
import me from '../content/me.png';
import './AboutSection.css';

// animation package
import { Fade } from "react-awesome-reveal";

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
            <div style={{background: "blue"}}>

            </div>
        </section>
    )
}