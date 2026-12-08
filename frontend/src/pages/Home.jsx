import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Episodes from '../components/Episodes';
import Guests from '../components/Guests';
import Collaborations from '../components/Collaborations';
import Sponsorship from '../components/Sponsorship';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import InquiryForm from '../components/InquiryForm';
import CTA from '../components/CTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const [selectedPackage, setSelectedPackage] = useState('Creator Referral Special Offer (₹30,000)');

  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Sticky Off Record Navigation */}
      <Navbar />

      <main className="w-full overflow-x-hidden">
        {/* Editorial Hero Section */}
        <Hero />

        {/* About Section: Not every story makes the headlines */}
        <About />

        {/* Featured Episode Archive with Direct YouTube Links */}
        <Episodes />

        {/* Guest Lineup Showcase */}
        <Guests />

        {/* Brand Partners Marquee Grid */}
        <Collaborations />

        {/* Sponsorship Packages & Pricing */}
        <Sponsorship onSelectPackage={handleSelectPackage} />

        {/* What Our Listeners & Partners Are Saying */}
        <Testimonials />

        {/* Got Questions? We Have Answers FAQ Accordion */}
        <FAQ />

        {/* Sponsorship Booking Form (MongoDB Connected) */}
        <InquiryForm preselectedPackage={selectedPackage} />

        {/* High-Conversion Bottom CTA Banner */}
        <CTA />

        {/* Direct Contact Channels */}
        <Contact />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
};

export default Home;
