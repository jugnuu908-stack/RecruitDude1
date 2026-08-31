import { ArrowLeft, Briefcase, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    content: `RecruitDude ("we", "our", "us") operates the website recruitdude.com and provides recruitment and talent solutions services. This Privacy Policy explains how we collect, use, store and protect your personal information when you interact with our website or use our services.

By accessing our website or submitting your information to us, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use our website or submit your personal information to us.`,
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    content: `We may collect and process the following categories of personal information:

Information you provide to us:
• Your name, email address and phone number when you contact us or submit an enquiry
• Your company name and job title when you submit a hiring requirement
• Your resume, CV, employment history, qualifications and career preferences when you register as a candidate
• Any additional information you choose to provide in messages or correspondence with us

Information we collect automatically:
• Your IP address, browser type and device information when you visit our website
• Pages visited, time spent on pages and navigation patterns across our website
• Referral source and search terms used to find our website

We do not collect special category personal data (such as information about your health, ethnicity, religion or political opinions) unless you voluntarily include such information in documents you share with us.`,
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    content: `We use the personal information we collect for the following purposes:

For employers and hiring companies:
• To understand your hiring requirements and find suitable candidates
• To communicate with you about candidates, roles and the hiring process
• To provide you with updates on the status of your hiring requirements

For candidates and professionals:
• To assess your suitability for opportunities and roles
• To match your profile with relevant positions
• To contact you about opportunities that align with your skills and experience
• To share your profile with prospective employers (with your consent)

For all users:
• To respond to your enquiries and communicate with you about our services
• To improve our website, services and user experience
• To maintain the security and performance of our website
• To comply with legal and regulatory obligations`,
  },
  {
    id: 'legal-basis',
    title: '4. Legal Basis for Processing',
    content: `We process your personal information on the following legal bases:

• Consent: Where you have given us consent to process your information, such as when you submit your resume or contact us
• Contract: Where processing is necessary to perform a contract with you or to take steps before entering into a contract, such as when you engage our hiring services
• Legitimate Interest: Where processing is necessary for our legitimate business interests, such as improving our services, communicating with you and maintaining security
• Legal Obligation: Where processing is necessary to comply with a legal obligation

You may withdraw your consent at any time by contacting us. Withdrawal of consent does not affect the lawfulness of processing carried out before withdrawal.`,
  },
  {
    id: 'sharing-information',
    title: '5. Sharing Your Information',
    content: `We may share your personal information in the following circumstances:

• With prospective employers: If you are a candidate, we may share relevant details from your profile with employers for roles that match your experience, subject to your consent
• With service providers: We may share information with trusted third-party service providers who assist us in operating our website, communicating with you or delivering our services, subject to confidentiality obligations
• For legal requirements: We may disclose information if required by law, regulation, legal process or governmental authority

We do not sell, rent or trade your personal information to third parties for their marketing purposes.`,
  },
  {
    id: 'data-storage',
    title: '6. Data Storage and Security',
    content: `We take appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure or destruction.

Your information is stored on secure servers and access is limited to authorised personnel who need it to perform their duties. We use encryption and security protocols to protect data during transmission.

We retain your personal information for as long as necessary to fulfil the purposes for which it was collected, including to satisfy legal, accounting or reporting requirements. When your information is no longer needed, we will securely delete or anonymise it.

While we strive to protect your information, no method of transmission or storage is completely secure. We cannot guarantee absolute security.`,
  },
  {
    id: 'cookies',
    title: '7. Cookies and Tracking',
    content: `Our website may use cookies and similar technologies to enhance your browsing experience and collect information about how you use our website.

Types of cookies we may use:
• Essential cookies: Required for the basic functionality of our website
• Analytics cookies: Help us understand how visitors interact with our website so we can improve our services
• Preference cookies: Store your preferences and settings for a better experience

You can manage your cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of our website.`,
  },
  {
    id: 'your-rights',
    title: '8. Your Rights',
    content: `Depending on your location and applicable data protection laws, you may have the following rights regarding your personal information:

• Access: Request a copy of the personal information we hold about you
• Correction: Request that we correct inaccurate or incomplete information
• Deletion: Request that we delete your personal information, subject to legal obligations
• Restriction: Request that we restrict the processing of your information in certain circumstances
• Portability: Request a copy of your information in a structured, commonly used format
• Objection: Object to our processing of your information based on legitimate interests
• Withdrawal of Consent: Withdraw consent where processing is based on consent

To exercise any of these rights, please contact us using the details provided below. We will respond to your request within a reasonable timeframe and in accordance with applicable law.

We may need to verify your identity before processing your request.`,
  },
  {
    id: 'children',
    title: "9. Children's Privacy",
    content: `Our services are not directed at individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child under 18, we will take steps to delete it promptly.`,
  },
  {
    id: 'changes',
    title: '10. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements or other factors. When we make changes, we will update the "Last Updated" date at the top of this page.

We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information. Continued use of our website after changes are posted constitutes your acceptance of the updated policy.`,
  },
  {
    id: 'contact',
    title: '11. Contact Us',
    content: `If you have questions, concerns or requests regarding this Privacy Policy or our handling of your personal information, please contact us:

RecruitDude
Email: hello@recruitdude.com
Website: recruitdude.com

We will endeavour to respond to all reasonable requests within 30 days.`,
  },
];

export default function PrivacyPolicy({ onBack }: { onBack: () => void }) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <div className="bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-navy-300 hover:text-accent-400 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to RecruitDude
          </button>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-accent-400" />
            </div>
            <span className="text-xl font-heading font-bold text-white tracking-tight">
              Recruit<span className="text-accent-400">Dude</span>
            </span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Privacy Policy
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-navy-100 overflow-hidden">
          {sections.map((section, index) => (
            <div key={section.id} className={index !== 0 ? 'border-t border-navy-100' : ''}>
              <button
                onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                className="w-full flex items-center justify-between px-6 sm:px-8 py-5 text-left hover:bg-navy-50/50 transition-colors"
              >
                <h2 className="font-heading font-bold text-navy-900 text-base sm:text-lg pr-4">
                  {section.title}
                </h2>
                <ChevronDown className={`w-5 h-5 text-navy-400 flex-shrink-0 transition-transform duration-200 ${
                  openSection === section.id ? 'rotate-180' : ''
                }`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${
                openSection === section.id ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 sm:px-8 pb-6 pt-0">
                  <div className="text-navy-600 text-sm leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
