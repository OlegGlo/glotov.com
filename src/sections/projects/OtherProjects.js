
import React from 'react';

import './OtherProjects.css'

export const OtherProjects = () => {

    return (
        <section className='otherProjectsBackground'>
            
            <div className='otherProjects'>
                <div className='mainProjectsFocusTitle'>
                    <h1 className='sectionNumber'> 04.</h1>
                    <h2 className=' sectionTitle'> Other noteworthy projects</h2>
                </div>
                <div className='projectsOtherGrid'>
                    <div className = 'projectsSmallBlock'>
                        <p>example</p>
                        <button>link</button>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                        <button>link</button>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                        <button>link</button>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                        <button>link</button>
                    </div>
                    <div className = 'projectsSmallBlock' >
                        <p>example</p>
                        <button>link</button>
                    </div>
                </div>
            </div>
        </section>
    )
}
