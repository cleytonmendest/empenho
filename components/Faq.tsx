'use client';

import { useState } from 'react';
import { FAQ } from '@/lib/faq';
import { trackFaq } from '@/lib/analytics';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`qa${isOpen ? ' open' : ''}`}>
            <div
              className="qa-q"
              onClick={() => {
                if (!isOpen) trackFaq(item.q);
                setOpen(isOpen ? null : i);
              }}
            >
              {item.q}
              <i className="ph ph-plus" />
            </div>
            <div className="qa-a" style={{ maxHeight: isOpen ? '400px' : 0 }}>
              <div>{item.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
