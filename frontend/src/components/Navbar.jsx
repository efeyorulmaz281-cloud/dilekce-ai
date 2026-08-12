import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, PlusCircle, Folder, Coins, LogOut, ShieldCheck } from 'lucide-react';
import UpgradeModal from './UpgradeModal';

export default function Navbar({ user, onLogout }) {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <>
      {showUpgradeModal && <UpgradeModal user={user} onClose={() => setShowUpgradeModal(false)} />}
      <nav className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, padding: '16px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.4rem', fontWeight: '800' }}>
            <div style={{ background: 'var(--accent-gradient)', padding: '8px', borderRadius: '10px', display: 'flex' }}>
              <Scale size={24} color="white" />
            </div>
            <span>Dilekçe<span style={{ color: 'var(--accent-gold)' }}>AI</span></span>
          </Link>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/" style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Ana Sayfa</Link>
            <Link to="/admin" style={{ color: 'var(--accent-gold)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={16} /> Admin Paneli
            </Link>

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Link to="/create" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', gap: '6px' }}>
                  <PlusCircle size={16} /> Dilekçe Oluştur
                </Link>
                
                <Link to="/archive" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                  <Folder size={18} /> Dilekçelerim
                </Link>

                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="badge badge-gold"
                  style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
                >
                  <Coins size={14} /> Kredi: <strong>{user.credits}</strong> (Yükselt)
                </button>

                <button onClick={onLogout} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <LogOut size={16} /> Çıkış
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '12px' }}>
                <Link to="/login" className="btn-secondary" style={{ padding: '8px 16px' }}>Giriş Yap</Link>
                <Link to="/register" className="btn-primary" style={{ padding: '8px 16px' }}>Ücretsiz Başla (3 Kredi)</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
