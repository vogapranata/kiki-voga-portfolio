import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Mail, MapPin, Send, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { language, settings, addMessage, showToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState('Branding & Identity');
  const [budgetRange, setBudgetRange] = useState('< Rp 10 Juta');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Spam protection
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const projectTypes = [
    { id: 'Branding & Identity', label_id: 'Branding & Identitas', label_en: 'Branding & Identity' },
    { id: 'Web Design & Dev', label_id: 'Web Design & Dev', label_en: 'Web Design & Dev' },
    { id: 'Digital Marketing & Ads', label_id: 'Digital Marketing & Ads', label_en: 'Digital Marketing & Ads' },
    { id: 'Social Media & Content', label_id: 'Social Media & Konten', label_en: 'Social Media & Content' },
    { id: 'Packaging Design', label_id: 'Desain Kemasan', label_en: 'Packaging Design' },
    { id: 'Consultation & Other', label_id: 'Konsultasi & Lainnya', label_en: 'Consultation & Other' },
  ];

  const budgetOptions = [
    '< Rp 10 Juta',
    'Rp 10 - 25 Juta',
    'Rp 25 - 50 Juta',
    '> Rp 50 Juta',
    'Flexible / Discuss'
  ];

  const getWhatsAppLink = (phoneNum: string, text: string) => {
    const cleanPhone = phoneNum.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  const defaultWaMsg =
    language === 'id'
      ? 'Halo Mas Kiki, saya ingin mendiskusikan peluang proyek baru.'
      : 'Hello Kiki, I would like to discuss a new project inquiry with you.';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (cleanName.length < 2 || !emailLooksValid || cleanMessage.length < 10) {
      showToast(
        language === 'id'
          ? 'Isi nama minimal 2 karakter, email yang valid, dan pesan minimal 10 karakter.'
          : 'Enter a name of at least 2 characters, a valid email, and a message of at least 10 characters.',
        'error'
      );
      return;
    }

    setIsSubmitting(true);
    const success = await addMessage({
      name: cleanName,
      email: cleanEmail,
      phone: phone.trim() || undefined,
      company: company.trim() || undefined,
      project_type: projectType,
      budget_range: budgetRange,
      message: cleanMessage,
    });
    setIsSubmitting(false);

    if (!success) return;

    setSubmitted(true);
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch {
      // Confetti is decorative only.
    }

    showToast(
      language === 'id' ? 'Pesan Anda berhasil dikirim! Saya akan segera merespons.' : 'Message sent successfully! I will reply shortly.',
      'success'
    );
  };


  return (
    <div id="contact-page" className="min-h-screen pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
          {language === 'id' ? 'Mulai Percakapan' : 'Get In Touch'}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.1]">
          {language === 'id' ? 'Mari ciptakan karya hebat bersama.' : "Let's make something good together."}
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {language === 'id'
            ? 'Punya ide baru, kebutuhan branding, desain website, atau kampanye pemasaran? Hubungi saya melalui formulir di bawah atau langsung lewat WhatsApp.'
            : 'Have an upcoming project, brand identity revamp, website build, or marketing campaign? Drop a message below or chat directly on WhatsApp.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Col: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6">
            <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Kanal Komunikasi Cepat' : 'Direct Channels'}
            </h3>

            <div className="space-y-3">
              {/* WhatsApp */}
              <a
                href={getWhatsAppLink(settings.whatsapp, defaultWaMsg)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-500 transition-all text-xs font-bold text-emerald-900 dark:text-emerald-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-accent uppercase">
                      WhatsApp Chat
                    </p>
                    <p className="text-xs font-extrabold">{settings.whatsapp}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${settings.email}`}
                className="group flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-blue-500 transition-all text-xs font-bold text-neutral-900 dark:text-white"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-neutral-500 font-accent uppercase">
                      Email Address
                    </p>
                    <p className="text-xs font-extrabold">{settings.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center gap-3 text-xs">
                <div className="w-9 h-9 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-neutral-500 font-accent uppercase">
                    {language === 'id' ? 'Basis Domisili' : 'Based In'}
                  </p>
                  <p className="text-xs font-bold text-neutral-900 dark:text-white">
                    {settings.location} (WIB / UTC+7)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-8 md:p-10 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Terima Kasih, Pesan Terkirim!' : 'Thank you, message sent!'}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
                  {language === 'id'
                    ? 'Pesan Anda telah tersimpan di sistem saya. Saya akan meninjau dan merespons dalam waktu 1x24 jam.'
                    : 'Your inquiry has been stored securely. I will review your requirements and respond within 24 hours.'}
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors mt-4"
                >
                  {language === 'id' ? 'Kirim Pesan Lain' : 'Send Another Message'}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot hidden input for spam protection */}
                <input
                  type="text"
                  name="website_url_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Project Type selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-accent uppercase tracking-wider font-bold text-neutral-700 dark:text-neutral-300">
                    {language === 'id' ? 'Jenis Proyek' : 'Project Type'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setProjectType(type.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                          projectType === type.id
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200'
                        }`}
                      >
                        {language === 'id' ? type.label_id : type.label_en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                      {language === 'id' ? 'Nama Anda *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Pratama"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                      {language === 'id' ? 'Email Anda *' : 'Your Email *'}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                      {language === 'id' ? 'Nomor WhatsApp (Opsional)' : 'Phone / WhatsApp (Optional)'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812..."
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                      {language === 'id' ? 'Brand / Perusahaan (Opsional)' : 'Brand / Company (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Studio Craft"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Budget Range Selection */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                    {language === 'id' ? 'Estimasi Anggaran (Opsional)' : 'Estimated Budget (Optional)'}
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                  >
                    {budgetOptions.map((opt, oIdx) => (
                      <option key={oIdx} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message textarea */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                    {language === 'id' ? 'Detail Proyek atau Pesan *' : 'Project Details or Message *'}
                  </label>
<textarea
  required
  minLength={10}
  maxLength={5000}
  rows={4}
  value={message}
  onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      language === 'id'
                        ? 'Ceritakan tentang kebutuhan proyek, tujuan, atau timeline yang diharapkan...'
                        : 'Tell me about the project scope, objectives, or expected timeline...'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>{language === 'id' ? 'Mengirim pesan...' : 'Sending message...'}</span>
                  ) : (
                    <>
                      <span>{language === 'id' ? 'Kirim Pesan Sekarang' : 'Send Message Now'}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
