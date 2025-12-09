import { ArrowDown } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-4xl mx-auto text-center z-10">
        <div className="inline-block px-4 py-1.5 bg-muted rounded-full text-sm text-muted-foreground mb-6 animate-fade-in">
          Full Stack Developer • Problem Solver
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up">
          Hi, I'm <span className="text-primary">SAQUIB </span>
          <br />
          <span className="text-muted-foreground">I build things for the web</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
          MERN Stack Developer passionate about creating elegant solutions. 900+ coding problems solved. Building
          AI-powered applications that matter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a
            href="#contact"
            className="px-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all duration-200 hover:scale-105"
          >
            Contact Me
          </a>
          <a
            href="#projects"
            className="px-8 py-3.5 bg-muted text-foreground rounded-xl font-medium hover:bg-muted/80 transition-all duration-200 border border-border"
          >
            View Projects
          </a>
        </div>

        <a
          href="#about"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  )
}
