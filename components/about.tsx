import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/whatsapp-20image-202025-05-04-20at-2010.jpeg"
                alt="Saketh - Full Stack Developer"
                width={500}
                height={600}
                className="w-full object-cover aspect-[4/5]"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase">About Me</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
              Passionate Developer &<br />
              Problem Solver
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a Full Stack Developer specializing in the MERN stack, with a strong foundation in Data Structures &
                Algorithms. Having solved <span className="text-foreground font-medium">900+ coding problems</span>, I
                bring analytical thinking and clean code practices to every project.
              </p>
              <p>
                Beyond coding, I'm a cricket enthusiast with achievements at the school and district level. This
                competitive spirit drives me to constantly improve and deliver exceptional results.
              </p>
              <p>
                Currently focused on building AI-powered applications and exploring cloud technologies to create
                scalable, impactful solutions.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center p-4 bg-muted/50 rounded-xl border border-border">
                <div className="text-2xl md:text-3xl font-bold text-primary">900+</div>
                <div className="text-sm text-muted-foreground mt-1">Problems Solved</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-xl border border-border">
                <div className="text-2xl md:text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects Built</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-xl border border-border">
                <div className="text-2xl md:text-3xl font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground mt-1">Years Coding</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
