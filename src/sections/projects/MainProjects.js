
import React from 'react';

import './MainProjects.css'

export const MainProjects = () => {

    return (
        <section className='mainProjectsBackground'>
            <div className='mainProjectsFocus'>
                <div>
                    <h1> 03.</h1>
                    <h2> Projects</h2>
                </div>
                <div className='mainProjectsFocusGrid'>
                    <div className='mainProjectsBigBlock' id='project1'>
                        <p>example</p>
                    </div>
                    <div className='mainProjectsBigBlock' id='project2'>
                        <p>example</p>
                    </div>
                </div>
            </div>
        </section>
    )
}