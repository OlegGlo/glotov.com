
import React from 'react';

import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import GitHubIcon from '@mui/icons-material/GitHub';
import './OtherProjects.css'

export const OtherProjects = () => {

    const projects = {
        "TDSB Homework Management Interface": {
            desc:
                "An application created for Toronto District School Board, with a Flask back-end and a Vue front-end.",
            techStack: "Python (Flask), Vue.js, Bootstrap, SQL",
            link: "https://github.com/gazijarin/TDSBHomeworkManagement",
            open: "https://tdsb-app.herokuapp.com/"
        },
        "Adam A.I.": {
            desc:
                "A self-learning A.I. that learns to traverse through a complex maze using the genetic algorithm.",
            techStack: "Javascript, HTML / CSS",
            link: "https://github.com/gazijarin/adamai",
            open: "https://gazijarin.github.io/AdamAI/"
        },
        "Distributed Logging and Monitoring System": {
            desc:
                "A system that establishes an ORM connection to a Prisma client in order to communicate logs from microservices.",
            techStack: "Node.js (Express.js), React.js, PostgreSQL",
            link:
                "https://github.com/gazijarin/Distributed-Logging-and-Monitoring-System"
        },
        "Odin Bot": {
            desc:
                "A Telegram bot that helps you excel on your daily tasks through Node NLP.",
            techStack: "Javascript, Node.js, Natural NLP",
            link: "https://github.com/gazijarin/OdinBot",
            open: ""
        },
        "Game Centre": {
            desc:
                "An Android app consisting of three board games, including multiplayer, autosave, user authentication, etc.",
            techStack: "Java, Android Studio",
            link: "https://github.com/gazijarin/gamecentre",
            open: ""
        },
        // "Minimax Stonehenge": {
        //     desc:
        //         "Two-player, zero-sum game with a strategic Minimax artificial intelligence.",
        //     techStack: "Python",
        //     link: "https://github.com/gazijarin/stonehenge",
        //     open: ""
        // }
    };



    return (
        <section className='otherProjectsBackground'>

            <div className='otherProjects'>
                <div className='mainProjectsFocusTitle'>
                    <h1 className='sectionNumber'> 04.</h1>
                    <h2 className=' sectionTitle'> Other noteworthy projects</h2>
                </div>
                {/* <div className="project-container"> */}
                    <ul className="projects-grid">
                        {Object.keys(projects).map((key, i) => (
                            <li className="projects-card">
                                <div className="card-header">
                                    <div className="folder-icon">
                                        <FolderOpenRoundedIcon
                                            style={{ fontSize: 35 }}
                                        ></FolderOpenRoundedIcon>
                                    </div>
                                    <a className='github-icon' href={projects[key]["link"]}>
                                        <GitHubIcon 
                                            style={{ fontSize: 35}}
                                        ></GitHubIcon>
                                    </a>

                                    {/* <ExternalLinks
                                            githubLink={projects[key]["link"]}
                                            openLink={projects[key]["open"]}
                                        ></ExternalLinks> */}
                                </div>

                                <div className="card-title">{key}</div>
                                <div className="card-desc">{projects[key]["desc"]}</div>
                                <div className="card-tech">{projects[key]["techStack"]}</div>
                            </li>

                        ))}
                    </ul>
                {/* </div> */}
            </div>
        </section>
    )
}
