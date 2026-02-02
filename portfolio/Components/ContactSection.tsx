"use client";

import { Mail, Github, Linkedin, Send } from "lucide-react";

const ContactSection = () => {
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
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-light mb-12 sm:mb-16 tracking-tight">
          GET IN TOUCH
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="space-y-8 sm:space-y-12">
            <div>
              <p className="text-sm sm:text-base md:text-lg text-white/70 leading-relaxed mb-6 sm:mb-8">
                Have a project in mind or want to collaborate? Feel free to
                reach out. I&apos;m always open to discussing new opportunities
                and interesting ideas.
              </p>
              <div className="w-16 sm:w-24 h-px bg-white/30" />
            </div>

            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 sm:gap-4 border border-white/10 bg-white/5 p-3 sm:p-4 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/20 flex items-center justify-center group-hover:border-white group-hover:scale-110 transition-all flex-shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-white/50 tracking-wider uppercase">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm text-white/80 font-light truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="border border-white/10 bg-white/5 p-4 sm:p-6 md:p-8">
            <h3 className="text-xl sm:text-2xl font-light mb-4 sm:mb-6 tracking-tight">
              Send a Message
            </h3>
            <form
              action="https://formsubmit.co/minindubim@gmail.com"
              method="POST"
              className="space-y-4 sm:space-y-6"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact"
              />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value={`${typeof window !== "undefined" ? window.location.origin : ""}/`}
              />
              <input
                type="hidden"
                name="_autoresponse"
                value="Thank you for reaching out! I'll get back to you as soon as possible."
              />

              <div>
                <label
                  htmlFor="name"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-1 sm:mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-black border border-white/20 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-1 sm:mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-black border border-white/20 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-wider text-white/50 uppercase mb-1 sm:mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-black border border-white/20 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-white focus:border-white focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full h-10 sm:h-12 border border-white/30 flex items-center justify-center gap-2 hover:border-white hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all text-xs sm:text-sm tracking-wider group"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
