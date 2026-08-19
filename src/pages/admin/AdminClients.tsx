import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Users, MessageSquareQuote, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ClientLogo, Testimonial } from '../../types';
import { ImageUpload } from '../../components/ui/ImageUpload';

export const AdminClients: React.FC<{ initialTab?: 'logos' | 'testimonials' }> = ({ initialTab = 'logos' }) => {
  const {
    clientLogos,
    addClientLogo,
    updateClientLogo,
    deleteClientLogo,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'logos' | 'testimonials'>(initialTab);

  // Client logo form
  const [logoEditingId, setLogoEditingId] = useState<string | null>(null);
  const [logoIsAdding, setLogoIsAdding] = useState(false);
  const [clientName, setClientName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');

  // Testimonial form
  const [testEditingId, setTestEditingId] = useState<string | null>(null);
  const [testIsAdding, setTestIsAdding] = useState(false);
  const [clientNameTest, setClientNameTest] = useState('');
  const [clientRole, setClientRole] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientAvatar, setClientAvatar] = useState('');
  const [quoteId, setQuoteId] = useState('');
  const [quoteEn, setQuoteEn] = useState('');
  const [rating, setRating] = useState(5);

  // Logo handlers
  const handleStartEditLogo = (logo: ClientLogo) => {
    setLogoEditingId(logo.id);
    setClientName(logo.name);
    setLogoUrl(logo.logo_url);
    setWebsiteUrl(logo.website_url || '');
    setLogoIsAdding(false);
  };

  const handleSaveLogo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !logoUrl.trim()) return;

    const payload = {
      name: clientName,
      logo_url: logoUrl,
      website_url: websiteUrl || undefined,
      sort_order: clientLogos.length + 1,
    };

    if (logoEditingId) {
      updateClientLogo(logoEditingId, payload);
      setLogoEditingId(null);
    } else {
      addClientLogo(payload);
      setLogoIsAdding(false);
    }

    setClientName('');
    setLogoUrl('');
    setWebsiteUrl('');
  };

  // Testimonial handlers
  const handleStartEditTest = (test: Testimonial) => {
    setTestEditingId(test.id);
    setClientNameTest(test.client_name || test.person || '');
    setClientRole(test.client_role || test.role || '');
    setClientCompany(test.client_company || test.company || '');
    setClientAvatar(test.client_avatar_url || '');
    setQuoteId(test.quote_id);
    setQuoteEn(test.quote_en);
    setRating(test.rating || 5);
    setTestIsAdding(false);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientNameTest.trim() || !quoteId.trim()) return;

    const payload = {
      client_name: clientNameTest,
      client_role: clientRole,
      client_company: clientCompany,
      client_avatar_url: clientAvatar || undefined,
      quote_id: quoteId,
      quote_en: quoteEn || quoteId,
      rating: Number(rating),
      sort_order: testimonials.length + 1,
    };

    if (testEditingId) {
      updateTestimonial(testEditingId, payload);
      setTestEditingId(null);
    } else {
      addTestimonial(payload);
      setTestIsAdding(false);
    }

    setClientNameTest('');
    setClientRole('');
    setClientCompany('');
    setClientAvatar('');
    setQuoteId('');
    setQuoteEn('');
  };

  return (
    <div id="admin-clients-view" className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Klien & Testimonial
          </h1>
          <p className="text-xs text-neutral-500">
            Logo klien yang pernah bekerja sama dan ulasan testimonial resmi.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 p-1 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <button
            onClick={() => setActiveTab('logos')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'logos'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Logo Klien ({clientLogos.length})
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'testimonials'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Testimonial ({testimonials.length})
          </button>
        </div>
      </div>

      {/* TAB 1: CLIENT LOGOS */}
      {activeTab === 'logos' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!logoIsAdding && !logoEditingId && (
              <button
                onClick={() => {
                  setLogoIsAdding(true);
                  setClientName('');
                  setLogoUrl('');
                  setWebsiteUrl('');
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Logo Klien</span>
              </button>
            )}
          </div>

          {(logoIsAdding || logoEditingId) && (
            <form
              onSubmit={handleSaveLogo}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {logoEditingId ? 'Edit Logo Klien' : 'Tambah Logo Klien'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Nama Klien / Brand *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Kalasan Sports Group"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Website URL (Opsional)
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <ImageUpload
                label="File Logo Klien (PNG / WebP / SVG)"
                value={logoUrl}
                onChange={setLogoUrl}
                aspectRatio="square"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setLogoIsAdding(false);
                    setLogoEditingId(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-400"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Logo</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {clientLogos.map((logo) => (
              <div
                key={logo.id}
                className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3 flex flex-col items-center justify-center text-center shadow-xs group"
              >
                <div className="w-16 h-16 rounded-xl bg-neutral-100 dark:bg-neutral-800 p-2 flex items-center justify-center">
                  <img
                    src={logo.logo_url}
                    alt={logo.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="text-xs font-bold text-neutral-900 dark:text-white truncate w-full">
                  {logo.name}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStartEditLogo(logo)}
                    className="p-1 rounded text-neutral-500 hover:text-blue-600"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteClientLogo(logo.id)}
                    className="p-1 rounded text-neutral-500 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TESTIMONIALS */}
      {activeTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!testIsAdding && !testEditingId && (
              <button
                onClick={() => {
                  setTestIsAdding(true);
                  setClientNameTest('');
                  setClientRole('');
                  setClientCompany('');
                  setClientAvatar('');
                  setQuoteId('');
                  setQuoteEn('');
                  setRating(5);
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Testimonial</span>
              </button>
            )}
          </div>

          {(testIsAdding || testEditingId) && (
            <form
              onSubmit={handleSaveTest}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {testEditingId ? 'Edit Testimonial' : 'Tambah Testimonial'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Nama Klien / Pemberi Ulasan *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientNameTest}
                    onChange={(e) => setClientNameTest(e.target.value)}
                    placeholder="Bramantyo Wicaksono"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Jabatan / Role
                  </label>
                  <input
                    type="text"
                    value={clientRole}
                    onChange={(e) => setClientRole(e.target.value)}
                    placeholder="Managing Director"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Perusahaan / Brand
                  </label>
                  <input
                    type="text"
                    value={clientCompany}
                    onChange={(e) => setClientCompany(e.target.value)}
                    placeholder="Kalasan Sports Group"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Kutipan Testimonial (ID) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={quoteId}
                    onChange={(e) => setQuoteId(e.target.value)}
                    placeholder="Ulasan testimoni dalam Bahasa Indonesia..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Quote Testimonial (EN)
                  </label>
                  <textarea
                    rows={3}
                    value={quoteEn}
                    onChange={(e) => setQuoteEn(e.target.value)}
                    placeholder="Testimonial quote in English..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <ImageUpload
                label="Foto Profil / Avatar Klien (Opsional)"
                value={clientAvatar}
                onChange={setClientAvatar}
                aspectRatio="square"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTestIsAdding(false);
                    setTestEditingId(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-400"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Testimonial</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0">
                      {test.client_avatar_url ? (
                        <img
                          src={test.client_avatar_url}
                          alt={test.client_name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-bold text-xs text-neutral-500">
                          {test.client_name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                        {test.client_name}
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        {test.client_role} · {test.client_company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleStartEditTest(test)}
                      className="p-1.5 rounded-lg text-neutral-500 hover:text-blue-600"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteTestimonial(test.id)}
                      className="p-1.5 rounded-lg text-neutral-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-300 italic leading-relaxed">
                  "{test.quote_id}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
