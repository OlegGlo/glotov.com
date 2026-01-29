import React from 'react';
import '../../styles/sections/projects/MainProjects.css';
import { Fade } from 'react-awesome-reveal';
import GitHubIcon from '@mui/icons-material/GitHub';
import Button from '@mui/material/Button';
import Background1 from '../../content/project1prev.png';
import Background2 from '../../content/project2prev.png';

const isMobile = window.innerWidth < 600;

interface Project {
  name: string;
  org: string;
  description: string;
  link: string;
  tech: string[];
  img: string;
}

interface ProjectsData {
  [key: string]: Project;
}

export const MainProjects: React.FC = () => {
  const mainProjects: ProjectsData = {
    project1: {
      name: 'DFIC Quant Team',
      org: 'McMaster U',
      description:
        'As Head of the DFIC Quant Team, I led a 15-person group of developers and traders. Personally focused on statistical arbitrage and high frequency crypto trading strategies.',
      link: 'https://github.com/DFIC-Quant-Fund',
      tech: ['Python', 'GO', 'pandas_ta'],
      img: Background1,
    },
    project2: {
      name: 'Satellite Imagery Labeling Platform',
      org: 'orbitwatch.xyz',
      description:
        'Designed and developed this project as part of the final year SE capstone. The platform uses crowd-sourcing and machine learning to label commercially sourced satellite images for specialized use cases.',
      link: 'https://orbitwatch.xyz/',
      tech: ['Python', 'PostgreSQL', 'AWS'],
      img: Background2,
    },
  };

  const renderProjectCard = (key: string, i: number) => (
    <div className="mainProjectsItem" key={i}>
      <div
        className="mainProjectsImage1"
        style={{ backgroundImage: `url(${mainProjects[key].img})` }}
      />
      <div className="mainProjectsOverlay">
        <p className="mainProjectsBigBlockTextOrgName fontSpaceMono">
          {mainProjects[key].org}
          {!isMobile && <span className="chevron top" />}
        </p>
        <h1 className="mainProjectsBigBlockTextProjName fontSpaceMono">
          {mainProjects[key].name}
        </h1>
        <p className="mainProjectsBigBlockTextProjDecrib">
          {mainProjects[key].description}
        </p>
        <Button
          variant="outlined"
          endIcon={<GitHubIcon />}
          size="large"
          color="secondary"
          sx={{
            color: 'white',
            borderColor: 'white',
            bgcolor: 'black',
            ':hover': {
              borderColor: 'yellowgreen',
              color: 'yellowgreen',
              bgcolor: 'black',
            },
            height: '44px',
            borderRadius: '22px',
            marginLeft: '3%',
          }}
          href={mainProjects[key].link}
          target="_blank"
        >
          VIEW
        </Button>
        <div className="mainProjectsBigBlockTextTechBubblesSection">
          {mainProjects[key].tech.map((techItem, k) => (
            <div className="mainProjectsBigBlockTextTechBubble" key={k}>
              <p className="techBubble fontSpaceMono">{techItem}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <section className="mainProjectsBackground">
        <div className="mainProjectsFocus">
          <div className="mainProjectsFocusTitle">
            <h1 className="sectionNumber">03.</h1>
            <h2 className="sectionTitle">Projects</h2>
          </div>
          <div className="mainProjectsFocusGrid">
            {Object.keys(mainProjects).map((key, i) => renderProjectCard(key, i))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mainProjectsBackground">
      <div className="mainProjectsFocus">
        <div className="mainProjectsFocusTitle">
          <h1 className="sectionNumber">03.</h1>
          <h2 className="sectionTitle">Projects</h2>
        </div>
        <div className="mainProjectsFocusGrid">
          {Object.keys(mainProjects).map((key, i) => (
            <Fade key={key} direction="up" delay={100 + i * 250} triggerOnce={false}>
              {renderProjectCard(key, i)}
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
};
