import React, { useState, useEffect } from 'react';
import './App.css';

function downloadVCard(contact) {
  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    contact.name ? `N:${contact.name.split(' ').reverse().join(';')}` : 'N:Contact',
    contact.name ? `FN:${contact.name}` : 'FN:Digital Card',
    contact.phone ? `TEL:${contact.phone}` : '',
    contact.email ? `EMAIL:${contact.email}` : '',
    contact.organization ? `ORG:${contact.organization}` : '',
    contact.website ? `URL:${contact.website}` : '',
    contact.facebook ? `URL;TYPE=Facebook:${contact.facebook}` : '',
    contact.whatsapp ? `TEL;TYPE=WhatsApp:${contact.whatsapp}` : '',
    contact.linkedin ? `URL;TYPE=LinkedIn:${contact.linkedin}` : '',
    contact.tiktok ? `URL;TYPE=TikTok:${contact.tiktok}` : '',
    contact.instagram ? `URL;TYPE=Instagram:${contact.instagram}` : '',
    'END:VCARD'
  ].filter(Boolean).join('\n');

  const blob = new Blob([vcardLines], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${(contact.name || 'contact').replace(/\s+/g, '_')}.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function App() {
  const [contact, setContact] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fullUrl = window.location.href;
    const queryString = fullUrl.includes('?') ? fullUrl.substring(fullUrl.indexOf('?')) : '';
    const params = new URLSearchParams(queryString);
    const encodedData = params.get('data');

    if (encodedData) {
      try {
        const parsedContact = JSON.parse(decodeURIComponent(encodedData));
        setContact(parsedContact);
      } catch (err) {
        console.error("Failed to parse contact data from URL:", err);
        setError(true);
      }
    } else {
      setError(true);
    }
  }, []);

  const formatUrl = (url, prefix = '') => {
    if (!url) return '#';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${prefix}${url}`;
  };

  if (error || !contact) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro", sans-serif', background: '#F8FAFC', color: '#64748B' }}>
        <div style={{ textAlign: 'center', padding: '24px', background: '#ffffff', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', maxWidth: '360px', width: '100%' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1E293B', marginBottom: '8px' }}>Profile Not Found</h2>
          <p style={{ fontSize: '14px', margin: 0 }}>This profile link is invalid or missing required contact information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="screen" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '16px' }}>
      <div className="form-container" style={{ width: '100%', maxWidth: '400px', textAlign: 'center', background: '#ffffff', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        
        {/* Profile Header */}
        <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#1E293B', margin: '0 0 4px 0' }}>{contact.name}</h2>
        {contact.organization && <p style={{ color: '#64748B', margin: '0 0 20px 0', fontSize: '15px', fontWeight: '500' }}>{contact.organization}</p>}
        
        {/* Save to Phone / vCard Button */}
        <button 
          onClick={() => downloadVCard(contact)}
          style={{ 
            width: '100%', 
            padding: '14px', 
            backgroundColor: '#007AFF', 
            color: '#ffffff', 
            border: 'none', 
            borderRadius: '12px', 
            fontWeight: '600', 
            fontSize: '15px', 
            cursor: 'pointer',
            marginBottom: '20px',
            boxShadow: '0 4px 12px rgba(0, 122, 255, 0.2)'
          }}
        >
          📥 Save Contact to Phone
        </button>

        {/* Primary Contact Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', textAlign: 'left' }}>
          {contact.phone && (
            <a href={`tel:${contact.phone}`} className="input-field" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: '#F8FAFC', borderRadius: '10px', color: '#1E293B' }}>
              📞 <span style={{ fontWeight: '500' }}>{contact.phone}</span>
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="input-field" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: '#F8FAFC', borderRadius: '10px', color: '#1E293B' }}>
              ✉️ <span style={{ fontWeight: '500' }}>{contact.email}</span>
            </a>
          )}
          {contact.website && (
            <a href={formatUrl(contact.website, 'https://')} target="_blank" rel="noreferrer" className="input-field" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: '#F8FAFC', borderRadius: '10px', color: '#1E293B' }}>
              🌐 <span style={{ fontWeight: '500' }}>{contact.website}</span>
            </a>
          )}
        </div>

        {/* Social Profiles Official Icons Row */}
        <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748B', margin: '0 0 12px 0', textAlign: 'left' }}>Social Profiles</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '10px' }}>
          
          {/* Instagram */}
          {contact.instagram && (
            <a 
              href={formatUrl(contact.instagram, 'https://instagram.com/')} 
              target="_blank" 
              rel="noreferrer" 
              title="Instagram"
              style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <svg role="img" viewBox="0 0 24 24" width="22" height="22" fill="#E1306C">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          )}

          {/* TikTok */}
          {contact.tiktok && (
            <a 
              href={formatUrl(contact.tiktok, 'https://tiktok.com/@')} 
              target="_blank" 
              rel="noreferrer" 
              title="TikTok"
              style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <svg role="img" viewBox="0 0 24 24" width="20" height="20" fill="#000000">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.5.18-1.92 1.12-3.72 2.5-4.96 1.66-1.51 3.98-2.26 6.22-2.06.03.52.03 1.04.03 1.56-.99-.14-2.01.09-2.84.67-.85.59-1.42 1.52-1.55 2.55-.17 1.34.41 2.72 1.5 3.52 1.05.78 2.45.93 3.65.39 1.06-.48 1.78-1.52 1.83-2.67.07-2.31.02-4.63.03-6.94-.01-3.08-.01-6.16 0-9.24z"/>
              </svg>
            </a>
          )}

          {/* LinkedIn */}
          {contact.linkedin && (
            <a 
              href={formatUrl(contact.linkedin, 'https://linkedin.com/in/')} 
              target="_blank" 
              rel="noreferrer" 
              title="LinkedIn"
              style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <svg role="img" viewBox="0 0 24 24" width="20" height="20" fill="#0A66C2">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          )}

          {/* Facebook */}
          {contact.facebook && (
            <a 
              href={formatUrl(contact.facebook, 'https://facebook.com/')} 
              target="_blank" 
              rel="noreferrer" 
              title="Facebook"
              style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <svg role="img" viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
          )}

          {/* WhatsApp */}
          {contact.whatsapp && (
            <a 
              href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noreferrer" 
              title="WhatsApp"
              style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <svg role="img" viewBox="0 0 24 24" width="20" height="20" fill="#25D366">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
            </a>
          )}

        </div>

      </div>
    </div>
  );
}