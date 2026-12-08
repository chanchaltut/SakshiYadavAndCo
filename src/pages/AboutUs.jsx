import React from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import HighlightsBar from '../components/HighlightsBar';
import AboutSection from '../components/AboutSection';
import TeamSection from '../components/TeamSection';
import WhyUs from '../components/WhyUs';
import ProcessSection from '../components/ProcessSection';
import CTABanner from '../components/CTABanner';

const AboutUs = () => (
  <>
    <Seo path="/about" />
    <PageHeader
      crumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
      eyebrow="About the Firm"
      title="Founder-led advice,"
      accent="held to a higher standard."
      lede="AIO Tax Solutions is an all-in-one tax, GST and business compliance practice in Sector 18, Noida, founded by CA Sakshi Yadav — built for clients who want careful work, direct access and complete confidentiality."
    />
    <HighlightsBar />
    <AboutSection showLink={false} />
    <TeamSection />
    <WhyUs />
    <ProcessSection />
    <CTABanner />
  </>
);

export default AboutUs;
