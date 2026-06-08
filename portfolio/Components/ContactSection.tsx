"use client";

import { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { bebasNeue } from "@/app/fonts";

const contactInfo = [
  { icon: Mail, label: "Email", value: "minindubim@gmail.com", href: "mailto:minindubim@gmail.com" },
  { icon: Github, label: "GitHub", value: "MininduBimsara", href: "https://github.com/MininduBimsara" },
  { icon: Linkedin, label: "LinkedIn", value: "minindu-abeywardena", href: "https://www.linkedin.com/in/minindu-abeywardena" },
];

const inquiryTemplates = [
  {
    id: "recruitment",
    label: "Hiring / Recruitment",
    subject: "Full-Time Role Inquiry",
    text: "Hi Minindu, I'm reaching out regarding a software engineering opportunity at [Company]. We'd love to discuss your background in Laravel/Next.js..."
  },
  {
    id: "project",
    label: "Project Collaboration",
    subject: "Collaboration Proposal",
    text: "Hi Minindu, I have a project proposal involving web/mobile development and would love to collaborate. Here's a brief overview: [Outline project details]..."
  },
  {
    id: "general",
    label: "Just saying Hi",
    subject: "General Connection",
    text: "Hi Minindu, I saw your portfolio and wanted to connect. I'm really impressed by the work you've done, especially [specific project or skill]..."
  }
];

const ContactSection = () => {
  const [activeTemplate, setActiveTemplate] = useState(inquiryTemplates[2]);
  const [message, setMessage] = useState(inquiryTemplates[2].text);

  const handleTemplateSelect = (temp: typeof inquiryTemplates[0]) => {
    setActiveTemplate(temp);
    setMessage(temp.text);
  };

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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* Left: Contact Info & Topic Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Quick Template Selector */}
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-black/30 uppercase mb-3">
                  Select Inquiry Topic
                </p>
                <p className="text-xs sm:text-sm text-black/60 font-light leading-relaxed mb-4">
                  Select a category to pre-populate a quick message template in the form, or write your own message from scratch.
                </p>
              </div>

              <div className="space-y-2">
                {inquiryTemplates.map((temp) => {
                  const isActive = temp.id === activeTemplate.id;
                  return (
                    <button
                      key={temp.id}
                      onClick={() => handleTemplateSelect(temp)}
                      className={`w-full text-left py-3 px-4 border transition-all duration-200 focus:outline-none flex items-center justify-between ${
                        isActive
                          ? "bg-white border-black shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
                          : "bg-white/40 border-black/5 hover:bg-white/80 hover:border-black/15"
                      }`}
                    >
                      <span className={`text-xs sm:text-sm font-light ${isActive ? "text-black font-normal" : "text-black/60"}`}>
                        {temp.label}
                      </span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Social Links Directory */}
            <div className="space-y-3 pt-6 border-t border-black/5">
              <p className="text-[10px] font-bold tracking-widest text-black/30 uppercase mb-2">
                Direct Channels
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3.5 border border-black/5 bg-white/50 px-3.5 py-3 hover:border-black/15 hover:bg-white transition-all duration-250"
                    >
                      <div className="w-8 h-8 border border-black/10 flex items-center justify-center group-hover:border-black group-hover:bg-black group-hover:text-white transition-all flex-shrink-0 text-black">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
                        <span className="text-[10px] font-bold tracking-wider text-black/40 uppercase">{item.label}</span>
                        <span className="text-xs text-black/70 font-light truncate group-hover:text-black">{item.value}</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 border border-black/8 bg-white/70 p-6 sm:p-8 md:p-10 hover:shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:border-black/15 transition-all duration-400">
            <h3 className="text-xl sm:text-2xl font-light mb-6 sm:mb-8 tracking-tight text-black">
              Send a Message
            </h3>
            <form
              action="https://formsubmit.co/minindubim@gmail.com"
              method="POST"
              className="space-y-4 sm:space-y-5"
            >
              <input type="hidden" name="_subject" value={`Portfolio Contact - ${activeTemplate.subject}`} />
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
                  Message ({activeTemplate.label} Template)
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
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
