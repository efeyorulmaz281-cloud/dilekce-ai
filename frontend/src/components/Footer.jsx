import React, { useState } from 'react';
import { ShieldCheck, Scale, Lock, FileText } from 'lucide-react';

export default function Footer() {
  const [showKvkk, setShowKvkk] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      {/* KVKK Modal */}
      {showKvkk && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '650px', padding: '32px', background: '#0f172a', maxHeight: '80vh', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--accent-gold)' }}>KVKK ve Veri Güvenliği Aydınlatma Metni</h3>
            <p style={{ lineHeight: 1.6, color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '12px' }}>
              DilekçeAI, avukat ve müvekkil gizliliğini en yüksek standartta korur.
            </p>
            <ul style={{ paddingLeft: '20px', lineHeight: 1.8, color: 'white', fontSize: '0.9rem', marginBottom: '20px' }}>
              <li><strong>Model Eğitimi Yapılmaz:</strong> Sisteme girdiğiniz taraf adları, TCKN, adres ve olay notları yapay zeka modellerini eğitmek için KESİNLİKLE KULLANILMAZ.</li>
              <li><strong>256-Bit Şifreleme:</strong> Tüm veri iletimi SSL/TLS protokolleri ile şifrelenmektedir.</li>
              <li><strong>Kişisel Veri Saklama:</strong> Ürettiğiniz dilekçeler yalnızca sizin kendi hesabınızda (arşivinizde) saklanır. İstenildiği an tek tıkla silinebilir.</li>
            </ul>
            <button className="btn-primary" onClick={() => setShowKvkk(false)} style={{ width: '100%', justifyContent: 'center' }}>Kapat</button>
          </div>
        </div>
      )}

      {/* Sorumluluk Reddi Modal */}
      {showTerms && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '650px', padding: '32px', background: '#0f172a', maxHeight: '80vh', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--accent-gold)' }}>Kullanım Şartları ve Hukuki Sorumluluk Reddi</h3>
            <p style={{ lineHeight: 1.6, color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '12px' }}>
              DilekçeAI bir avukatlık bürosu veya hukuki danışmanlık hizmeti değildir.
            </p>
            <ul style={{ paddingLeft: '20px', lineHeight: 1.8, color: 'white', fontSize: '0.9rem', marginBottom: '20px' }}>
              <li>DilekçeAI, hukuk profesyonellerine (avukat ve stajyerlere) taslak metin hazırlayan bir **yardımcı yapay zeka yazılımıdır**.</li>
              <li>Üretilen dilekçe taslağının mahkemeye sunulmadan önce ilgili avukat tarafından incelenmesi, hukuki kontrollerinin yapılması ve onaylanması kullanıcının sorumluluğundadır.</li>
            </ul>
            <button className="btn-primary" onClick={() => setShowTerms(false)} style={{ width: '100%', justifyContent: 'center' }}>Anladım, Kapat</button>
          </div>
        </div>
      )}

      {/* Footer Element */}
      <footer style={{ borderTop: '1px solid var(--border-color)', background: '#090d16', padding: '40px 20px', marginTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: '800', marginBottom: '6px' }}>
              <Scale size={20} color="var(--accent-gold)" />
              <span>Dilekçe<span style={{ color: 'var(--accent-gold)' }}>AI</span></span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              © 2026 DilekçeAI. Türkiye Avukatları İçin Yapay Zeka Dilekçe Asistanı.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <button onClick={() => setShowKvkk(true)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={14} /> KVKK ve Veri Güvenliği
            </button>
            <button onClick={() => setShowTerms(true)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FileText size={14} /> Hukuki Sorumluluk Reddi
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
