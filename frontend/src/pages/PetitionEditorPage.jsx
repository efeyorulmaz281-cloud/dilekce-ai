import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Download, Save, Printer, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function PetitionEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [petition, setPetition] = useState(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPetition();
  }, [id]);

  const fetchPetition = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/petitions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const found = (res.data.petitions || []).find(p => p.id === id);
      if (found) {
        setPetition(found);
        setContent(found.generatedContent || '');
        setTitle(found.title || '');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedSuccess(false);

    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/petitions/${id}`, {
        generatedContent: content,
        title
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      alert('Kaydedilirken bir hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadDocx = () => {
    window.open(`/api/petitions/${id}/export/docx`, '_blank');
  };

  if (loading) return <div style={{ textAlign: 'center', margin: '60px' }}>Dilekçe Yükleniyor...</div>;

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>
      {/* Top Controls Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn-secondary" style={{ padding: '8px 12px' }} onClick={() => navigate('/archive')}>
            <ArrowLeft size={16} /> Arşive Dön
          </button>
          <input
            type="text"
            className="form-input"
            style={{ fontWeight: '700', fontSize: '1.1rem', background: 'transparent', border: '1px solid transparent', width: '350px' }}
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {savedSuccess && (
            <span style={{ color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem' }}>
              <CheckCircle2 size={16} /> Kaydedildi
            </span>
          )}
          <button className="btn-secondary" onClick={handleSave} disabled={saving}>
            <Save size={16} /> {saving ? 'Kaydediliyor...' : 'Kaydet'}
          </button>

          <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }} onClick={handleDownloadDocx}>
            <Download size={18} /> Word (.docx) İndir
          </button>
        </div>
      </div>

      {/* Main Split / Sheet Editor View */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', background: '#090d16' }}>
          <label style={{ display: 'block', marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Dilekçe Metni (Mahkeme ve UYAP Standardı - İstediğiniz gibi düzenleyebilirsiniz):
          </label>
          <textarea
            className="petition-sheet"
            style={{ width: '100%', minHeight: '650px', outline: 'none', border: 'none' }}
            value={content}
            onChange={e => setContent(e.target.value)}
          ></textarea>
        </div>
      </div>
    </div>
  );
}
