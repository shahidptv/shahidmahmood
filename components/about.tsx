import { Award, Zap, Users, Code2, Database, Lightbulb } from "lucide-react"

export default function About() {
  const stats = [
    { icon: Award, label: "Years of Experience", value: "15+" },
    { icon: Users, label: "Users Served", value: "5K+" },
    { icon: Code2, label: "Projects Delivered", value: "20+" },
  ]

  const highlights = [
    {
      icon: Database,
      title: "Database Engineering",
      desc: "High-availability systems, optimization, and performance tuning",
    },
    { icon: Zap, title: "AI & Automation", desc: "Generative AI pipelines, prompt engineering, n8n workflows" },
    { icon: Lightbulb, title: "Full-Stack Development", desc: "Next.js, React, FastAPI, serverless architectures" },
  ]

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-foreground">About Me</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="space-y-8 text-lg text-foreground/70 leading-relaxed mb-16">
          <p className="text-xl font-light text-foreground">
            I combine deep operational experience in database engineering and broadcast systems with modern cloud and
            generative-AI toolchains. Over 15+ years, I've designed high-availability databases, built enterprise web
            apps, and executed mission-critical systems.
          </p>

          <p className="text-foreground/70">
            Recently, my focus has shifted to generative-AI pipelines, prompt engineering, and automation (Gemini CLI,
            Qwen Code CLI, n8n) to accelerate product development and create intelligent workflows. I'm passionate about
            turning complex backend data into clean, fast, and intuitive user experiences.
          </p>

          <p className="text-foreground/70">
            I'm actively seeking roles where I can bridge data engineering, automation, and AI to build scalable,
            user-facing systems. Whether it's a payroll engine for 5,000+ employees or a production-ready Next.js app
            backed by serverless infrastructure, I'm committed to delivering measurable impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20 hover:border-primary/50 transition-all duration-300 card-hover group"
              >
                <Icon className="w-8 h-8 text-primary mb-4 group-hover:text-accent transition-colors" />
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-foreground/60 font-medium">{stat.label}</div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            return (
              <div
                key={index}
                className="p-6 bg-card border-2 border-primary/20 rounded-lg hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <Icon className="w-6 h-6 text-accent mb-3" />
                <h3 className="text-lg font-bold text-foreground mb-2">{highlight.title}</h3>
                <p className="text-sm text-foreground/60">{highlight.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
