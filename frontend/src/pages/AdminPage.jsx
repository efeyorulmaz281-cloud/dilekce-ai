import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserCheck, ShieldCheck, Plus, Calendar, Search, RefreshCw } from 'lucide-react';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCredits = async (userId, amount) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/admin/add-credits', { userId, amount }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setActionMessage(`+${amount} kredi eklendi!`);
        setTimeout(() => setActionMessage(''), 3000);
        fetchUsers();
      }
    } catch (err) {
      alert('Kredi eklenirken hata oluştu.');
    }
  };

  const handleActivateSubscription = async (userId, days) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/admin/activate-subscription', { userId, days }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setActionMessage(`${days} gün sınırsız abonelik tanımlandı!`);
        setTimeout(() => setActionMessage(''), 3000);
        fetchUsers();
      }
    } catch (err) {
      alert('Abonelik aktifleştirilirken hata oluştu.');
    }
  };

  const filtered = users.filter(u =>
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <span className="badge badge-gold">Kurucu / Admin Paneli</span>
          <h2 style={{ fontSize: '2rem', marginTop: '8px' }}>Avukat Kullanıcı Yönetimi & Lisanslama</h2>
          <p style={{ color: 'var(--text-muted)' }}>Havale/EFT yapan avukatların e-postalarını aratıp tek tıkla sınırsız üyelik veya kredi tanımlayın.</p>
        </div>
        <button className="btn-secondary" onClick={fetchUsers} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RefreshCw size={16} /> Yenile
        </button>
      </div>

      {actionMessage && (
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10b981', color: '#6ee7b7', padding: '12px 16px', borderRadius: '8px', marginBottom: '24px', textAlign: 'center', fontWeight: '600' }}>
          ✓ {actionMessage}
        </div>
      )}

      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <input
          type="text"
          className="form-input"
          placeholder="E-posta veya Ad Soyad ile avukat ara..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '40px' }}
        />
        <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
      </div>

      {loading ? (
        <p>Kullanıcılar Yükleniyor...</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>Kullanıcı bulunamadı.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map(u => {
            const isSubscribed = u.subscriptionEndDate && new Date(u.subscriptionEndDate) > new Date();
            return (
              <div key={u.id} className="glass-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <strong style={{ fontSize: '1.1rem' }}>{u.fullName}</strong>
                    <span style={{ color: 'var(--accent-gold)', fontSize: '0.9rem' }}>({u.email})</span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>Kayıt: {new Date(u.createdAt).toLocaleDateString('tr-TR')}</span>
                    <span>• Üretilen Dilekçe: <strong>{u._count?.petitions || 0}</strong></span>
                    <span>• Kredi: <strong style={{ color: 'var(--accent-gold)' }}>{u.credits}</strong></span>
                    {isSubscribed && (
                      <span className="badge badge-gold">
                        Sınırsız (Bitiş: {new Date(u.subscriptionEndDate).toLocaleDateString('tr-TR')})
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    className="btn-secondary"
                    style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                    onClick={() => handleAddCredits(u.id, 10)}
                  >
                    +10 Kredi
                  </button>
                  <button
                    className="btn-primary"
                    style={{ padding: '8px 14px', fontSize: '0.85rem', background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', color: '#000', fontWeight: '700' }}
                    onClick={() => handleActivateSubscription(u.id, 30)}
                  >
                    <ShieldCheck size={16} /> 30 Gün Sınırsız Yap
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
