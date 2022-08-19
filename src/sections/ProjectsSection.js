
import React from 'react';
import './ProjectSection.css';

import sash from '../content/sash.jpeg';

export const ProjectsSection = () => {

    return (
        <section className='projectBackground'>
            <div className='projectSectionContent'>
                <div className='projectSectionText'>
                    <h1>projects</h1>
                </div>
                <div className='projectSectionImage'>
                    <img src = {sash} alt = 'myself'/>
                </div>
            </div>
        </section>
    )
}