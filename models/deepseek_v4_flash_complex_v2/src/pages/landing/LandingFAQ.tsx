/* file: src/pages/landing/LandingFAQ.tsx */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '../../components/ui/Card.tsx';
import { faqs } from './LandingData.ts';

export function LandingFAQ() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-[24px] font-semibold text-[var(--text-primary)] text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-1">
          {faqs.map((faq) => (
            <Card key={faq.q} padding={false}>
              <button
                onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                className="flex items-center justify-between w-full px-4 py-3 text-left"
              >
                <span className="text-[13px] font-medium text-[var(--text-primary)]">{faq.q}</span>
                <ChevronDown size={14} className={`text-[var(--text-tertiary)] transition-transform ${openFaq === faq.q ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === faq.q && (
                <div className="px-4 pb-3 text-[13px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                  {faq.a}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}