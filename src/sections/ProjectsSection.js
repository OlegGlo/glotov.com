
import React from 'react';
import './ProjectSection.css';

import gf from '../content/gf.jpeg';

export const ProjectsSection = () => {

    return (
        <section className='projectBackground'>
            <div className='projectSectionContent'>
                <div className='projectSectionText'>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                    <h1>I LOVE MY GIRLFRIEND VERY MUCH</h1>
                </div>
                <div className='projectSectionImage'>
                    <img src = {gf} alt = 'myself'/>
                </div>
            </div>
        </section>
    )
}