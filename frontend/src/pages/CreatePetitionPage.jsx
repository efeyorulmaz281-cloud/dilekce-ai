import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, ShieldAlert, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CreatePetitionPage({ user, onCreditUpdate }) {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [caseType, setCaseType] = useState('İş Davası (Kıdem & İhbar)');

  // Form State
  const [mahkeme, setMahleme] = useState('İSTANBUL NÖBETÇİ İŞ MAHKEMESİ\'NE');
  const [davaci, setDavaci] = useState('');
  const [davaciTckn, setDavaciTckn] = useState('');
  const [davaciAdres, setDavaciAdres] = useState('');
  const [vekil, setVekil] = useState('');
  const [davali, setDavali] = useState('');
  const [davaliAdres, setDavaliAdres] = useState('');
  const [konu, setKonu] = useState('');
  const [aciklamalar, setAciklamalar] = useState('');
  const [talepler, setTalepler] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const caseCategories = [
    {
      category: '💼 İş Hukuku',
      templates: [
        { type: 'İş Davası (Kıdem & İhbar Tazminatı)', defaultCourt: 'İSTANBUL NÖBETÇİ İŞ MAHKEMESİ\'NE' },
        { type: 'İşe İade Davası Dilekçesi', defaultCourt: 'ANKARA NÖBETÇİ İŞ MAHKEMESİ\'NE' },
        { type: 'Mobbing & Fazla Mesai Tazminatı', defaultCourt: 'İZMİR NÖBETÇİ İŞ MAHKEMESİ\'NE' }
      ]
    },
    {
      category: '⚖️ Aile Hukuku',
      templates: [
        { type: 'Anlaşmalı Boşanma Dilekçesi & Protokolü', defaultCourt: 'İSTANBUL NÖBETÇİ AİLE MAHKEMESİ\'NE' },
        { type: 'Çekişmeli Boşanma & Ziynet Eşyası', defaultCourt: 'ANKARA NÖBETÇİ AİLE MAHKEMESİ\'NE' },
        { type: 'Nafaka Artırım / İptal Dilekçesi', defaultCourt: 'BURSA NÖBETÇİ AİLE MAHKEMESİ\'NE' }
      ]
    },
    {
      category: '🏢 Gayrimenkul & Kira',
      templates: [
        { type: 'Kira Tahliye Dilekçesi (İhtiyaç / Taahhüt)', defaultCourt: 'İSTANBUL NÖBETÇİ SULH HUKUK MAHKEMESİ\'NE' },
        { type: 'Kira Bedeli Tespit & Uyarlama', defaultCourt: 'ANKARA NÖBETÇİ SULH HUKUK MAHKEMESİ\'NE' }
      ]
    },
    {
      category: '🚨 Ceza & İcra Hukuku',
      templates: [
        { type: 'Savcılık Suç Duyurusu (Şikayet)', defaultCourt: 'İSTANBUL CUMHURİYET BAŞSAVCILIĞI\'NA' },
        { type: 'İcra Ödeme Emrine İtiraz Dilekçesi', defaultCourt: 'İZMİR İCRA MÜDÜRLÜĞÜ\'NE' },
        { type: 'İhtiyati Haciz / İhtiyati Tedbir Talebi', defaultCourt: 'İSTANBUL NÖBETÇİ ASLİYE HUKUK MAHKEMESİ\'NE' }
      ]
    },
    {
      category: '🚗 Trafik & Tüketici',
      templates: [
        { type: 'Trafik Cezasına İtiraz Dilekçesi', defaultCourt: 'NÖBETÇİ SULH CEZA HAKİMLİĞİ\'NE' },
        { type: 'Tüketici Hakem Heyeti Başvurusu', defaultCourt: 'KADIKÖY İLÇE TÜKETİCİ HAKEM HEYETİ BAŞKANLIĞI\'NA' }
      ]
    }
  ];

  const handleSelectTemplate = (t) => {
    setCaseType(t.type);
    setMahleme(t.defaultCourt);
  };

  const handleGenerate = async () => {
    if (!user) {
      navigate('/login?redirect=/create');
      return;
    }

    if (user.credits <= 0) {
      setError('Dilekçe oluşturmak için yeterli krediniz bulunmamaktadır.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/petitions/generate', {
        caseType,
        inputs: {
          mahkeme, davaci, davaciTckn, davaciAdres, vekil, davali, davaliAdres, konu, aciklamalar, talepler
        }
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.success) {
        if (onCreditUpdate) onCreditUpdate(res.data.remainingCredits);
        navigate(`/editor/${res.data.petition.id}`);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Dilekçe üretilirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '850px', margin: '40px auto', padding: '0 20px' }}>
      {/* Wizard Header Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
        {['Dava Şablonu', 'Taraf Bilgileri', 'Olay Özeti & Talepler', 'AI Üretim'].map((title, idx) => (
          <div key={idx} style={{ textAlign: 'center', flex: 1 }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: step > idx + 1 ? 'var(--accent-gold)' : step === idx + 1 ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)',
              color: step > idx + 1 ? '#000' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: '700', margin: '0 auto 8px'
            }}>
              {step > idx + 1 ? '✓' : idx + 1}
            </div>
            <span style={{ fontSize: '0.85rem', color: step >= idx + 1 ? 'white' : 'var(--text-muted)' }}>{title}</span>
          </div>
        ))}
      </div>

      {error && (
        <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '12px 16px', borderRadius: '8px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={18} /> {error}
        </div>
      )}

      {/* STEP 1: Dava Türü Seçimi */}
      {step === 1 && (
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h2 style={{ marginBottom: '8px' }}>1. Dilekçe Şablonunu Seçin</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Kategori bazlı 12+ uzman şablon arasından ihtiyacınıza uygun olanı seçin.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {caseCategories.map(cat => (
              <div key={cat.category}>
                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '10px', fontSize: '1rem' }}>{cat.category}</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
                  {cat.templates.map(t => (
                    <div
                      key={t.type}
                      onClick={() => handleSelectTemplate(t)}
                      style={{
                        padding: '14px 16px', borderRadius: '10px', cursor: 'pointer',
                        border: caseType === t.type ? '2px solid var(--accent-gold)' : '1px solid var(--border-color)',
                        background: caseType === t.type ? 'rgba(234, 179, 8, 0.08)' : 'rgba(255,255,255,0.02)',
                        fontSize: '0.95rem', fontWeight: '500'
                      }}
                    >
                      {t.type}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button className="btn-primary" style={{ marginTop: '32px', width: '100%', justifyContent: 'center' }} onClick={() => setStep(2)}>
            İleri: Taraf Bilgileri <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* STEP 2: Taraf Bilgileri */}
      {step === 2 && (
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h2 style={{ marginBottom: '24px' }}>2. Mahkeme ve Taraf Bilgileri</h2>

          <div className="form-group">
            <label>Görevli ve Yetkili Mahkeme / Makam Başlığı</label>
            <input type="text" className="form-input" value={mahkeme} onChange={e => setMahleme(e.target.value)} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Davacı Adı Soyadı / Unvanı</label>
              <input type="text" className="form-input" placeholder="Ahmet Yılmaz" value={davaci} onChange={e => setDavaci(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Davacı T.C. No (İsteğe Bağlı)</label>
              <input type="text" className="form-input" placeholder="12345678901" value={davaciTckn} onChange={e => setDavaciTckn(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>Davacı Adresi</label>
            <input type="text" className="form-input" placeholder="Kadıköy / İstanbul" value={davaciAdres} onChange={e => setDavaciAdres(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Davacı Vekili (Avukat Adı - İsteğe Bağlı)</label>
            <input type="text" className="form-input" placeholder="Av. Mehmet Demir" value={vekil} onChange={e => setVekil(e.target.value)} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Davalı Adı / Şirket Unvanı</label>
              <input type="text" className="form-input" placeholder="ABC Limited Şirketi" value={davali} onChange={e => setDavali(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Davalı Adresi</label>
              <input type="text" className="form-input" placeholder="Şişli / İstanbul" value={davaliAdres} onChange={e => setDavaliAdres(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button className="btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={18} /> Geri</button>
            <button className="btn-primary" onClick={() => setStep(3)}>İleri: Olay Özeti <ArrowRight size={18} /></button>
          </div>
        </div>
      )}

      {/* STEP 3: Olay Özeti & Talepler */}
      {step === 3 && (
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h2 style={{ marginBottom: '8px' }}>3. Olay Özeti ve Talepleriniz</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Olayı serbestçe yazın; Gemini AI kronolojik ve hukuki madde yapısına çevirecektir.</p>

          <div className="form-group">
            <label>Dava Konusu (Özet)</label>
            <input type="text" className="form-input" placeholder="Örn: Haksız Fesih Nedeniyle Kıdem ve İhbar Tazminatı Talebi" value={konu} onChange={e => setKonu(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Olayın Detayları / Notlarınız (Maddi Vakıalar)</label>
            <textarea
              className="form-input"
              rows="6"
              placeholder="Müvekkil 01.02.2020 - 15.05.2024 tarihleri arasında çalışmıştır. Mesai ücretleri ödenmeden sebepsiz yere işten çıkarılmıştır..."
              value={aciklamalar}
              onChange={e => setAciklamalar(e.target.value)}
            ></textarea>
          </div>

          <div className="form-group">
            <label>Özel Talepleriniz (İsteğe Bağlı)</label>
            <input type="text" className="form-input" placeholder="Örn: Fazla mesai alacağının en yüksek banka mevduat faiziyle ödenmesi" value={talepler} onChange={e => setTalepler(e.target.value)} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button className="btn-secondary" onClick={() => setStep(2)}><ArrowLeft size={18} /> Geri</button>
            <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', color: '#000', fontWeight: '700' }} disabled={loading} onClick={handleGenerate}>
              <Sparkles size={18} /> {loading ? 'Dilekçe Üretiliyor...' : '10 Saniyede Dilekçeyi Üret'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
