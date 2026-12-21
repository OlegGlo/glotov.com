import './ProjectsSection.css';

import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import { Reveal } from "react-awesome-reveal";

// One card per project, in the order shown. `repo` and `site` are optional links.
const projects = [
    {
        name: "UChicago coursework",
        description: "A collection of work done as part of the MSc Financial Mathematics program at the University of Chicago.",
        tech: ["Python", "C++", "Julia"],
        repo: "https://github.com/UChicago-FinMath-collection",
    },
    {
        name: "DFIC Quant Team",
        description: "Led a 15-person group of developers and traders, focused on statistical arbitrage and high-frequency crypto strategies.",
        tech: ["Python", "GO", "pandas_ta"],
        repo: "https://github.com/DFIC-Quant-Fund",
    },
    {
        name: "Satellite Imagery Labeling Platform",
        description: "Capstone platform that combines crowdsourcing and machine learning to label commercial satellite images.",
        tech: ["Python", "PostgreSQL", "AWS"],
        site: "https://orbitwatch.xyz/",
    },
    {
        name: "Polymarket market making",
        description: "Built out infrastructure to support real time data processing and trading on live Polymarket data.",
        tech: ["GO", "AWS"],
        repo: "https://github.com/OlegGlo/poly",
    },
    {
        name: "Years.Today",
        description: "Take a glimpse into what people were sharing on this day a decade ago.",
        tech: ["Typescript", "Python", "node.js"],
        repo: "https://github.com/years-today",
        site: "https://years.today/",
    },
    {
        name: "ASL Lyrics",
        description: "Song to ASL translator, created at UC Berkeley AI Hackathon 2024.",
        tech: ["React", "OpenAI", "node.js"],
        repo: "https://github.com/OlegGlo/TextToSign",
        site: "https://sign.mt/",
    },
    // {
    //     name: "TeachAI",
    //     description: "An AI driven lesson planner framework created at DeltaHacks 9.",
    //     tech: ["React", "node.js", "Python"],
    //     repo: "https://github.com/OlegGlo/teachAI",
    //     site: "https://teach-ai.netlify.app/",
    // },
    // {
    //     name: "Web Scraper Tool",
    //     description: "An application created for personal use to check an online store for product restocks.",
    //     tech: ["Python", "Selenium", "Bash/UNIX"],
    //     repo: "https://github.com/OlegGlo/ikea-web-scraper",
    // },
];

export const ProjectsSection = () => {

    return (
        <section className='section projects' id='projects'>
            <header className='sectionHeader'>
                <span className='sectionNumber'>03</span>
                <h2 className='sectionTitle'>Projects</h2>
            </header>

            <div className='sectionBody'>
                <div className='projectsContent'>
                    <ul className='projectsGrid'>
                        {projects.map(function (project, i) {
                            return (
                                <Reveal as="li" duration={1500} from={{ opacity: 0, y: "100%" }} delay={150 + i * 100} key={project.name}>
                                    <article className='projectCard'>
                                        <div className='projectCardTop'>
                                            <FolderOpenRoundedIcon sx={{ fontSize: 30 }} />
                                            <div className='projectCardLinks'>
                                                {project.repo &&
                                                    <a href={project.repo} target='_blank' rel='noreferrer' aria-label={`${project.name} on GitHub`}>
                                                        <GitHubIcon sx={{ fontSize: 24 }} />
                                                    </a>
                                                }
                                                {project.site &&
                                                    <a href={project.site} target='_blank' rel='noreferrer' aria-label={`Open ${project.name}`}>
                                                        <ArrowOutwardIcon sx={{ fontSize: 26 }} />
                                                    </a>
                                                }
                                            </div>
                                        </div>

                                        <h3 className='projectCardName'>{project.name}</h3>
                                        <p className='projectCardText'>{project.description}</p>

                                        <ul className='projectCardTech'>
                                            {project.tech.map(function (tech) {
                                                return <li key={tech}>{tech}</li>;
                                            })}
                                        </ul>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </ul>

                    <a className='projectsMore' href='https://github.com/OlegGlo' target='_blank' rel='noreferrer'>
                        More on GitHub
                        <ArrowOutwardIcon sx={{ fontSize: 16 }} />
                    </a>
                </div>
            </div>
        </section>
    )
}
