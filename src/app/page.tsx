import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Expertise } from "@/components/home/expertise";
import { Hero } from "@/components/home/hero";
import { Impact } from "@/components/home/impact";
import { NotesPreview } from "@/components/home/notes-preview";
import { Work } from "@/components/home/work";
import { education, profile, site } from "@/data/profile";
import { getNotes } from "@/lib/notes";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: "EZ Works Pvt. Ltd." },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: ["Applied AI", "Multi-agent systems", "GraphRAG", "Retrieval-augmented generation", "Distributed systems", "Backend engineering"],
};

export default async function HomePage() {
  const notes = await getNotes();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Impact />
      <About />
      <Work />
      <Experience />
      <Expertise />
      <NotesPreview published={notes} />
      <Education />
      <Contact />
    </>
  );
}
