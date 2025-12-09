const skills = [
  { name: "C++", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "Express.js", category: "Backend" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "DBMS", category: "Fundamentals" },
  { name: "DSA", category: "Fundamentals" },
  { name: "OS", category: "Fundamentals" },
  { name: "CN", category: "Fundamentals" },
  { name: "Git", category: "Tools" },
  { name: "TypeScript", category: "Language" },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Technologies I Work With</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit spanning from low-level programming to cloud deployment
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group p-5 bg-background rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-lg font-medium mb-1">{skill.name}</div>
              <div className="text-xs text-muted-foreground">{skill.category}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
