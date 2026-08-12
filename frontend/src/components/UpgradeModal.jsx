import React from 'react';
import { X, Send, Copy, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function UpgradeModal({ user, onClose }) {
  const iban = "TR12 0006 2000 0000 1234 5678 90";
  const receiverName = "DilekçeAI Yazılım & Danışmanlık";
  const whatsappNumber = "905551234567";

  const handleCopyIban = () => {
    navigator.clipboard.writeText(iban);
    alert('IBAN adresi panoya kopyalandı!');
  };

  const whatsappMessage = encodeURIComponent(
    `Merhaba, DilekçeAI hesabıma (${user?.email || 'eposta'}) 149 TL tutarındaki 30 Gün Sınırsız Abonelik paketinin tanımlanmasını istiyorum. Dekontum ektedir.`
  );

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '560px', padding: '36px', background: '#0f172a', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
          <X size={24} />
        </button>

        <span className="badge badge-gold" style={{ marginBottom: '12px', display: 'inline-block' }}>Havale / EFT İle Anında İndirimli Satın Al</span>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Sınırsız Abonelik Paketini Seçtiniz</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
          Komisyonsuz havale ile <strong>149 TL</strong> ödeyin. Dekontunuzu WhatsApp'tan ilettiğiniz an hesabınız 30 gün sınırsız yapılır!
        </p>

        {/* IBAN Box */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>ALICI ADI</div>
          <strong style={{ display: 'block', marginBottom: '16px', fontSize: '1.05rem' }}>{receiverName}</strong>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>IBAN (TR)</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: '8px' }}>
            <span style={{ fontFamily: 'monospace', fontSize: '1.1rem', color: 'var(--accent-gold)', fontWeight: '700' }}>{iban}</span>
            <button onClick={handleCopyIban} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
              <Copy size={16} /> Kopyala
            </button>
          </div>
        </div>

        {/* WhatsApp Direct Button */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem', background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
        >
          <Send size={20} /> WhatsApp'tan Dekont Gönder & Anında Açtır
        </a>
      </div>
    </div>
  );
}
