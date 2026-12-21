import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import './App.css';
import { AboutSection } from './sections/AboutSection';
import { Footer } from './sections/Footer';
import { IntroSection } from './sections/IntroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { WorkExperienceSection } from './sections/WorkExperienceSection';
import { SidebarMail } from './sections/sidebars/SidebarMail';
import { SidebarNav } from './sections/sidebars/SidebarNav';

const EMAIL = 'oleg@glotov.com';

function App() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setEmailCopied(true);
  };

  const closeEmailCopied = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setEmailCopied(false);
  };

  return (
    <div className='App'>
      <SidebarNav onCopyEmail={copyEmail} />
      <main className='Content'>
        <IntroSection />
        <AboutSection />
        <WorkExperienceSection />
        <ProjectsSection />
        <Footer />
      </main>
      <SidebarMail email={EMAIL} onCopyEmail={copyEmail} />

      <Snackbar
        open={emailCopied}
        autoHideDuration={3000}
        onClose={closeEmailCopied}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert className='copyAlert' icon={false} onClose={closeEmailCopied}>
          Email copied to clipboard!
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;
