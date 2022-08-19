
import React from 'react';

import './ProjectsSection.css'

export const ProjectsSection = () => {

    return (
        <section className='projectsBackground'>
            <div className='projectsFocus'>
                <div>
                    <h1> 03.</h1>
                    <h2> Projects</h2>
                </div>
                <div className='projectsFocusGrid'>
                    <div className='projectsBigBlock' id='project1'>
                        <p>example</p>
                    </div>
                    <div className='projectsBigBlock' id='project2'>
                        <p>example</p>
                    </div>
                    <div className='projectsBigBlock' id='project3'>
                        <p>example</p>
                    </div>
                </div>
            </div>
            <div className='projectsOther'>
                <div>
                    <h2> Other noteworthy projects </h2>
                </div>
                <div className='projectsOtherGrid'>
                    <div className = 'projectsSmallBlock'>
                        <p>example</p>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                    </div>
                </div>
            </div>



        </section>
    )
}