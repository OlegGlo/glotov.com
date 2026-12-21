import './AboutSection.css';

import { Reveal } from "react-awesome-reveal";

export const AboutSection = () => {

    const writeup = {
        first: "My passion lies in blending technology with financial markets, particularly in algorithmic trading and quantitative finance. Drawing on my academic background and hands-on project experience, I'm constantly seeking new opportunities to broaden my expertise in these areas.",
        second: "Some technologies I've been working with:",
        stack: [
            "Python",
            "C++",
            "Java",
            "R",
            "Julia",
            "GO",],
        third: "Outside of work, I enjoy tackling personal projects (like the ones featured below) and connecting with others who share my interests in technology, data science, and finance.",
    }

    return (
        <section className='section about' id='about'>
            <header className='sectionHeader'>
                <span className='sectionNumber'>01</span>
                <h2 className='sectionTitle'>About me</h2>
            </header>

            <div className='sectionBody aboutBody'>
                {/* Placeholder for a graphic that will be added later. */}
                <div className='aboutGraphic' aria-hidden='true' />

                <div className='aboutText'>
                    <Reveal duration={1500} from={{ opacity: 0, y: "100%" }}>
                        <p>{writeup["first"]}</p>
                    </Reveal>

                    <p>{writeup["second"]}</p>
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
