import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Folder, Download, Edit3, PlusCircle, Search } from 'lucide-react';

export default function ArchivePage() {
  const navigate = useNavigate();
  const [petitions, setPetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPetitions();
  }, []);

  const fetchPetitions = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/petitions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPetitions(res.data.petitions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = petitions.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.caseType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2>Dilekçe Arşivim</h2>
          <p style={{ color: 'var(--text-muted)' }}>Ürettiğiniz tüm dilekçelere buradan erişebilir, düzenleyebilir ve Word olarak indirebilirsiniz.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/create')}>
          <PlusCircle size={18} /> Yeni Dilekçe
        </button>
      </div>

      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Dilekçelerim içinde ara (Dava türü veya taraf adı)..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '40px' }}
        />
        <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
      </div>

      {loading ? (
        <p>Yükleniyor...</p>
      ) : filtered.length === 0 ? (
        <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
          <Folder size={48} color="var(--text-muted)" style={{ margin: '0 auto 16px' }} />
          <h3>Henüz Kaydedilmiş Dilekçeniz Yok</h3>
          <p style={{ color: 'var(--text-muted)', margin: '12px 0 24px' }}>Dilekçe oluşturmak için hemen yeni bir taslak başlatabilirsiniz.</p>
          <button className="btn-primary" onClick={() => navigate('/create')}>İlk Dilekçeni Oluştur</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map(p => (
            <div key={p.id} className="glass-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{p.title}</h4>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span className="badge badge-gold">{p.caseType}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Oluşturulma: {new Date(p.createdAt).toLocaleDateString('tr-TR')}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-secondary" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => navigate(`/editor/${p.id}`)}>
                  <Edit3 size={16} /> Düzenle
                </button>
                <a href={`/api/petitions/${p.id}/export/docx`} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', background: '#10b981' }}>
                  <Download size={16} /> Word İndir
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
