"use client";

import { Mail, Github, Linkedin, Send } from "lucide-react";
import { bebasNeue } from "@/app/fonts";

const ContactSection = () => {
  const contactInfo = [
    { icon: Mail, label: "Email", value: "minindubim@gmail.com", href: "mailto:minindubim@gmail.com" },
    { icon: Github, label: "GitHub", value: "MininduBimsara", href: "https://github.com/MininduBimsara" },
    { icon: Linkedin, label: "LinkedIn", value: "minindu-abeywardena", href: "https://www.linkedin.com/in/minindu-abeywardena" },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-32 px-4 sm:px-6 border-t border-black/10 bg-[#f0ede8] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-10 sm:mb-14 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Let's Collaborate
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            GET IN TOUCH
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="space-y-8 sm:space-y-10">
            <div>
              <p className="text-sm sm:text-base text-black/60 leading-relaxed mb-6 sm:mb-8 font-light">
                Have a project in mind or want to collaborate? Feel free to reach out.
                I&apos;m always open to discussing new opportunities and interesting ideas.
              </p>
              <div className="w-12 h-[1.5px] bg-amber-600" />
            </div>

            <div className="space-y-3.5">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border border-black/8 bg-white/70 p-4 sm:p-5 hover:border-black hover:bg-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all duration-300"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 border border-black/15 flex items-center justify-center group-hover:border-black group-hover:bg-black group-hover:text-white transition-all flex-shrink-0 text-black">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-xs text-black/40 tracking-widest uppercase mb-1 font-bold">{item.label}</p>
                      <p className="text-xs sm:text-sm md:text-base text-black/70 font-light truncate group-hover:text-black transition-colors duration-200">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div className="border border-black/8 bg-white/70 p-6 sm:p-8 md:p-10 hover:shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:border-black/15 transition-all duration-400">
            <h3 className="text-xl sm:text-2xl font-light mb-6 sm:mb-8 tracking-tight text-black">
              Send a Message
            </h3>
            <form
              action="https://formsubmit.co/minindubim@gmail.com"
              method="POST"
              className="space-y-4 sm:space-y-5"
            >
              <input type="hidden" name="_subject" value="New Portfolio Contact" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={`${typeof window !== "undefined" ? window.location.origin : ""}/`} />
              <input type="hidden" name="_autoresponse" value="Thank you for reaching out! I'll get back to you as soon as possible." />

              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com" },
              ].map((field) => (
                <div key={field.id} className="space-y-2">
                  <label htmlFor={field.id} className="block text-[10px] sm:text-xs tracking-widest text-black/45 uppercase font-bold">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    name={field.id}
                    required
                    className="w-full bg-white border border-black/15 px-4 py-2.5 sm:py-3 text-sm text-black placeholder:text-black/30 focus:border-amber-600 focus:outline-none transition-colors duration-250"
                    placeholder={field.placeholder}
                  />
                </div>
              ))}

              <div className="space-y-2">
                <label htmlFor="message" className="block text-[10px] sm:text-xs tracking-widest text-black/45 uppercase font-bold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-white border border-black/15 px-4 py-2.5 sm:py-3 text-sm text-black placeholder:text-black/30 focus:border-amber-600 focus:outline-none transition-colors duration-250 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 sm:h-12 border border-black bg-black text-white flex items-center justify-center gap-2 hover:bg-transparent hover:text-black transition-all duration-300 text-xs sm:text-sm tracking-widest uppercase group font-semibold"
              >
                <span>Send Message</span>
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
