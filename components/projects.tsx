import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "AI Text-to-Video Generator",
    description:
      "An innovative AI-powered application that transforms text prompts into engaging video content. Leverages cutting-edge machine learning models for seamless content creation.",
    tech: ["Python", "React", "AI/ML", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "Mood-Based Chat App",
    description:
      "A unique social platform that analyzes user sentiment and matches them with compatible chat partners. Real-time messaging with emotion detection and smart recommendations.",
    tech: ["MERN Stack", "Socket.io", "NLP", "Redis"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio showcasing projects and skills. Built with performance and aesthetics in mind, featuring smooth animations and dark theme.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "#",
    live: "#",
    featured: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Projects</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Work</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A selection of projects that showcase my skills and passion for building
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative p-8 rounded-3xl border border-border bg-muted/20 hover:bg-muted/40 transition-all duration-300 ${
                project.featured ? "md:p-12" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  {project.featured && (
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">
                      Featured Project
                    </span>
                  )}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1.5 text-xs bg-muted rounded-lg border border-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="p-3 rounded-xl bg-muted border border-border hover:border-primary/50 transition-colors"
                    aria-label="View source code"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.live}
                    className="p-3 rounded-xl bg-muted border border-border hover:border-primary/50 transition-colors"
                    aria-label="View live demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
