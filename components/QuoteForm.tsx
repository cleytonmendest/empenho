'use client';

import { useState } from 'react';
import { waLink } from '@/lib/site';
import { trackLead } from '@/lib/analytics';

const SUBJECTS = [
  'Orçamento de material',
  'Material básico',
  'Hidráulica',
  'Elétrica',
  'Pisos & revestimentos',
  'Tintas',
  'Ferramentas & ferragens',
  'Entrega',
  'Outro assunto',
];

export default function QuoteForm() {
  const [nome, setNome] = useState('');
  const [tel, setTel] = useState('');
  const [assunto, setAssunto] = useState(SUBJECTS[0]);
  const [msg, setMsg] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let txt = 'Olá, Empenho! Gostaria de um orçamento.\n\n';
    txt += `*Nome:* ${nome.trim()}\n*Telefone:* ${tel.trim()}\n*Assunto:* ${assunto}`;
    if (msg.trim()) txt += `\n*Detalhes:* ${msg.trim()}`;
    trackLead('contato_form', assunto);
    window.open(waLink(txt), '_blank');
  }

  return (
    <form className="form-card reveal" onSubmit={handleSubmit}>
      <h2>Peça seu orçamento</h2>
      <p>Preencha os campos e a gente continua o atendimento pelo WhatsApp.</p>
      <div className="field">
        <label htmlFor="f-nome">Nome</label>
        <input
          type="text"
          id="f-nome"
          placeholder="Como podemos te chamar?"
          required
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-tel">Telefone / WhatsApp</label>
          <input
            type="tel"
            id="f-tel"
            placeholder="(21) 90000-0000"
            required
            value={tel}
            onChange={(e) => setTel(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="f-assunto">Assunto</label>
          <select id="f-assunto" value={assunto} onChange={(e) => setAssunto(e.target.value)}>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-msg">Sua lista ou mensagem</label>
        <textarea
          id="f-msg"
          rows={4}
          placeholder="Ex.: 20 sacos de cimento, 1 caixa d'água 1000L, 100m de fio 2,5mm..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-wa">
        <i className="ph-fill ph-whatsapp-logo" />Enviar e abrir o WhatsApp
      </button>
      <div className="form-note">
        <i className="ph-fill ph-lock-simple" />Seus dados são usados apenas para o atendimento.
      </div>
    </form>
  );
}
