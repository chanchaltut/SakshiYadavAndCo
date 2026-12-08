import React from 'react';
import LegalPage from '../components/LegalPage';
import { BRAND } from '../utils/constants';

const sections = [
  { title: 'Disclaimer', body: [
    'By using this website you acknowledge that:',
    [
      `you are visiting it to obtain information about ${BRAND.name} for your own use;`,
      'any information obtained or material downloaded from this website is entirely at your volition;',
      'transmission, receipt or use of this website does not create a professional or client relationship.',
    ],
  ] },
  { title: 'Audit reports and certificates', body: [
    `${BRAND.name} is a tax and business compliance practice. Work that the law reserves for a practising Chartered Accountant — such as tax audit reports, statutory audit reports and certificates with a UDIN — is conducted and signed by an associated practising Chartered Accountant.`,
  ] },
  { title: 'Information only — not professional advice', body: [
    'Content on this website, including articles and FAQs, is general information based on the law as understood at the time of writing. Tax and corporate laws change frequently and their application depends on specific facts. Do not act on any content without obtaining professional advice for your situation.',
  ] },
  { title: 'Engagements', body: [
    'A professional engagement begins only when we confirm it in writing, setting out the scope of work and fees. Enquiries sent through this website, email or WhatsApp do not by themselves create an engagement or any obligation on either side.',
  ] },
  { title: 'Use of the website', body: [
    'You agree not to misuse the website, attempt to gain unauthorised access, or submit unlawful, false or harmful material through it.',
  ] },
  { title: 'Intellectual property', body: [
    `The text, design, logo and other material on this website belong to ${BRAND.name} unless stated otherwise, and may not be reproduced for commercial use without written permission. Short quotations with attribution and a link are welcome.`,
  ] },
  { title: 'External links', body: [
    'Links to government portals and other websites are provided for convenience. We are not responsible for the content or availability of external sites.',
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
