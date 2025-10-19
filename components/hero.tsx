import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-sm font-semibold text-accent uppercase tracking-widest">Cloud & AI Engineer</span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-balance leading-tight text-foreground">
            Building <span className="text-primary">Scalable</span> Systems &{" "}
            <span className="text-secondary">AI-Powered</span> Apps
          </h1>

          <p className="text-xl sm:text-2xl text-foreground/70 text-balance font-light max-w-3xl mx-auto">
            15+ years of enterprise expertise in databases, cloud infrastructure, and generative AI
          </p>
        </div>

        <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed font-light">
          Specializing in full-stack development, database engineering, AI automation workflows, and turning complex
          data into elegant user experiences. From payroll systems serving 5,000+ employees to production-ready AI
          pipelines.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105"
          >
            View My Work <ArrowRight size={20} />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all duration-300"
          >
            Get In Touch
          </Link>
        </div>

        <div className="flex gap-4 justify-center pt-8">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-lg transition-all duration-300 border border-primary/30 hover:border-primary"
          >
            <Github size={24} />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-secondary/10 hover:bg-secondary text-secondary hover:text-secondary-foreground rounded-lg transition-all duration-300 border border-secondary/30 hover:border-secondary"
          >
            <Linkedin size={24} />
          </Link>
          <Link
            href="mailto:shahid@example.com"
            className="p-3 bg-accent/10 hover:bg-accent text-accent hover:text-accent-foreground rounded-lg transition-all duration-300 border border-accent/30 hover:border-accent"
          >
            <Mail size={24} />
          </Link>
        </div>
      </div>
    </section>
  )
}
