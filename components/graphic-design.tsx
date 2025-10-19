"use client"

import { Palette, Smartphone, Sparkles, Brush } from "lucide-react"

interface DesignItem {
  id: string
  title: string
  description: string
  image: string
  category: string
}

const designItems: DesignItem[] = [
  {
    id: "1",
    title: "Social Media Campaign",
    description: "Instagram and Facebook graphics for digital marketing campaigns with modern aesthetics",
    image: "/social-media-graphics-design.jpg",
    category: "Social Media Graphics",
  },
  {
    id: "2",
    title: "Brand Identity Design",
    description: "Complete brand identity package including logo variations and brand guidelines",
    image: "/brand-identity-logo-design.jpg",
    category: "Logos",
  },
  {
    id: "3",
    title: "Digital Marketing Poster",
    description: "Eye-catching promotional posters for digital marketing campaigns",
    image: "/digital-marketing-poster-design.jpg",
    category: "Digital Marketing",
  },
  {
    id: "4",
    title: "Social Media Templates",
    description: "Reusable templates for Instagram stories, posts, and reels",
    image: "/social-media-templates.png",
    category: "Social Media Graphics",
  },
  {
    id: "5",
    title: "Logo Design Concepts",
    description: "Multiple logo concepts for tech and creative brands",
    image: "/logo-design-concepts.png",
    category: "Logos",
  },
  {
    id: "6",
    title: "Marketing Collateral",
    description: "Business cards, brochures, and promotional materials",
    image: "/marketing-collateral-design.jpg",
    category: "Digital Marketing",
  },
]

const categories = [
  { name: "Social Media Graphics", icon: Smartphone },
  { name: "Digital Marketing", icon: Sparkles },
  { name: "Logos", icon: Palette },
  { name: "Other Work", icon: Brush },
]

export default function GraphicDesign() {
  return (
    <section id="design" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Graphic Design Work</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my creative portfolio featuring social media graphics, digital marketing projects, logo designs, and
            other visual work created with modern design tools.
          </p>
        </div>

        {/* Category Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.name}
                className="card-hover p-6 bg-card rounded-xl border border-primary/20 hover:border-primary/50 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg">
                    <Icon className="text-primary" size={28} />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">{category.name}</h3>
              </div>
            )
          })}
        </div>

        {/* Design Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {designItems.map((item) => (
            <div
              key={item.id}
              className="card-hover group bg-card rounded-xl overflow-hidden border border-primary/20 hover:border-primary/50"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-primary/20 rounded-full mb-3">
                  <span className="text-xs font-semibold text-primary">{item.category}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">Interested in working together on a design project?</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/40 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
