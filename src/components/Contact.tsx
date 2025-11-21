
import React, { useState, useEffect } from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SOCIALS, PROFILE } from '../data/constants';
import { RecruiterFilterModal } from './ui/RecruiterFilterModal';
import { ScrollReveal } from './ui/ScrollReveal';

export const Contact = () => {
  const { t } = useLanguage();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [targetUrl, setTargetUrl] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const checkVerification = () => {
      const verified = localStorage.getItem('job_opportunity_verified') === 'true';
      setIsVerified(verified);
    };

    checkVerification();
    window.addEventListener('job-verified', checkVerification);
    return () => window.removeEventListener('job-verified', checkVerification);
  }, []);

  const handleContactClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();

    // If verified or already contacted, allow direct access.
    // For simplicity in this demo, we just check the verified flag.
    if (isVerified) {
      window.open(url, '_blank');
      return;
    }

    setTargetUrl(url);
    setIsFilterOpen(true);
  };

  const handleSuccess = () => {
    if (targetUrl) {
      window.open(targetUrl, '_blank');
    }
  };

  return (
    <footer id="contact" className="bg-slate-950 min-h-[80vh] flex flex-col justify-center py-16 border-t border-slate-800 text-center relative">
      <RecruiterFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onSuccess={handleSuccess}
      />

      <div className="container mx-auto px-6">
        <ScrollReveal variant="fade-up" width="100%">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            {isVerified ? t.contact.title : t.nav.contact}
          </h2>
        </ScrollReveal>

        {isVerified && (
          <ScrollReveal variant="fade-up" delay={0.1} width="100%">
            <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg">
              {t.contact.text}
            </p>
          </ScrollReveal>
        )}

        <div className="flex justify-center gap-8 mb-16">
          {SOCIALS.map((social, index) => (
            <ScrollReveal key={social.name} variant="fade-up" delay={0.2 + (index * 0.1)}>
              <a
                href={social.url}
                onClick={(e) => handleContactClick(e, social.url)}
                className="p-5 bg-slate-900 rounded-full text-slate-300 hover:text-white hover:bg-primary-600 transition-all group-hover:scale-110 border border-slate-800 shadow-lg hover:shadow-primary-500/20 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900 block"
                aria-label={`Connect via ${social.name}`}
                role="button"
              >
                {social.icon === 'mail' ? (
                  <Mail size={32} className="transition-transform group-hover:scale-110" aria-hidden="true" />
                ) : (
                  <Linkedin size={32} className="group-hover:animate-pulse" aria-hidden="true" />
                )}
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fade-up" delay={0.4} width="100%">
          <div className="text-slate-600 text-sm">
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. {t.contact.rights}</p>
            <p className="mt-2 text-xs opacity-50">{t.contact.built}</p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
