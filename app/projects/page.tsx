import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ProjectGrid } from "@/components/FeaturedProject";
import { projects } from "@/components/projects";
export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <section className="wrap work">
        <h1>All projects</h1>
        <ProjectGrid items={projects} />
      </section>
      <Footer />
    </main>
  );
}
