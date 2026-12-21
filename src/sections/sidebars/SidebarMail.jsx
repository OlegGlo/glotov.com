import { useEffect, useState } from 'react';
import { Reveal } from "react-awesome-reveal";

import './Sidebars.css';

// The numbered sections, in page order. `id` is the section element's id.
const sections = [
    { id: 'about', number: '01', name: 'About me' },
    { id: 'experience', number: '02', name: 'Work Experience' },
    { id: 'projects', number: '03', name: 'Projects' },
];

// Right rail: section index at the top, email at the bottom (click copies it).
export const SidebarMail = ({ email, onCopyEmail }) => {

    // The id of the numbered section on screen, or null on the landing page.
    const [current, setCurrent] = useState(null);

    useEffect(() => {
        // The margins shrink the observed area to a line across the middle of the screen,
        // so a section is the current one exactly while it covers that line.
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    setCurrent(entry.target.id);
                } else {
                    setCurrent((id) => (id === entry.target.id ? null : id));
                }
            }
        }, { rootMargin: '-50% 0px -50% 0px' });

        for (const section of sections) {
            observer.observe(document.getElementById(section.id));
        }
        return () => observer.disconnect();
    }, []);

    return (
        <aside className='rail railRight'>
            <nav className='railIndex' aria-label='Sections'>
                {sections.map((section) => (
                    <a
                        href={`#${section.id}`}
                        aria-label={section.name}
                        aria-current={current === section.id ? 'location' : undefined}
                        key={section.id}
                    >
                        {section.number}
                    </a>
                ))}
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
