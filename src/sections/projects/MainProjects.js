
import React from 'react';

import './MainProjects.css'

import proj1 from '../../content/sas.jpeg';
import proj2 from '../../content/gf.jpeg';

export const MainProjects = () => {

    return (
        <section className='mainProjectsBackground'>
            <div className='mainProjectsFocus'>
                <div className='mainProjectsFocusTitle'>
                    <h1 className='sectionNumber'> 03.</h1>
                    <h2 className=' sectionTitle'> Projects</h2>
                </div>
                <div className='mainProjectsFocusGrid'>
                    <div className='mainProjectsBigBlock' id='project1'>
                        <div className='mainProjectsBigBlockImageBlock1'>
                            <img className='mainProjectsImage1' src = {proj1} alt = 'preview1'/>
                        </div>
                        <div className='mainProjectsBigBlockText1'>
                            <p className='mainProjectsBigBlockTextOrgName'>Org name</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>Proj name</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'> Proj descib </p>
                            <button className='mainProjectsBigBlockTextProjButton'>link</button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>html</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>css</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>java</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mainProjectsBigBlock' id='project2'>
                        <div className='mainProjectsBigBlockImageBlock2'>
                            <img className='mainProjectsImage2' src = {proj2} alt = 'preview2'/>
                        </div>
                        <div className='mainProjectsBigBlockText2'>
                        <p className='mainProjectsBigBlockTextOrgName'>Org name</p>
                            <h1 className='mainProjectsBigBlockTextProjName'>Proj name</h1>
                            <p className='mainProjectsBigBlockTextProjDecrib'> Proj descib </p>
                            <button className='mainProjectsBigBlockTextProjButton'>link</button>
                            <div className='mainProjectsBigBlockTextTechBubblesSection'>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>html</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>css</p>
                                </div>
                                <div className='mainProjectsBigBlockTextTechBubble'>
                                    <p className='techBubble'>java</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}