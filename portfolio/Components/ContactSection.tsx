"use client";

import { Mail, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "minindubim@gmail.com",
      href: "mailto:minindubim@gmail.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "MininduBimsara",
      href: "https://github.com/MininduBimsara",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "minindu-bimsara",
      href: "https://linkedin.com/in/minindu-bimsara",
    },
  ];

  return (
    <section
      id="contact"
      className="py-32 px-6 border-t border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-light mb-16 tracking-tight">
          GET IN TOUCH
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <div className="space-y-12">
            <div>
              <p className="text-lg text-white/70 leading-relaxed mb-8">
                Have a project in mind or want to collaborate? Feel free to
                reach out. I'm always open to discussing new opportunities and
                interesting ideas.
              </p>
              <div className="w-24 h-px bg-white/30" />
            </div>

            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/30"
                  >
                    <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50 tracking-wider uppercase">
                        {item.label}
                      </p>
                      <p className="text-white/80 font-light">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-light mb-6 tracking-tight">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-white focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-white focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-white focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 border border-white/30 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all text-sm tracking-wider group"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
