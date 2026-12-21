import { Reveal } from "react-awesome-reveal";

import './Sidebars.css';

// Right rail: section index at the top, email at the bottom (click copies it).
export const SidebarMail = ({ email, onCopyEmail }) => {

    return (
        <aside className='rail railRight'>
            <nav className='railIndex' aria-label='Sections'>
                <a href='#about' aria-label='About me'>01</a>
                <a href='#experience' aria-label='Work Experience'>02</a>
                <a href='#projects' aria-label='Projects'>03</a>
            </nav>

            <div className='railBottom'>
                <Reveal from='right' duration={1000} delay={2000}>
                    <button className='railEmail' type='button' onClick={onCopyEmail} aria-label={`Copy email address ${email}`}>
                        {email}
                    </button>
                </Reveal>
            </div>
        </aside>
    )
}
