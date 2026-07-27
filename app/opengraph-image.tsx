import { ImageResponse } from 'next/og';

// Edge runtime avoids a Node/Windows font-loading bug in @vercel/og.
export const runtime = 'edge';

// Generated Open Graph / Twitter card image (1200×630), branded in terracotta.
export const alt = 'Empenho — Materiais de Construção em Vargem Pequena, RJ';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(150deg, #AD4527 0%, #6B2716 60%, #43180E 100%)',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Brand row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 22,
              background: 'rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="56" height="56" viewBox="0 0 28 28">
              <g fill="#fff">
                <rect x="2" y="3" width="11" height="6" rx="1.1" />
                <rect x="15" y="3" width="11" height="6" rx="1.1" />
                <rect x="2" y="11" width="6" height="6" rx="1.1" />
                <rect x="9.5" y="11" width="11" height="6" rx="1.1" />
                <rect x="22.5" y="11" width="3.5" height="6" rx="1.1" />
                <rect x="2" y="19" width="11" height="6" rx="1.1" />
                <rect x="15" y="19" width="11" height="6" rx="1.1" />
              </g>
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 46, fontWeight: 800, letterSpacing: 2 }}>EMPENHO</span>
            <span style={{ fontSize: 20, letterSpacing: 6, opacity: 0.85 }}>
              MATERIAIS DE CONSTRUÇÃO
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>
            Tudo para a sua obra, com atendimento de bairro.
          </span>
          <span style={{ fontSize: 28, opacity: 0.9 }}>
            Desde 1999 em Vargem Pequena, RJ · Entrega rápida · Orçamento no WhatsApp
          </span>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24 }}>
          <span
            style={{
              background: '#25D366',
              color: '#fff',
              padding: '10px 22px',
              borderRadius: 999,
              fontWeight: 700,
            }}
          >
            WhatsApp (21) 97045-4147
          </span>
          <span style={{ opacity: 0.85 }}>empenhoconstrucao.com.br</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
