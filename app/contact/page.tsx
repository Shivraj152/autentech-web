import React from 'react';
import type { Metadata } from 'next';
import LetsConnectCard from '@/components/sections/LetsConnectCard';

export const metadata: Metadata = {
  title: "Let's Connect | Contact AutenTech",
  description:
    'Contact AutenTech directly via WhatsApp (+91 7319959112) or Gmail (shivrajsingh1031111@gmail.com) for AI solutions, software development, digital marketing, and creative media.',
};

export default function ContactPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-28">
      <LetsConnectCard locationTag="contact-page" />
    </div>
  );
}
