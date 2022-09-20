
import React from 'react';
import './SidebarNav.css';

import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import TelegramIcon from '@mui/icons-material/Telegram';



import { Fade } from "react-awesome-reveal";

const isMobile = window.innerWidth < 600;

export const SidebarNav = () => {

    if (isMobile) { //mobile
        return (
            <div className='navAreaNav'>
                <div className='navElements'>
                    {/* <Slide delay={400}> */}
                    <div className='email linkSocial'>
                        <a href="mailto:olegglotov99@gmail.com">
                            <EmailIcon sx={{ fontSize: 32, color: 'white' }} />
                        </a>
                    </div>
                    {/* </Slide> */}
                    {/* <Fade delay={800} direction='left'> */}
                    <div className='linkSocial'>
                        <a className='linkedin' href="https://www.linkedin.com/in/olegglotov/">
                            {/* <LinkedInIcon sx={{ fontSize: 35, color: 'white' }} /> */}
                            <LinkedInIcon sx={{ fontSize: 35 }} />
                        </a>
                    </div>
                    {/* </Fade> */}
                    {/* <Fade delay={1200} direction='left'> */}
                    <div className='linkSocial'>
                        <a className='github' href="https://github.com/OlegGlo">
                            <GitHubIcon sx={{ fontSize: 32 }} />
                        </a>
                    </div>
                    {/* </Fade> */}
                    {/* <Fade delay={1600} direction='left'> */}
                    <div className='linkSocial'>
                        <a className='instagram' href="https://www.instagram.com/oleg.gl/">
                            <InstagramIcon sx={{ fontSize: 35 }} />

                        </a>
                    </div>
                    {/* </Fade> */}
                </div>
            </div>
        )
    } else { //Desktop
        return (
            <div className='navAreaNav'>
                <div className='navElements'>
                    {/* <Slide delay={400}> */}
                    <div className='email linkSocial'>
                        <a href="mailto:olegglotov99@gmail.com">
                            <EmailIcon sx={{ fontSize: 32, color: 'white' }} />
                        </a>
                    </div>
                    {/* </Slide> */}
                    <Fade delay={800} direction='left'>
                        <div className='linkSocial'>
                            <a className='linkedin' href="https://www.linkedin.com/in/olegglotov/">
                                {/* <LinkedInIcon sx={{ fontSize: 35, color: 'white' }} /> */}
                                <LinkedInIcon sx={{ fontSize: 35 }} />
                            </a>
                        </div>
                    </Fade>
                    <Fade delay={1200} direction='left'>
                        <div className='linkSocial'>
                            <a className='github' href="https://github.com/OlegGlo">
                                <GitHubIcon sx={{ fontSize: 32 }} />
                            </a>
                        </div>
                    </Fade>
                    <Fade delay={1600} direction='left'>
                        <div className='linkSocial'>
                            <a className='telegram' href="https://t.me/oleg_glo">
                                <TelegramIcon sx={{ fontSize: 35 }} />
                            </a>
                        </div>
                    </Fade>
                </div>
            </div>
        )
    }


}