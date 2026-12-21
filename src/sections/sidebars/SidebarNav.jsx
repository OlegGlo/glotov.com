import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TelegramIcon from '@mui/icons-material/Telegram';
import { Reveal } from "react-awesome-reveal";

import './Sidebars.css';

// Left rail: monogram at the top, social links at the bottom.
export const SidebarNav = ({ onCopyEmail }) => {

    return (
        <aside className='rail'>
            <a className='railMonogram' href='#intro' aria-label='Back to top'>OG</a>

            <div className='railBottom'>
                {/* The right rail with the email is hidden on phones, so the email lives here instead. */}
                <button className='railIcon railEmailIcon' type='button' onClick={onCopyEmail} aria-label='Copy email address'>
                    <EmailIcon sx={{ fontSize: 26 }} />
                </button>
                <Reveal from='left' duration={1000} delay={800}>
                    <a className='railIcon' href="https://www.linkedin.com/in/olegglotov/" target='_blank' rel='noreferrer' aria-label='LinkedIn'>
                        <LinkedInIcon sx={{ fontSize: 28 }} />
                    </a>
                </Reveal>
                <Reveal from='left' duration={1000} delay={1200}>
                    <a className='railIcon' href="https://github.com/OlegGlo" target='_blank' rel='noreferrer' aria-label='GitHub'>
                        <GitHubIcon sx={{ fontSize: 26 }} />
                    </a>
                </Reveal>
                <Reveal from='left' duration={1000} delay={1600}>
                    <a className='railIcon' href="https://t.me/oleg_glo" target='_blank' rel='noreferrer' aria-label='Telegram'>
                        <TelegramIcon sx={{ fontSize: 28 }} />
                    </a>
                </Reveal>
            </div>
        </aside>
    )
}
