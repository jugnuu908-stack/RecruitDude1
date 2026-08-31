import {
  UserCheck,
  ArrowRight,
  Briefcase,
  Headphones,
  Settings,
  FileText,
  BarChart3,
  Megaphone,
  Globe,
  Heart,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Compass,
  FileCheck,
  Ear,
  Target,
  Handshake,
  Users,
  MessageSquare,
  Building2,
  MessageCircle,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useState } from 'react';

/* ─── Talent Section ─── */
export function Talent() {
  const { ref, isInView } = useInView();

  return (
    <section id="talent" ref={ref} className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 mb-6 ${
              isInView ? 'animate-fade-up' : 'opacity-0'
            }`}>
              <UserCheck className="w-4 h-4 text-accent-600" />
              <span className="text-accent-600 text-sm font-medium">For Professionals</span>
            </div>
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
              isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
            }`}>
              Your Experience.{' '}
              <span className="text-accent-500">Your Next Opportunity.</span>
            </h2>
            <p className={`text-lg text-navy-600 leading-relaxed mb-8 ${
              isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
            }`}>
              Looking for your next career move? Share your resume with RecruitDude and we'll consider your profile for opportunities that match your skills and experience.
            </p>
            <a
              href="#contact"
              className={`group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent-500 text-navy-950 font-semibold hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent-500/25 ${
                isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'
              }`}
            >
              <FileCheck className="w-5 h-5" />
              Submit Your Resume
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right - Visual */}
          <div className={`${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative bg-navy-900 rounded-3xl p-10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-navy-900 to-navy-800" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
                  <UserCheck className="w-3.5 h-3.5 text-accent-400" />
                  <span className="text-accent-400 text-xs font-medium">For Talent</span>
                </div>
                <h3 className="font-heading font-bold text-white text-xl mb-8">A Simple Way to Get Started.</h3>
                <div className="space-y-6">
                  {[
                    { step: 'Share Your Profile', desc: 'Send us your resume and career details.' },
                    { step: 'We Review', desc: 'We consider your experience against relevant opportunities.' },
                    { step: 'We Connect', desc: 'If there is a suitable match, we\'ll get in touch.' },
                  ].map((item, i) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent-400 text-sm font-bold">{i + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-white text-sm mb-1">{item.step}</h4>
                        <p className="text-navy-300 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Opportunities ─── */
export function Opportunities() {
  const { ref, isInView } = useInView();

  const areas = [
    { icon: Briefcase, label: 'Sales' },
    { icon: Headphones, label: 'Customer Support' },
    { icon: FileText, label: 'Administration' },
    { icon: Settings, label: 'Operations' },
    { icon: Globe, label: 'Technology' },
    { icon: Megaphone, label: 'Marketing' },
    { icon: BarChart3, label: 'Finance' },
    { icon: Heart, label: 'Human Resources' },
  ];

  return (
    <section id="opportunities" ref={ref} className="py-24 bg-navy-50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 0L48 6.7C96 13.3 192 26.7 288 31.7C384 36.7 480 33.3 576 28.3C672 23.3 768 16.7 864 16.7C960 16.7 1056 23.3 1152 26.7C1248 30 1344 30 1392 30L1440 30V60H0Z" fill="white" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900 border border-navy-700 mb-6 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <Compass className="w-4 h-4 text-accent-400" />
            <span className="text-accent-400 text-sm font-medium">Opportunities</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-4 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            Explore Your Next{' '}
            <span className="text-accent-500">Career Move.</span>
          </h2>
          <p className={`text-lg text-navy-600 max-w-2xl mx-auto leading-relaxed ${
            isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
          }`}>
            Discover opportunities across sales, customer support, administration, operations, retail, marketing, finance, technology and other professional functions.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {areas.map((area, index) => (
            <div
              key={area.label}
              className={`group p-6 rounded-2xl bg-white border border-navy-100 hover:border-accent-300 hover:shadow-lg hover:shadow-accent-500/5 transition-all duration-300 text-center ${
                isInView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 2) * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-navy-50 group-hover:bg-accent-50 flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                <area.icon className="w-6 h-6 text-navy-500 group-hover:text-accent-600 transition-colors duration-300" />
              </div>
              <h3 className="font-heading font-bold text-navy-900">{area.label}</h3>
            </div>
          ))}
        </div>

        <div className={`text-center ${isInView ? 'animate-fade-up animation-delay-600' : 'opacity-0'}`}>
          <p className="text-navy-500 mb-6">
            Don't see the right role? Submit your resume and we'll contact you when a suitable opportunity becomes available.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-all duration-200 shadow-lg shadow-navy-900/25"
          >
            <FileCheck className="w-5 h-5" />
            Submit Your Resume
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
export function CTASection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative rounded-3xl overflow-hidden ${
          isInView ? 'animate-scale-in' : 'opacity-0'
        }`}>
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

          {/* Content */}
          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <MessageSquare className="w-4 h-4 text-accent-400" />
              <span className="text-accent-400 text-sm font-medium">Let's Connect</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready for Your Next{' '}
              <span className="gradient-text">Move?</span>
            </h2>
            <p className="text-navy-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you're hiring for your team or exploring a new opportunity, start a conversation with RecruitDude.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-accent-500 text-navy-950 font-bold text-lg hover:bg-accent-400 transition-all duration-300 shadow-xl shadow-accent-500/25"
              >
                <Users className="w-5 h-5" />
                Hire Talent
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 text-white font-bold text-lg hover:bg-white/15 transition-all duration-300 border border-white/20"
              >
                <FileCheck className="w-5 h-5" />
                Submit Your Resume
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── About ─── */
export function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" ref={ref} className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900 border border-navy-700 mb-6 ${
              isInView ? 'animate-fade-up' : 'opacity-0'
            }`}>
              <Building2 className="w-4 h-4 text-accent-400" />
              <span className="text-accent-400 text-sm font-medium">About RecruitDude</span>
            </div>
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
              isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
            }`}>
              Built Around Better{' '}
              <span className="text-accent-500">Connections.</span>
            </h2>
            <p className={`text-lg text-navy-600 leading-relaxed mb-6 ${
              isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
            }`}>
              RecruitDude helps companies find qualified talent and connects professionals with relevant career opportunities.
            </p>
            <p className={`text-navy-500 leading-relaxed ${
              isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'
            }`}>
              We take the time to understand what a company needs and what a candidate brings, then focus on creating a connection that makes sense for both sides.
            </p>
          </div>

          {/* Right - Visual Card */}
          <div className={`${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-500/20 to-blue-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-navy-900 rounded-3xl p-10 space-y-8">
                <div className="space-y-6">
                  {[
                    { icon: Ear, title: 'Understand', desc: 'We listen before we start the search.' },
                    { icon: Target, title: 'Quality', desc: 'We focus on relevant skills, experience and suitability.' },
                    { icon: Handshake, title: 'Communicate', desc: 'We keep the process clear and professional.' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-accent-400" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-white mb-1">{item.title}</h4>
                        <p className="text-navy-300 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── LinkedIn Icon ─── */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.139 1.45-2.139 2.935v5.671H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── Contact ─── */
export function Contact() {
  const { ref, isInView } = useInView();
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    type: 'hire',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your enquiry. We will get back to you shortly.');
    setFormState({ name: '', company: '', email: '', phone: '', type: 'hire', message: '' });
  };

  const contactChannels = [
    {
      icon: MessageCircle,
      href: 'https://wa.me/919876543210',
      hrefLabel: '+91 98765 43210',
      label: 'Call or WhatsApp',
      description: 'Available for hiring enquiries and general assistance.',
      color: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      telHref: 'tel:+919876543210',
    },
    {
      icon: Mail,
      href: 'mailto:hello@recruitdude.com',
      hrefLabel: 'hello@recruitdude.com',
      label: 'Email Us',
      description: 'Send us your hiring requirement or general enquiry.',
      color: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      icon: null,
      href: 'https://linkedin.com/company/recruitdude',
      hrefLabel: 'linkedin.com/company/recruitdude',
      label: 'Connect on LinkedIn',
      description: 'Follow RecruitDude and connect with our team.',
      color: 'bg-sky-50',
      textColor: 'text-sky-600',
      isLinkedIn: true,
    },
    {
      icon: MapPin,
      href: null,
      hrefLabel: 'Noida, Uttar Pradesh, India',
      label: 'Our Location',
      description: 'Serving businesses and professionals across India.',
      color: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <section id="contact" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-50 border border-navy-100 mb-6 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <Mail className="w-4 h-4 text-navy-600" />
            <span className="text-navy-600 text-sm font-medium">Get in Touch</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            Let's{' '}
            <span className="text-accent-500">Talk.</span>
          </h2>
          <p className={`text-lg text-navy-600 leading-relaxed max-w-2xl ${
            isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
          }`}>
            Have a hiring requirement or looking for your next opportunity? Tell us what you're looking for and we'll get in touch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact Channels */}
          <div className={`space-y-4 ${isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'}`}>
            {contactChannels.map((channel) => (
              <div
                key={channel.label}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-navy-50 border border-navy-100 hover:border-navy-200 hover:shadow-lg hover:shadow-navy-900/5 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${channel.color} group-hover:scale-110 transition-transform duration-300`}>
                  {channel.isLinkedIn ? (
                    <LinkedInIcon className={`w-6 h-6 ${channel.textColor}`} />
                  ) : channel.icon ? (
                    <channel.icon className={`w-6 h-6 ${channel.textColor}`} />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-navy-900 mb-0.5">
                    {channel.label}
                  </h3>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.isLinkedIn ? '_blank' : undefined}
                      rel={channel.isLinkedIn ? 'noopener noreferrer' : undefined}
                      className="text-accent-600 hover:text-accent-500 text-sm font-medium transition-colors break-all"
                    >
                      {channel.hrefLabel}
                    </a>
                  ) : (
                    <span className="text-navy-700 text-sm font-medium">
                      {channel.hrefLabel}
                    </span>
                  )}
                  <p className="text-navy-400 text-sm mt-1">
                    {channel.description}
                  </p>
                </div>
              </div>
            ))}

            {/* WhatsApp direct button */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-all duration-200 shadow-lg shadow-emerald-600/25"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+919876543210"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-all duration-200 shadow-lg shadow-navy-900/25"
              >
                <Phone className="w-5 h-5" />
                Call Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <div className={`${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <form
              onSubmit={handleSubmit}
              className="bg-navy-50 rounded-3xl p-8 sm:p-10 border border-navy-100"
            >
              <h3 className="font-heading font-bold text-xl text-navy-900 mb-6">
                Send us a message
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-2">Company Name</label>
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all"
                    placeholder="Company name (optional)"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-2">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-2">
                    I'm Looking To...
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'hire', label: 'Hire Talent' },
                      { value: 'opportunity', label: 'Explore Opportunities' },
                      { value: 'general', label: 'General Enquiry' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setFormState({ ...formState, type: option.value })}
                        className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                          formState.type === option.value
                            ? 'bg-navy-900 text-white shadow-lg shadow-navy-900/25'
                            : 'bg-white border border-navy-200 text-navy-600 hover:border-navy-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-2">Message</label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-navy-200 text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-all resize-none"
                    placeholder="Tell us what you're looking for..."
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-500 text-navy-950 font-semibold hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent-500/25"
                >
                  Send Enquiry
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
export function Footer({ onPrivacy, onTerms }: { onPrivacy: () => void; onTerms: () => void }) {
  return (
    <footer className="bg-navy-950 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-accent-400" />
              </div>
              <span className="text-xl font-heading font-bold text-white tracking-tight">
                Recruit<span className="text-accent-400">Dude</span>
              </span>
            </a>
            <p className="text-navy-400 text-sm leading-relaxed">
              Connecting Talent with Opportunity.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-navy-400 hover:text-accent-400 text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Talent */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Talent</h4>
            <ul className="space-y-3">
              {[
                { label: 'Opportunities', href: '#opportunities' },
                { label: 'Submit Resume', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-navy-400 hover:text-accent-400 text-sm transition-colors inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hiring */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Hiring</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#contact"
                  className="text-navy-400 hover:text-accent-400 text-sm transition-colors inline-flex items-center gap-1 group"
                >
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Hire Talent
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-navy-500 text-sm">
            © 2026 RecruitDude. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={onPrivacy}
              className="text-navy-500 hover:text-accent-400 text-sm transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onTerms}
              className="text-navy-500 hover:text-accent-400 text-sm transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
