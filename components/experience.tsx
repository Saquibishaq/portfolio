import { GraduationCap, Trophy } from "lucide-react"

const experiences = [
  {
    type: "education",
    title: "Bachelor's in Computer Science",
    organization: "University Name",
    period: "2021 - Present",
    description: "Pursuing B.Tech in Computer Science with focus on software development and AI/ML.",
    icon: GraduationCap,
  },
  {
    type: "achievement",
    title: "900+ Coding Problems",
    organization: "LeetCode / CodeForces / GFG",
    period: "Ongoing",
    description: "Consistently solving algorithmic problems to strengthen DSA skills and problem-solving abilities.",
    icon: Trophy,
  },
  {
    type: "achievement",
    title: "Cricket Achievements",
    organization: "School & District Level",
    period: "2017 - 2020",
    description:
      "Represented at school and district level cricket tournaments, demonstrating teamwork and competitive spirit.",
    icon: Trophy,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Experience & Education</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            My academic journey and achievements that shaped my skills
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              const isLeft = index % 2 === 0
              return (
                <div
                  key={exp.title}
                  className={`relative flex flex-col md:flex-row ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16`}
                >
                  {/* Content */}
                  <div className={`flex-1 ml-20 md:ml-0 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <div
                      className={`p-6 bg-background rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 ${
                        isLeft ? "md:mr-8" : "md:ml-8"
                      }`}
                    >
                      <span className="text-sm text-primary font-medium">{exp.period}</span>
                      <h3 className="text-xl font-bold mt-2">{exp.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">{exp.organization}</p>
                      <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-10 h-10 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                    <Icon size={18} className="text-primary" />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
