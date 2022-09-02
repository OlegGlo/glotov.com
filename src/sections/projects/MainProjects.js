
import React from 'react';

import './MainProjects.css'


import GitHubIcon from '@mui/icons-material/GitHub';
import Button from '@mui/material/Button';

export const MainProjects = () => {

    const project1 = {
        name:"DFIC Quant Fund Work",
        org:"McMaster U",
        description:"Developed algorithmic trading strategies as part of the DFIC quant team.",
        link:"https://github.com/OlegGlo/DFICalgorithms",
        tech: ["Python","pandas_ta","numpy"]
    }
    const project2 = {
        name:"Personal Portfolio",
        org:"glotov.com",
        description:"Designed and developed this website as part of my react learning journey.",
        link:"https://github.com/OlegGlo/glotov.com",
        tech: ["React.js","CSS","HTML5"]
    }

    return (
        <section className='mainProjectsBackground'>
            <div className='mainProjectsFocus'>
                <div className='mainProjectsFocusTitle'>
                    <h1 className='sectionNumber'> 03.</h1>
                    <h2 className='sectionTitle'> Projects</h2>
                </div>
                <div className='mainProjectsFocusGrid'>
                    <div className='mainProjectsBigBlock' id='project1'>
                        <div className='mainProjectsBigBlockImageBlock1'>
                            <img className='mainProjectsImage1' alt='preview1' />
                        </div>
                        <div className='mainProjectsBigBlockText1'>
                            <p className='mainProjectsBigBlockTextOrgName'>{project1["org"]}</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>{project1["name"]}</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'>{project1["description"]}</p>
                            <Button
                                className='mainProjectsBigBlockTextProjButton'
                                variant="outlined"
                                endIcon={<GitHubIcon />}
                                size="large"
                                color="secondary"
                                sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover':{borderColor:'white', bgcolor:'#2e3e0f'}, height:"44px", borderRadius:"22px"}}
                                href={project1["link"]}
                                target="_blank"
                            >
                                VIEW
                            </Button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                {Object.keys(project1["tech"]).map((key,i) => (
                                    <div className='mainProjectsBigBlockTextTechBubble' key = {i*10}>
                                        <p className='techBubble'>{project1["tech"][key]}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className='mainProjectsBigBlock' id='project2'>
                        <div className='mainProjectsBigBlockImageBlock2'>
                            <img className='mainProjectsImage2' alt='preview2' />
                        </div>
                        <div className='mainProjectsBigBlockText2'>
                            <p className='mainProjectsBigBlockTextOrgName'>{project2["org"]}</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>{project2["name"]}</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'>{project2["description"]}</p>
                            <Button
                                variant="outlined"
                                endIcon={<GitHubIcon />}
                                size="large"
                                color="secondary"
                                sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover':{borderColor:'white', bgcolor:'#2e3e0f'}, height:"44px", borderRadius:"22px"}}
                                href={project2["link"]}
                                target="_blank"
                            >
                                VIEW
                            </Button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                {Object.keys(project2["tech"]).map((key,i) => (
                                    <div className='mainProjectsBigBlockTextTechBubble' key = {i}>
                                        <p className='techBubble'>{project2["tech"][key]}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}