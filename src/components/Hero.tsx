import { ArrowRight, Users, Compass } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Hero() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-navy-950"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-accent-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 mb-8 ${
            isInView ? 'animate-fade-up' : 'opacity-0'
          }`}>
            <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
            <span className="text-accent-400 text-sm font-medium">Talent & Hiring Solutions</span>
          </div>

          {/* Heading */}
          <h1 className={`font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 ${
            isInView ? 'animate-fade-up animation-delay-100' : 'opacity-0'
          }`}>
            The Right Talent.{' '}
            <span className="relative">
              <span className="gradient-text">The Right Opportunity.</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8C50 2 100 2 150 6C200 10 250 4 298 8" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className={`text-lg sm:text-xl text-navy-300 max-w-2xl mx-auto mb-10 leading-relaxed ${
            isInView ? 'animate-fade-up animation-delay-200' : 'opacity-0'
          }`}>
            RecruitDude connects companies with skilled candidates and helps professionals discover roles that match their experience, expertise and career goals.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${
            isInView ? 'animate-fade-up animation-delay-300' : 'opacity-0'
          }`}>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-accent-500 text-navy-950 font-bold text-lg hover:bg-accent-400 transition-all duration-300 shadow-xl shadow-accent-500/25 hover:shadow-accent-500/40 hover:-translate-y-0.5"
            >
              <Users className="w-5 h-5" />
              Hire Talent
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#opportunities"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 text-white font-bold text-lg hover:bg-white/15 transition-all duration-300 border border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
            >
              <Compass className="w-5 h-5" />
              Explore Opportunities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Supporting line */}
          <p className={`mt-10 text-navy-400 text-sm ${
            isInView ? 'animate-fade-up animation-delay-400' : 'opacity-0'
          }`}>
            Better connections. Better hiring.
          </p>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60L48 53.3C96 46.7 192 33.3 288 28.3C384 23.3 480 26.7 576 31.7C672 36.7 768 43.3 864 43.3C960 43.3 1056 36.7 1152 33.3C1248 30 1344 30 1392 30L1440 30V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
