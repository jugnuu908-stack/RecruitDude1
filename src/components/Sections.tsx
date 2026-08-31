import {
  Users,
  ArrowRight,
  Search,
  Briefcase,
  Clock,
  Layers,
  Target,
  Handshake,
  Ear,
  Sparkles,
  FileCheck,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

/* ─── Introduction ─── */
export function Introduction() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-50 border border-navy-100 mb-6 ${
          isInView ? 'animate-fade-up' : 'opacity-0'
        }`}>
          <Handshake className="w-4 h-4 text-navy-600" />
          <span className="text-navy-600 text-sm font-medium">RecruitDude</span>
        </div>
        <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
          isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
        }`}>
          Better Hiring Starts with the{' '}
          <span className="text-accent-500">Right Match.</span>
        </h2>
        <p className={`text-lg text-navy-600 leading-relaxed max-w-2xl mx-auto ${
          isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
        }`}>
          Finding the right candidate takes more than a CV. Finding the right role takes more than a job description. We bring employers and professionals together based on skills, experience and what each opportunity requires.
        </p>
      </div>
    </section>
  );
}

/* ─── Services ─── */
export function Services() {
  const { ref, isInView } = useInView();

  const services = [
    {
      icon: Briefcase,
      title: 'Permanent Hiring',
      description: 'Find qualified candidates for long-term roles and build a dependable team.',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Clock,
      title: 'Flexible Staffing',
      description: 'Meet short-term, contract or temporary workforce requirements when you need them.',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Layers,
      title: 'Team Hiring',
      description: 'Fill multiple positions efficiently when your business is growing or expanding.',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: Target,
      title: 'Specialist Talent',
      description: 'Find candidates with the specific skills and experience your role requires.',
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <section id="services" ref={ref} className="py-24 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900 border border-navy-700 mb-6 ${
              isInView ? 'animate-fade-up' : 'opacity-0'
            }`}>
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span className="text-accent-400 text-sm font-medium">How We Can Help</span>
            </div>
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
              isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
            }`}>
              Hiring Support for Every{' '}
              <span className="text-accent-500">Stage of Growth.</span>
            </h2>
            <p className={`text-lg text-navy-600 leading-relaxed mb-8 ${
              isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
            }`}>
              Whether you're filling a single position, building a team or looking for specialised expertise, RecruitDude helps you find qualified candidates for the roles you need to fill.
            </p>
            <a
              href="#contact"
              className={`group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-all duration-200 shadow-lg shadow-navy-900/25 ${
                isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'
              }`}
            >
              <Users className="w-5 h-5" />
              Tell Us What You Need
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right - Services Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`group p-6 rounded-2xl bg-white border border-navy-100 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300 ${
                  isInView ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-navy-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Need to Hire ─── */
export function NeedToHire() {
  const { ref, isInView } = useInView();

  return (
    <section id="hire" ref={ref} className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 mb-6 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <Users className="w-4 h-4 text-accent-600" />
            <span className="text-accent-600 text-sm font-medium">Need to Hire?</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            Tell Us What You're{' '}
            <span className="text-accent-500">Looking For.</span>
          </h2>
          <p className={`text-lg text-navy-600 leading-relaxed mb-6 ${
            isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
          }`}>
            Share your role, requirements and the kind of experience you're looking for. We'll help identify suitable candidates and connect you with profiles worth considering.
          </p>
          <div className={`flex flex-col sm:flex-row items-start gap-4 ${isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'}`}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent-500 text-navy-950 font-semibold hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent-500/25"
            >
              <Users className="w-5 h-5" />
              Hire Talent
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="text-navy-400 text-sm py-3.5">
              One vacancy or multiple roles — let's talk.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── How We Work ─── */
export function HowWeWork() {
  const { ref, isInView } = useInView();

  const steps = [
    {
      number: '01',
      title: 'Understand',
      description:
        'We learn about the role, requirements and expectations.',
      icon: Ear,
    },
    {
      number: '02',
      title: 'Search',
      description:
        'We identify candidates whose skills and experience align with the position.',
      icon: Search,
    },
    {
      number: '03',
      title: 'Shortlist',
      description:
        'We present relevant profiles for your consideration.',
      icon: FileCheck,
    },
    {
      number: '04',
      title: 'Connect & Hire',
      description:
        'You meet the shortlisted candidates and decide who is right for your team.',
      icon: Handshake,
    },
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-500/3 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <Sparkles className="w-4 h-4 text-accent-400" />
            <span className="text-accent-400 text-sm font-medium">How It Works</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            A Clearer Way to{' '}
            <span className="gradient-text">Hire.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent-500/30 transition-all duration-300 ${
                isInView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="text-5xl font-heading font-black text-white/5 absolute top-4 right-6 group-hover:text-accent-500/10 transition-colors">
                {step.number}
              </div>
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center mb-6 group-hover:bg-accent-500/20 transition-colors">
                  <step.icon className="w-7 h-7 text-accent-400" />
                </div>
                <div className="text-accent-400 text-sm font-bold font-heading mb-2">
                  {step.number} —
                </div>
                <h3 className="font-heading font-bold text-white text-lg mb-3">
                  {step.title}
                </h3>
                <p className="text-navy-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why RecruitDude ─── */
export function WhyRecruitDude() {
  const { ref, isInView } = useInView();

  const reasons = [
    {
      icon: Ear,
      title: 'Understand the Requirement',
      description:
        'We take the time to understand the role before starting the search.',
      color: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      icon: Target,
      title: 'Relevant Talent',
      description:
        'We focus on candidates whose background aligns with the position.',
      color: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      icon: Handshake,
      title: 'Clear Communication',
      description:
        'Straightforward communication from the first conversation to the final decision.',
      color: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <section id="why-us" ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-50 border border-navy-100 mb-6 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <Sparkles className="w-4 h-4 text-navy-600" />
            <span className="text-navy-600 text-sm font-medium">Why RecruitDude</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-4 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            Focused on{' '}
            <span className="text-accent-500">What Matters.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`group p-8 rounded-3xl bg-navy-50 border border-navy-100 hover:border-navy-200 hover:shadow-2xl hover:shadow-navy-900/5 transition-all duration-500 ${
                isInView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${reason.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon className={`w-7 h-7 ${reason.textColor}`} />
              </div>
              <h3 className="font-heading font-bold text-xl text-navy-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-navy-500 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
