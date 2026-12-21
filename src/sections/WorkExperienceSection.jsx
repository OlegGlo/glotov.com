import { useState } from 'react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Reveal } from "react-awesome-reveal";

import './WorkExperienceSection.css'

const jobs = [
    {
        company: "BMO Capital Markets",
        role: "Quantitative Analyst - Cross Asset Derivatives",
        time: "December 2023 – August 2024",
        workdone: [
            "Implemented and deployed a full-stack Performance Attribution Analysis application utilizing PostgreSQL, Flask (Python), and React.js used by Canadian and US based teams",
            "Produced daily sensitivity reports for existing product baskets to assess their sensitivity to multiple market shock scenarios",
            "Improved and automated the quarterly production of a comprehensive report on option risk hedges' performance using VBA",
            "Contributed to the design of new database pipelines and clustering methods, optimizing data processing for trading floor teams, resulting in a 40% improvement in average query speed",
        ],
    },
    {
        company: "TMK Group",
        role: "Summer Intern - Software and Testing Team",
        time: "June 2022 – August 2022",
        workdone: [
            "Optimized Python simulation scripts resulting in a 10% decrease in computation time while allowing better interactivity for the engineering and design teams during all testing phases",
            "Remodelled oil and natural gas pipeline threaded connections in the Abaqus FEA to allow for more efficient stress testing simulations",
            "Co-drafted a complete documentation of the simulation scripts used in the testing process",
        ],
    },
    {
        company: "Sberbank CIB",
        role: "Data Science Intern",
        time: "June 2021 – August 2021",
        workdone: [
            "Built credit risk models using logistic regression, random forest, and XGBoost to improve default prediction accuracy",
            "Developed a Python package for data cleaning interpretation, streamlining data preprocessing and enhancing analysis efficiency",
            "Collaborated with the data engineering team to deploy machine learning models into production, enabling team-wide utilization",
        ],
    },
];

export const WorkExperienceSection = () => {

    const [selected, setSelected] = useState(0);

    // The company tabs run down the side on wide screens and across the top on narrow ones.
    const isWide = useMediaQuery('(min-width:901px)');

    const handleChange = (event, newValue) => {
        setSelected(newValue);
    };

    return (
        <section className='section inverted work' id='experience'>
            <header className='sectionHeader'>
                <span className='sectionNumber'>02</span>
                <h2 className='sectionTitle'>Work Experience</h2>
            </header>

            <div className='sectionBody'>
                <div className='workLayout'>
                    <Tabs
                        aria-label="Employers"
                        orientation={isWide ? "vertical" : "horizontal"}
                        variant="scrollable"
                        scrollButtons={false}
                        value={selected}
                        onChange={handleChange}
                        textColor="inherit"
                        slotProps={{
                            indicator: {
                                sx: {
                                    backgroundColor: 'var(--fg)',
                                    // On vertical tabs MUI puts the indicator on the right, this design has it on the left.
                                    left: isWide ? 0 : undefined,
                                    right: isWide ? 'auto' : undefined,
                                },
                            },
                        }}
                        sx={{
                            borderLeft: isWide ? '1px solid var(--rule)' : 'none',
                            borderBottom: isWide ? 'none' : '1px solid var(--rule)',
                            '& .MuiTab-root': {
                                alignItems: 'flex-start',
                                minHeight: '52px',
                                padding: isWide ? '12px 20px' : '12px 16px 12px 0',
                                marginRight: isWide ? 0 : '12px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.78rem',
                                letterSpacing: '0.12em',
                                textAlign: 'left',
                                whiteSpace: 'nowrap',
                                opacity: 0.6,
                                transition: 'opacity 0.3s',
                            },
                            '& .MuiTab-root:hover, & .MuiTab-root.Mui-selected': {
                                opacity: 1,
                            },
                        }}
                    >
                        {jobs.map((job, i) => (
                            <Tab
                                label={job.company}
                                id={`job-tab-${i}`}
                                aria-controls={`job-panel-${i}`}
                                key={job.company}
                            />
                        ))}
                    </Tabs>

                    {jobs.map((job, i) => (
                        <div
                            className='workPanel'
                            role="tabpanel"
                            id={`job-panel-${i}`}
                            aria-labelledby={`job-tab-${i}`}
                            hidden={selected !== i}
                            key={job.company}
                        >
                            {selected === i && (
                                <>
                                    <h3 className='workRole'>{job.role}</h3>
                                    <p className='workMeta'>
                                        <span>{job.company}</span>
                                        <span>{job.time}</span>
                                    </p>
                                    <ol className='workList'>
                                        {job.workdone.map((item, k) => (
                                            <Reveal as="li" from={{ opacity: 0, x: "-100%" }} duration={1200} delay={100+k*150} key={item}>
                                                {item}
                                            </Reveal>
                                        ))}
                                    </ol>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
