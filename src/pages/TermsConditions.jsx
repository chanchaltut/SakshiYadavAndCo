import React from 'react';
import LegalPage from '../components/LegalPage';
import { BRAND } from '../utils/constants';

const sections = [
  { title: 'Professional disclaimer', body: [
    'As per the guidelines of the Institute of Chartered Accountants of India, Chartered Accountants are not permitted to solicit work or advertise. By using this website you acknowledge that:',
    [
      `there has been no advertisement, personal communication, solicitation, invitation or inducement of any sort from ${BRAND.name} or any of its members to solicit work through this website;`,
      `you wish to obtain information about ${BRAND.name} for your own information and use;`,
      'information is provided only on your specific request, and any information obtained or material downloaded from this website is entirely at your volition;',
      'transmission, receipt or use of this website does not create a professional or client relationship.',
    ],
  ] },
  { title: 'Information only — not professional advice', body: [
    'Content on this website, including articles and FAQs, is general information based on the law as understood at the time of writing. Tax and corporate laws change frequently and their application depends on specific facts. Do not act on any content without obtaining professional advice for your situation.',
  ] },
  { title: 'Engagements', body: [
    'A professional engagement begins only when the firm confirms it in writing, setting out the scope of work and fees. Enquiries sent through this website, email or WhatsApp do not by themselves create an engagement or any obligation on either side.',
  ] },
  { title: 'Use of the website', body: [
    'You agree not to misuse the website, attempt to gain unauthorised access, or submit unlawful, false or harmful material through it.',
  ] },
  { title: 'Intellectual property', body: [
    `The text, design, logo and other material on this website belong to ${BRAND.name} unless stated otherwise, and may not be reproduced for commercial use without written permission. Short quotations with attribution and a link are welcome.`,
  ] },
  { title: 'External links', body: [
    'Links to government portals and other websites are provided for convenience. The firm is not responsible for the content or availability of external sites.',
  ] },
  { title: 'Limitation of liability', body: [
    `To the extent permitted by law, ${BRAND.name} is not liable for any loss arising from reliance on general information on this website. Liability in respect of professional engagements is governed by the engagement letter.`,
  ] },
  { title: 'Governing law', body: [
    'These terms are governed by the laws of India, and courts at Gautam Buddh Nagar (Noida), Uttar Pradesh shall have exclusive jurisdiction.',
  ] },
];

const TermsConditions = () => (
  <LegalPage
    path="/terms-conditions"
    title="Terms of Use"
    accent="& Disclaimer"
    updated="October 2026"
    intro={`The terms that govern your use of the ${BRAND.name} website.`}
    sections={sections}
  />
);

export default TermsConditions;
