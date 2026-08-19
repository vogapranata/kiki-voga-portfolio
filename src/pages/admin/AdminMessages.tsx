import React, { useState } from 'react';
import {
  Mail,
  MailOpen,
  Trash2,
  Archive,
  Phone,
  Building,
  Calendar,
  MessageCircle,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ContactMessage } from '../../types';

export const AdminMessages: React.FC = () => {
  const { messages, updateMessageStatus, deleteMessage, settings } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'unread' | 'read' | 'archived'>('all');
  const [search, setSearch] = useState('');
  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(null);

  const filteredMessages = messages.filter((m) => {
    if (selectedStatus !== 'all' && m.status !== selectedStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q) ||
        (m.company || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenMessage = (msg: ContactMessage) => {
    setActiveMessage(msg);
    if (msg.status === 'unread') {
      updateMessageStatus(msg.id, 'read');
    }
  };

  const getWhatsAppReplyUrl = (phone: string, name: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const text = `Halo ${name}, terima kasih telah menghubungi Kiki Voga Pranata mengenai penawaran proyek Anda.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div id="admin-messages-view" className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
          Pesan Masuk (Inbox Inquiries)
        </h1>
        <p className="text-xs text-neutral-500">
          Daftar seluruh formulir pertanyaan proyek dan kontak yang dikirim oleh pengunjung.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pengirim, email, pesan..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
          {(['all', 'unread', 'read', 'archived'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                selectedStatus === st
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-3">
          {filteredMessages.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
              Tidak ada pesan pada filter ini.
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isSelected = activeMessage?.id === msg.id;

              return (
                <div
                  key={msg.id}
                  onClick={() => handleOpenMessage(msg)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500'
                      : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neutral-900 dark:text-white">
                        {msg.name}
                      </span>
                      {msg.status === 'unread' && (
                        <span className="w-2 h-2 rounded-full bg-rose-500" />
                      )}
                    </div>
                    <span className="text-[10px] text-neutral-400">
                      {new Date(msg.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-bold">
                      {msg.project_type || 'General Inquiry'}
                    </span>
                    {msg.budget_range && (
                      <span className="text-neutral-500 font-accent">
                        Budget: {msg.budget_range}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2">
                    {msg.message}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Message Details Preview Panel */}
        <div className="lg:col-span-6">
          {activeMessage ? (
            <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs sticky top-24">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                    {activeMessage.name}
                  </h3>
                  <p className="text-xs text-neutral-500">{activeMessage.email}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      updateMessageStatus(
                        activeMessage.id,
                        activeMessage.status === 'archived' ? 'read' : 'archived'
                      )
                    }
                    className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 hover:text-neutral-900"
                    title="Arsipkan Pesan"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      deleteMessage(activeMessage.id);
                      setActiveMessage(null);
                    }}
                    className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 hover:bg-red-100"
                    title="Hapus Pesan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 text-xs">
                <div>
                  <span className="text-[10px] font-accent uppercase text-neutral-400">
                    Jenis Proyek
                  </span>
                  <p className="font-bold text-neutral-900 dark:text-white">
                    {activeMessage.project_type || '-'}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-accent uppercase text-neutral-400">
                    Estimasi Anggaran
                  </span>
                  <p className="font-bold text-neutral-900 dark:text-white">
                    {activeMessage.budget_range || '-'}
                  </p>
                </div>
                {activeMessage.company && (
                  <div>
                    <span className="text-[10px] font-accent uppercase text-neutral-400">
                      Perusahaan / Brand
                    </span>
                    <p className="font-bold text-neutral-900 dark:text-white">
                      {activeMessage.company}
                    </p>
                  </div>
                )}
                {activeMessage.phone && (
                  <div>
                    <span className="text-[10px] font-accent uppercase text-neutral-400">
                      WhatsApp / Telepon
                    </span>
                    <p className="font-bold text-neutral-900 dark:text-white">
                      {activeMessage.phone}
                    </p>
                  </div>
                )}
              </div>

              {/* Message Content */}
              <div className="space-y-2">
                <span className="text-xs font-accent uppercase font-bold text-neutral-500">
                  Isi Pesan:
                </span>
                <p className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 text-xs text-neutral-800 dark:text-neutral-200 whitespace-pre-line leading-relaxed">
                  {activeMessage.message}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${activeMessage.email}?subject=Re: Proyek ${activeMessage.project_type}`}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Balas Lewat Email</span>
                </a>

                {activeMessage.phone && (
                  <a
                    href={getWhatsAppReplyUrl(activeMessage.phone, activeMessage.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Balas di WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-400">
              Pilih salah satu pesan di sebelah kiri untuk melihat detail lengkap dan membalas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
