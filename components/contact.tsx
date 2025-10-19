"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Linkedin, Github, MapPin, Phone, Send, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-3">Let's Connect</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm always interested in hearing about new projects, opportunities, and collaborations. Feel free to
                reach out and let's create something amazing together!
              </p>
            </div>

            <div className="space-y-4">
              <Link
                href="mailto:shahid@example.com"
                className="flex items-center gap-4 p-5 bg-gradient-to-br from-card to-card/50 border border-primary/20 rounded-xl hover:border-primary/50 transition-all duration-300 group card-hover"
              >
                <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                  <Mail className="text-primary group-hover:text-primary-foreground transition-colors" size={24} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Email</div>
                  <div className="font-semibold text-foreground">shahid@example.com</div>
                </div>
              </Link>

              <Link
                href="tel:+923001234567"
                className="flex items-center gap-4 p-5 bg-gradient-to-br from-card to-card/50 border border-primary/20 rounded-xl hover:border-primary/50 transition-all duration-300 group card-hover"
              >
                <div className="p-3 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg group-hover:from-secondary group-hover:to-accent transition-all duration-300">
                  <Phone className="text-secondary group-hover:text-accent-foreground transition-colors" size={24} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Phone</div>
                  <div className="font-semibold text-foreground">+92 300 1234567</div>
                </div>
              </Link>

              <div className="flex items-center gap-4 p-5 bg-gradient-to-br from-card to-card/50 border border-accent/20 rounded-xl">
                <div className="p-3 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Location</div>
                  <div className="font-semibold text-foreground">Mirpur, Pakistan</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-lg hover:from-primary hover:to-secondary hover:text-primary-foreground transition-all duration-300"
              >
                <Github size={24} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gradient-to-br from-secondary/20 to-accent/20 border border-secondary/30 rounded-lg hover:from-secondary hover:to-accent hover:text-accent-foreground transition-all duration-300"
              >
                <Linkedin size={24} />
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-8 bg-gradient-to-br from-card to-card/50 border border-primary/20 rounded-xl"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-3 text-foreground">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-3 text-foreground">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-3 text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 text-foreground placeholder:text-muted-foreground resize-none"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {submitted ? (
                <>
                  <CheckCircle size={20} />
                  Message Sent!
                </>
              ) : (
                <>
                  <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
