import { useState, useEffect } from "react";
import {
  Navbar,
  LivePreviewModal,
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  GitHubSection,
  ContactSection,
  Footer,
} from "./components";

export default function App() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState("");
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/shekhmohibur/repos")
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const filtered = data
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime(),
          )
          .slice(0, 6);

        setRepos(filtered);
      })
      .catch(() => {});
  }, []);

  const handlePreview = (url: string, title: string) => {
    setPreviewUrl(url);
    setPreviewTitle(title);
  };

  return (
    <div className="relative w-full min-h-screen bg-paper text-ink selection:bg-accent selection:text-white">
      <Navbar />

      <LivePreviewModal
        isOpen={!!previewUrl}
        onClose={() => setPreviewUrl(null)}
        url={previewUrl || ""}
        title={previewTitle}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onPreview={handlePreview} />
        <GitHubSection repos={repos} />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
