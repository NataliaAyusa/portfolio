import { Navbar } from './components/navbar/page';
import { HeroSection } from './components/home/page';
import { AboutSection } from './components/about/page';
import { SkillsSection } from './components/skills/page';
import { ProjectsSection } from './components/projects/page';
import { ContactSection } from './components/contact/page';

function App() {
  return (
    <div className="min-h-screen bg-canvas text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
      </main>
      <ContactSection />
    </div>
  );
}

export default App;