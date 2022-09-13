
import React from 'react';

import './MainProjects.css'


import GitHubIcon from '@mui/icons-material/GitHub';
import Button from '@mui/material/Button';
import Background1 from '../../content/monkey.jpeg';
import Background2 from '../../content/monkey.webp';

export const MainProjects = () => {

    const mainProjects = {
        project1: {
            name: "DFIC Quant Team",
            org: "McMaster U",
            description: "Developed algorithmic trading strategies as part of the DFIC quant team.",
            link: "https://github.com/OlegGlo/DFICalgorithms",
            tech: ["Python", "pandas_ta", "numpy"],
            img: Background1,
        },
        project2: {
            name: "Personal Portfolio",
            org: "glotov.com",
            description: "Designed and developed this website as part of my react learning journey.",
            link: "https://github.com/OlegGlo/glotov.com",
            tech: ["React.js", "CSS", "HTML5"],
            img: Background2,
        }
    }

    const project1 = {
        name: "DFIC Quant Team",
        org: "McMaster U",
        description: "Developed algorithmic trading strategies as part of the DFIC quant team.",
        link: "https://github.com/OlegGlo/DFICalgorithms",
        tech: ["Python", "pandas_ta", "numpy"],
        img: Background1,
    }
    // const project2 = {
    //     name: "Personal Portfolio",
    //     org: "glotov.com",
    //     description: "Designed and developed this website as part of my react learning journey.",
    //     link: "https://github.com/OlegGlo/glotov.com",
    //     tech: ["React.js", "CSS", "HTML5"],
    //     img: Background2,
    // }

    return (
        <section className='mainProjectsBackground'>
            <div className='mainProjectsFocus'>
                <div className='mainProjectsFocusTitle'>
                    <h1 className='sectionNumber'> 03.</h1>
                    <h2 className='sectionTitle'> Projects</h2>
                </div>
                <div className='mainProjectsFocusGrid'>
                    {Object.keys(mainProjects).map((key, i) => (
                        <div className='mainProjectsItem' key={i}>
                            <div className='mainProjectsImage1' style={{ backgroundImage: "url(" + mainProjects[key]["img"] + ")" }}></div>
                            <div className="mainProjectsOverlay">
                                <p className='mainProjectsBigBlockTextOrgName'>{mainProjects[key]["org"]}</p>
                                <h1 className='mainProjectsBigBlockTextProjName'>{mainProjects[key]["name"]}</h1>
                                <p className='mainProjectsBigBlockTextProjDecrib'>{mainProjects[key]["description"]}</p>
                                <Button
                                    variant="outlined"
                                    endIcon={<GitHubIcon />}
                                    size="large"
                                    color="secondary"
                                    sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover': { borderColor: 'white', bgcolor: '#2e3e0f' }, height: "44px", borderRadius: "22px" }}
                                    href={mainProjects[key]["link"]}
                                    target="_blank"
                                >
                                    VIEW
                                </Button>
                                <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                    {Object.keys(mainProjects[key]["tech"]).map((key2, k) => (
                                        <div className='mainProjectsBigBlockTextTechBubble' key={k}>
                                            <p className='techBubble'>{mainProjects[key]["tech"][key2]}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* <div className='mainProjectsItem'>
                        <div className='mainProjectsImage1' style={{ backgroundImage: "url(" + project1["img"] + ")" }}></div>
                        <div className="mainProjectsOverlay">
                            <p className='mainProjectsBigBlockTextOrgName'>{project1["org"]}</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>{project1["name"]}</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'>{project1["description"]}</p>
                            <Button
                                variant="outlined"
                                endIcon={<GitHubIcon />}
                                size="large"
                                color="secondary"
                                sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover': { borderColor: 'white', bgcolor: '#2e3e0f' }, height: "44px", borderRadius: "22px" }}
                                href={project1["link"]}
                                target="_blank"
                            >
                                VIEW
                            </Button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                {Object.keys(project1["tech"]).map((key, i) => (
                                    <div className='mainProjectsBigBlockTextTechBubble' key={i}>
                                        <p className='techBubble'>{project1["tech"][key]}</p>
                                    </div>
                                ))}
                            </div>


                        </div>
                    </div>



                    <div className='mainProjectsItem'>

                    </div> */}

                </div>
            </div>
        </section>
    )
}