
import React from 'react';
import './SidebarNav.css';

import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';

export const SidebarNav = () => {

    return (
        <div className='navAreaNav'>
            <div className='navElements'>
                {/* <a href="#" class="w-nav-link">github</a>
                <a href="#" class="w-nav-link">linkedin</a>
                <a href="#" class="w-nav-link">instagram</a> */}

                <div className='email linkSocial'>
                    <a href="mailto:olegglotov99@gmail.com">
                        <EmailIcon sx={{ fontSize: 32, color: 'white' }} />
                    </a>
                </div>
                <div className='linkSocial'>
                    <a className='linkedin' href="https://www.linkedin.com/in/olegglotov/">
                        {/* <LinkedInIcon sx={{ fontSize: 35, color: 'white' }} /> */}
                        <LinkedInIcon sx={{ fontSize: 35}} />
                    </a>
                </div>
                <div className='linkSocial'>
                    <a className='github' href="https://github.com/OlegGlo">
                        <GitHubIcon sx={{ fontSize: 32}} />
                    </a>
                </div>
                <div className='linkSocial'>
                    <a className='instagram' href="https://www.instagram.com/oleg.gl/">
                        <InstagramIcon sx={{ fontSize: 35 }}  />
                    </a>
                </div>
            </div>
        </div>
    )
}