import { Navbar } from './components/navbar/page';
import { HeroSection } from './components/home/page'; 
import { AboutSection } from './components/about/page';
import { SkillsSection } from './components/skills/page';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-[var(--color-accent)] selection:text-white">
      <Navbar />
      <main>
        <HeroSection />   
        <AboutSection />
        <SkillsSection />
      </main>
    </div>
  );
}

export default App;