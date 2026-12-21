import { useState } from 'react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Reveal } from "react-awesome-reveal";

import './WorkExperienceSection.css'

// `short` is the employer's name in the narrow-screen tab row, where the full names do not fit side by side.
const jobs = [
    {
        company: "Bank of America",
        short: "BofA",
        role: "Quantitative Researcher",
        time: "June 2026 - August 2026",
        workdone: [
            "Constructed and evaluated FX carry portfolios for the Corporate Treasury / Global Funding desk across 27 G10 and emerging market currencies using 19 years of Bloomberg FX, interest-rate, and macro data",
            "Estimated UIP deviations via pooled Fama regressions on 6,700+ currency-months using a co-developed Python engine for portfolio construction, cost modeling, and risk attribution",
        ],
    },
    {
        company: "PayPal",
        short: "PayPal",
        role: "Quantitative Researcher",
        time: "March 2026 - May 2026",
        workdone: [
            "Pretrained a self-supervised transformer foundation model on 24M+ transaction sequences to learn general-purpose user representations transferable to downstream fraud and credit risk tasks",
            "Designed a structured multi-token encoding scheme that reduced vocabulary from 474K to 6K tokens and cut held-out UNK rate from 64.8% to 3.0%, improving generalization to unseen merchants and ZIP codes",
        ],
    },
    {
        company: "Numerati Partners",
        short: "Numerati",
        role: "Quantitative Analyst",
        time: "October 2025 - January 2026",
        workdone: [
            "Built an end-to-end pipeline to estimate plant-level emissions intensity signals from IR/hyperspectral satellite observations",
            "Calibrated a 3-factor clean spread option model via Bayesian regression for a planned paper with UChicago faculty and JPL",
            "Processed 0.2 TB of IR/visual/hyperspectral observations across 600 generators and an 8-year span",
        ],
    },
    {
        company: "BMO Capital Markets",
        short: "BMO",
        role: "Quantitative Analyst - Cross Asset Derivatives",
        time: "December 2023 - August 2024",
        workdone: [
            "Modernized Performance Attribution Analysis (PAA) for cross-asset derivatives by adding a Python precomputation layer and an interactive dashboard; improved PM workflow by enabling custom rollups and scenario slices across CA/US books",
            "Produced daily sensitivity reports with C# to evaluate existing product baskets' exposure to multiple market shock scenarios",
            "Optimized a data pipeline bottleneck feeding pricing and calibration workflows on the cross-asset desk, improving query speed by 20%",
        ],
    },
    {
        company: "TMK Group",
        short: "TMK",
        role: "Summer Intern - Software and Testing Team",
        time: "June 2022 - August 2022",
        workdone: [
            "Optimized Python simulation scripts resulting in a 10% decrease in computation time while allowing better interactivity for the engineering and design teams during all testing phases",
            "Remodelled oil and natural gas pipeline threaded connections in the Abaqus FEA to allow for more efficient stress testing simulations",
            "Co-drafted a complete documentation of the simulation scripts used in the testing process",
        ],
    },
    {
        company: "Sberbank CIB",
        short: "Sberbank",
        role: "Data Science Intern",
        time: "June 2021 - August 2021",
        workdone: [
            "Built credit risk models using logistic regression, random forest, and XGBoost to improve default prediction accuracy",
            "Developed a Python package for data cleaning interpretation, streamlining data preprocessing and enhancing analysis efficiency",
            "Collaborated with the data engineering team to deploy machine learning models into production, enabling team-wide utilization",
        ],
    },
];

const tabText = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    letterSpacing: '0.12em',
    textAlign: 'left',
    whiteSpace: 'nowrap',
};

// On wide screens the employers are a list down the side, with a marker on the selected one.
const wideTabs = {
    borderLeft: '1px solid var(--rule)',
    '& .MuiTab-root': {
        ...tabText,
        alignItems: 'flex-start',
        minHeight: '52px',
        padding: '12px 20px',
        opacity: 0.6,
        transition: 'opacity 0.3s',
    },
    '& .MuiTab-root:hover, & .MuiTab-root.Mui-selected': {
        opacity: 1,
    },
};

// On narrow screens the same list is turned on its side: rows of names, each row on a hairline,
// with a marker under the selected one. The names wrap onto a second row when they run out of width,
// so no employer is off screen and nothing needs sliding sideways.
const NARROW_ROW_HEIGHT = 44;

const narrowTabs = {
    '& .MuiTabs-list': {
        flexWrap: 'wrap',
        columnGap: '28px',
        // One hairline along the bottom of every row. A border would only go under the last row.
        backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${NARROW_ROW_HEIGHT - 1}px, var(--rule) ${NARROW_ROW_HEIGHT - 1}px ${NARROW_ROW_HEIGHT}px)`,
    },
    '& .MuiTab-root': {
        ...tabText,
        minWidth: 0,
        minHeight: `${NARROW_ROW_HEIGHT}px`,
        padding: 0,
        // The marker covers the hairline under its row.
        borderBottom: '2px solid transparent',
        opacity: 0.6,
        transition: 'opacity 0.3s, border-color 0.3s',
    },
    '& .MuiTab-root.Mui-selected': {
        borderBottomColor: 'var(--fg)',
        opacity: 1,
    },
};

// The marker MUI draws beside the selected tab. It goes on the right by default; this design has it on the left.
// MUI's marker cannot follow a row that wraps, so the narrow row draws its own as a border on the selected tab.
const wideIndicator = { backgroundColor: 'var(--fg)', left: 0, right: 'auto' };
const narrowIndicator = { display: 'none' };

export const WorkExperienceSection = () => {

    const [selected, setSelected] = useState(0);

    // The employer tabs run down the side on wide screens and sit above the job on narrow ones.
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
                        variant={isWide ? "scrollable" : "standard"}
                        scrollButtons={false}
                        value={selected}
                        onChange={handleChange}
                        textColor="inherit"
                        slotProps={{ indicator: { sx: isWide ? wideIndicator : narrowIndicator } }}
                        sx={isWide ? wideTabs : narrowTabs}
                    >
                        {jobs.map((job, i) => (
                            <Tab
                                label={isWide ? job.company : job.short}
                                aria-label={job.company}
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
