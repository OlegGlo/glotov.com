
import React from 'react';

import './MainProjects.css'


import GitHubIcon from '@mui/icons-material/GitHub';
import Button from '@mui/material/Button';

export const MainProjects = () => {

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
                            <p className='mainProjectsBigBlockTextOrgName'>McMaster U</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>DFIC quant fund work</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'>did some work, here is what i built. Have a look and maybe you will be interested. </p>
                            <Button
                                className='mainProjectsBigBlockTextProjButton'
                                variant="outlined"
                                endIcon={<GitHubIcon />}
                                size="large"
                                color="secondary"
                                sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover':{borderColor:'white', bgcolor:'#2e3e0f'}, height:"44px", borderRadius:"22px"}}
                                href="https://github.com/OlegGlo/DFICalgorithms"
                                target="_blank"
                            >
                                VIEW
                            </Button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>Python</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>pandas_ta</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>numpy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mainProjectsBigBlock' id='project2'>
                        <div className='mainProjectsBigBlockImageBlock2'>
                            <img className='mainProjectsImage2' alt='preview2' />
                        </div>
                        <div className='mainProjectsBigBlockText2'>
                            <p className='mainProjectsBigBlockTextOrgName'>glotov.com</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>personal portfolio</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'> did some work, here is what i built. Have a look and maybe you will be interested. </p>
                            <Button
                                variant="outlined"
                                endIcon={<GitHubIcon />}
                                size="large"
                                color="secondary"
                                sx={{ color: 'greenyellow', borderColor: 'yellowgreen', ':hover':{borderColor:'white', bgcolor:'#2e3e0f'}, height:"44px", borderRadius:"22px"}}
                                href="https://github.com/OlegGlo/glotov.com"
                                target="_blank"
                            >
                                VIEW
                            </Button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>React.js</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>css</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>html</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}