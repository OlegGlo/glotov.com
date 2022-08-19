
import React from 'react';
import me from '../content/me.png';
import './AboutSection.css';

export const AboutSection = () => {

    return (
        <section className='aboutBackground'>
            <div className='aboutSectionText'>
                <div className='aboutSectionTitle'>
                    <h1>01. About me</h1>
                </div>
                <div>
                    <p>
                        paragraph 1
                    </p>
                    <br></br>
                    <p>
                        paragraph 1
                    </p>
                </div>
                <div>
                    <ul> stack
                        <li>c++ </li>
                        <li>vim</li>
                        <li>c--</li>
                        <li>c hashtag</li>
                    </ul>
                </div>
            </div>
            <div className='aboutSectionImage'>
                <img src = {me} alt = 'myself'/>
            </div>
        </section>
    )
}