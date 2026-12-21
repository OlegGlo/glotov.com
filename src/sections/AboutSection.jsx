import './AboutSection.css';

import { Reveal } from "react-awesome-reveal";

import { MonteCarloPricer } from '../pricer/MonteCarloPricer';

export const AboutSection = () => {

    const writeup = {
        first: "I'm a software engineer turned quant. I like problems where both the code and the model have to be right: trading signals, pricing models, and the infrastructure underneath them.",
        second: "Some technologies I've been working with:",
        stack: [
            "Python",
            "C++",
            "Java",
            "R",
            "Julia",
            "GO",],
        third: "Outside of work, I build side projects like the ones below and am always up for a conversation about markets, data, and technology.",
    }

    return (
        <section className='section about' id='about'>
            <header className='sectionHeader'>
                <span className='sectionNumber'>01</span>
                <h2 className='sectionTitle'>About me</h2>
            </header>

            <div className='sectionBody aboutBody'>
                <div className='aboutGraphic'>
                    <Reveal duration={1500} from={{ opacity: 0 }}>
                        <MonteCarloPricer />
                    </Reveal>
                </div>

                <div className='aboutText'>
                    <Reveal duration={1500} from={{ opacity: 0, y: "100%" }}>
                        <p>{writeup["first"]}</p>
                    </Reveal>

                    <Reveal duration={1500} from={{ opacity: 0, y: "350%" }}>
                        <p>{writeup["second"]}</p>
                    </Reveal>

                    <ul className="aboutStack">
                        {writeup["stack"].map(function (tech, i) {
                            return (
                                <Reveal as="li" duration={1500} from={{ opacity: 0, y: "100%" }} delay={500+i*250} key={tech}>
                                    {tech}
                                </Reveal>
                            );
                        })}
                    </ul>

                    <Reveal duration={1500} from={{ opacity: 0, y: "100%" }}>
                        <p>{writeup["third"]}</p>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
