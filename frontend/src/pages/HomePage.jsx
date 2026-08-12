import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Zap, ShieldCheck, FileCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomePage({ user }) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
          <Zap size={14} /> Türk Hukuk Sistemine %100 Uyumlu Yapay Zeka
        </div>
        <h1 style={{ fontSize: '3.4rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '24px' }}>
          Mahkemeye Sunulmaya Hazır Dilekçeleri <br />
          <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            10 Saniyede Oluşturun
          </span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '720px', margin: '0 auto 36px', lineHeight: 1.6 }}>
          Saate harcamadan, HMK ve UYAP formatına uygun mahkeme dilekçesi hazırlayın. Dilekçenizi canlı editörde düzenleyin, tek tıkla orijinal Microsoft Word (.docx) olarak indirin.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link to={user ? "/create" : "/register"} className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
            {user ? "Hemen Dilekçe Yaz" : "3 Ücretsiz Kredini Al & Başla"} <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Feature Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '80px' }}>
        <div className="glass-panel" style={{ padding: '32px' }}>
          <div style={{ background: 'rgba(234, 179, 8, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <Scale size={24} color="#eab308" />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Sıfır Halüsinasyon Hukuk Motoru</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Genel AI modellerinin aksine, uydurma karar numarası yazmaz. HMK/TMK/İMK mevzuat şartlarını ve mahkeme başlığı kurallarını garanti eder.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '32px' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <FileCheck size={24} color="#3b82f6" />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Canlı Editör & Word (.docx) İndir</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Üretilen dilekçeyi tarayıcınızda düzenleyin. Tıklandığı an Times New Roman 12pt ve 1.5 satır aralıklı orijinal Word belgesi iner.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '32px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <ShieldCheck size={24} color="#10b981" />
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>%100 UYAP & Mahkeme Formatı</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Mahkeme Adı, Taraf bilgileri, Konu, Madde Madde Açıklamalar, Hukuki Nedenler, Deliller ve Sonuç İstem sıralaması otomatik yapılır.
          </p>
        </div>
      </div>

      {/* Pricing / Packages */}
      <h2 style={{ textAlign: 'center', fontSize: '2.2rem', marginBottom: '16px' }}>Şeffaf Paketler</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '48px' }}>İhtiyacınıza uygun kredi veya aboneliği seçin.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-blue">Deneme</span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '16px', marginBottom: '8px' }}>10 Kredi Paketi</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tekli kullanım için 10 adet dilekçe hakkı</p>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', margin: '24px 0 16px' }}>
              79 <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>TL</span>
            </div>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', lineHeight: 2, fontSize: '0.95rem' }}>
              <li>✓ 10 Adet AI Dilekçe Üretimi</li>
              <li>✓ Sınırsız Word (.docx) İndirme</li>
              <li>✓ Arşivde Saklama</li>
            </ul>
          </div>
          <Link to="/register" className="btn-secondary" style={{ width: '100%', textAlign: 'center', marginTop: '32px' }}>Seç</Link>
        </div>

        <div className="glass-panel" style={{ padding: '36px', border: '2px solid var(--accent-gold)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '-14px', right: '20px', background: 'var(--accent-gold)', color: '#000', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '800' }}>EN POPÜLER</div>
          <div>
            <span className="badge badge-gold">Avukatlar İçin</span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '16px', marginBottom: '8px' }}>Sınırsız Abonelik</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Haftada onlarca dilekçe yazanlar için</p>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', margin: '24px 0 16px' }}>
              149 <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>TL / ay</span>
            </div>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', lineHeight: 2, fontSize: '0.95rem' }}>
              <li>✓ **Sınırsız Dilekçe Üretimi**</li>
              <li>✓ Canlı Editör & Özel Şablonlar</li>
              <li>✓ Öncelikli Gemini 1.5 Motoru</li>
              <li>✓ Sınırsız Word (.docx) İndirme</li>
            </ul>
          </div>
          <Link to="/register" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '32px' }}>Ücretsiz Dene (3 Kredi)</Link>
        </div>
      </div>
    </div>
  );
}
