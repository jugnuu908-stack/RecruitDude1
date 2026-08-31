import { ArrowLeft, Briefcase, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const sections = [
  {
    id: 'agreement',
    title: '1. Agreement to Terms',
    content: `By accessing or using the RecruitDude website (recruitdude.com) or engaging our services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our website or services.

These terms apply to both companies and hiring managers using our services to find candidates ("Clients") and professionals who submit their information for consideration for opportunities ("Candidates").`,
  },
  {
    id: 'about-services',
    title: '2. About Our Services',
    content: `RecruitDude provides recruitment and talent solutions services. Our services include but are not limited to:

• Connecting companies with candidates for permanent, contract, temporary and specialist positions
• Reviewing and matching candidate profiles against hiring requirements
• Facilitating introductions between companies and candidates
• Supporting the hiring process from requirement through to placement

RecruitDude acts as an introduction service between companies and candidates. We are not a direct employer and do not employ candidates directly. Employment relationships are formed between the company and the candidate.`,
  },
  {
    id: 'client-obligations',
    title: '3. Client Obligations',
    content: `By submitting a hiring requirement to RecruitDude, you agree to:

• Provide accurate and complete information about the role, including job requirements, compensation range and working conditions
• Treat all candidates introduced by RecruitDude with fairness and respect, in compliance with applicable employment and anti-discrimination laws
• Not solicitate or hire candidates introduced through RecruitDude outside of our agreement for a reasonable period following introduction
• Inform RecruitDude when a candidate introduced by us has been hired or engaged, whether directly or indirectly
• Pay any applicable fees agreed upon for our services in a timely manner
• Maintain the confidentiality of candidate information shared with you

Companies are responsible for their own hiring decisions, employment terms and compliance with labour laws and regulations.`,
  },
  {
    id: 'candidate-obligations',
    title: '4. Candidate Obligations',
    content: `By submitting your resume or personal information to RecruitDude, you agree to:

• Provide accurate and truthful information about your qualifications, experience and employment history
• Inform us of any material changes to your availability, employment status or career preferences
• Not misrepresent your skills, qualifications or experience
• Treat all companies and their representatives with professionalism during any introductions or interviews
• Inform RecruitDude if you accept a position or are no longer seeking opportunities

Candidates retain the right to decline any opportunity introduced by RecruitDude without obligation.`,
  },
  {
    id: 'fees',
    title: '5. Fees and Payment',
    content: `Our fees and payment terms will be agreed upon with each client before services are provided. Unless otherwise stated in a separate agreement:

• Fees are typically calculated as a percentage of the candidate's first-year annual salary or based on an agreed fixed fee
• Fees become payable upon the successful placement or engagement of a candidate introduced by RecruitDude
• Invoices are due within the timeframe specified on the invoice, typically 30 days from the date of issue
• Late payments may be subject to interest charges

Specific fee arrangements will be confirmed in writing before we commence work on a hiring requirement. If you have questions about fees, please contact us before engaging our services.`,
  },
  {
    id: 'intellectual-property',
    title: '6. Intellectual Property',
    content: `All content on the RecruitDude website, including text, graphics, logos, design elements and software, is the property of RecruitDude or its licensors and is protected by intellectual property laws.

You may not:
• Copy, reproduce, distribute or modify any content from our website without our written permission
• Use our name, logo or branding without authorisation
• Scrape, extract or collect data from our website through automated means

Candidate resumes and profiles remain the property of the candidate. Client hiring requirements and company information remain the property of the client.`,
  },
  {
    id: 'confidentiality',
    title: '7. Confidentiality',
    content: `Both parties agree to treat as confidential all information shared in the course of the engagement:

• RecruitDude will treat client hiring requirements, company details and internal information as confidential
• Clients will treat candidate profiles, personal information and employment history as confidential
• Candidates will treat company details and role specifications shared during the process as confidential

Confidentiality obligations survive the termination of the engagement and apply to both parties equally. Information that is already public, independently developed or required to be disclosed by law is not subject to these obligations.`,
  },
  {
    id: 'limitation',
    title: '8. Limitation of Liability',
    content: `RecruitDude endeavours to provide accurate and relevant candidate introductions. However:

• We do not guarantee that any candidate introduced will be hired or that any position will be filled
• We do not warrant the accuracy, completeness or suitability of information provided by candidates or clients
• We are not responsible for the actions, qualifications or conduct of candidates or clients beyond the scope of our introduction services
• We are not liable for any loss, damage or cost arising from hiring decisions made by clients or employment relationships between clients and candidates
• Our total liability for any claim arising from our services is limited to the fees paid to RecruitDude for the specific engagement in question

Clients are responsible for conducting their own due diligence, including reference checks and employment verification, before making a hiring decision.`,
  },
  {
    id: 'indemnity',
    title: '9. Indemnity',
    content: `Each party agrees to indemnify the other against losses, damages or costs arising from:

• Breach of these Terms and Conditions
• Breach of confidentiality obligations
• Misrepresentation of information
• Failure to comply with applicable laws and regulations

This indemnity obligation survives the termination or expiration of the engagement.`,
  },
  {
    id: 'termination',
    title: '10. Termination',
    content: `Either party may terminate the engagement with reasonable notice by informing the other party in writing.

Upon termination:
• All outstanding fees for services already rendered remain payable
• Confidentiality obligations continue to apply
• Any candidates already introduced prior to termination remain subject to the terms of this agreement for a reasonable period

RecruitDude reserves the right to decline or discontinue services if a client or candidate engages in conduct that is misleading, unlawful or in breach of these terms.`,
  },
  {
    id: 'website-use',
    title: '11. Website Use',
    content: `When using our website, you agree not to:

• Use the website for any unlawful purpose or in violation of any applicable laws
• Submit false, misleading or fraudulent information
• Interfere with the proper functioning or security of the website
• Attempt to gain unauthorised access to any part of the website or its systems
• Introduce viruses, malware or any other harmful code
• Use the website to send unsolicited communications

RecruitDude reserves the right to restrict or terminate access to our website for any user who violates these terms.`,
  },
  {
    id: 'data-protection',
    title: '12. Data Protection',
    content: `Our collection, use and handling of personal information is governed by our Privacy Policy, which forms part of these Terms and Conditions. By using our services, you also agree to the terms of our Privacy Policy.

We are committed to processing personal information in accordance with applicable data protection laws. Both clients and candidates are responsible for ensuring that any information they provide to us has been obtained and shared in compliance with applicable privacy and data protection regulations.`,
  },
  {
    id: 'dispute',
    title: '13. Dispute Resolution',
    content: `In the event of a dispute arising from these Terms and Conditions or our services, the parties agree to attempt to resolve the matter through good-faith negotiation before pursuing any legal action.

If negotiation does not result in a resolution, the dispute shall be resolved in accordance with the governing law specified below.`,
  },
  {
    id: 'governing-law',
    title: '14. Governing Law',
    content: `These Terms and Conditions are governed by and construed in accordance with the laws of the jurisdiction in which RecruitDude operates. Any legal proceedings arising from these terms shall be brought in the courts of that jurisdiction.`,
  },
  {
    id: 'changes',
    title: '15. Changes to These Terms',
    content: `RecruitDude may update these Terms and Conditions from time to time. Changes will be posted on our website with an updated "Last Updated" date.

Continued use of our website or services after changes are posted constitutes acceptance of the revised terms. We encourage you to review these terms periodically.`,
  },
  {
    id: 'contact',
    title: '16. Contact',
    content: `If you have questions about these Terms and Conditions, please contact us:

RecruitDude
Email: hello@recruitdude.com
Website: recruitdude.com`,
  },
];

export default function TermsConditions({ onBack }: { onBack: () => void }) {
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
            Terms & Conditions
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
