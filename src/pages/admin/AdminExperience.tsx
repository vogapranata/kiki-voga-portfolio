import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Briefcase, GraduationCap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Experience, Education } from '../../types';

export const AdminExperience: React.FC<{ initialTab?: 'experience' | 'education' }> = ({ initialTab = 'experience' }) => {
  const {
    experiences,
    addExperience,
    updateExperience,
    deleteExperience,
    education,
    addEducation,
    updateEducation,
    deleteEducation,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'experience' | 'education'>(initialTab);

  // Experience form state
  const [expEditingId, setExpEditingId] = useState<string | null>(null);
  const [expIsAdding, setExpIsAdding] = useState(false);
  const [positionId, setPositionId] = useState('');
  const [positionEn, setPositionEn] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('Yogyakarta, Indonesia');
  const [period, setPeriod] = useState('');
  const [descId, setDescId] = useState('');
  const [descEn, setDescEn] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');

  // Education form state
  const [eduEditingId, setEduEditingId] = useState<string | null>(null);
  const [eduIsAdding, setEduIsAdding] = useState(false);
  const [institution, setInstitution] = useState('');
  const [degreeId, setDegreeId] = useState('');
  const [degreeEn, setDegreeEn] = useState('');
  const [fieldId, setFieldId] = useState('');
  const [fieldEn, setFieldEn] = useState('');
  const [eduPeriod, setEduPeriod] = useState('');

  // Experience handlers
  const handleStartEditExp = (exp: Experience) => {
    setExpEditingId(exp.id);
    setPositionId(exp.position_id);
    setPositionEn(exp.position_en);
    setCompany(exp.company);
    setLocation(exp.location);
    setPeriod(exp.period);
    setDescId(exp.description_id);
    setDescEn(exp.description_en);
    setHighlightsInput((exp.highlights_id || []).join('\n'));
    setExpIsAdding(false);
  };

  const handleSaveExp = (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = highlightsInput.split('\n').map((s) => s.trim()).filter(Boolean);

    const payload = {
      position_id: positionId,
      position_en: positionEn,
      company,
      location,
      period,
      description_id: descId,
      description_en: descEn,
      highlights_id: highlights,
      highlights_en: highlights,
      sort_order: experiences.length + 1,
    };

    if (expEditingId) {
      updateExperience(expEditingId, payload);
      setExpEditingId(null);
    } else {
      addExperience(payload);
      setExpIsAdding(false);
    }

    setPositionId('');
    setPositionEn('');
    setCompany('');
    setPeriod('');
    setDescId('');
    setDescEn('');
    setHighlightsInput('');
  };

  // Education handlers
  const handleStartEditEdu = (edu: Education) => {
    setEduEditingId(edu.id);
    setInstitution(edu.institution);
    setDegreeId(edu.degree_id);
    setDegreeEn(edu.degree_en);
    setFieldId(edu.field_id);
    setFieldEn(edu.field_en);
    setEduPeriod(edu.period);
    setEduIsAdding(false);
  };

  const handleSaveEdu = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      institution,
      degree_id: degreeId,
      degree_en: degreeEn,
      field_id: fieldId,
      field_en: fieldEn,
      period: eduPeriod,
      sort_order: education.length + 1,
    };

    if (eduEditingId) {
      updateEducation(eduEditingId, payload);
      setEduEditingId(null);
    } else {
      addEducation(payload);
      setEduIsAdding(false);
    }

    setInstitution('');
    setDegreeId('');
    setDegreeEn('');
    setFieldId('');
    setFieldEn('');
    setEduPeriod('');
  };

  return (
    <div id="admin-experience-view" className="space-y-8 max-w-5xl">
      {/* Sub Tabs: Experience vs Education */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Pengalaman Kerja & Pendidikan
          </h1>
          <p className="text-xs text-neutral-500">
            Riwayat karir profesional dan latar belakang akademis untuk halaman Resume.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 p-1 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'experience'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Pengalaman Kerja ({experiences.length})
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'education'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Pendidikan ({education.length})
          </button>
        </div>
      </div>

      {/* TAB 1: EXPERIENCES */}
      {activeTab === 'experience' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!expIsAdding && !expEditingId && (
              <button
                onClick={() => {
                  setExpIsAdding(true);
                  setPositionId('');
                  setPositionEn('');
                  setCompany('');
                  setPeriod('');
                  setDescId('');
                  setDescEn('');
                  setHighlightsInput('');
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Pengalaman Kerja</span>
              </button>
            )}
          </div>

          {(expIsAdding || expEditingId) && (
            <form
              onSubmit={handleSaveExp}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {expEditingId ? 'Edit Pengalaman Kerja' : 'Tambah Pengalaman Kerja'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Posisi / Jabatan (ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={positionId}
                    onChange={(e) => setPositionId(e.target.value)}
                    placeholder="Senior Graphic Designer"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Position (EN) *
                  </label>
                  <input
                    type="text"
                    required
                    value={positionEn}
                    onChange={(e) => setPositionEn(e.target.value)}
                    placeholder="Senior Graphic Designer"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Perusahaan / Studio *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Studio Kreatif Indonesia"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Yogyakarta, Indonesia"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Periode *
                  </label>
                  <input
                    type="text"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="2022 — Sekarang"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Deskripsi Peran (ID)
                  </label>
                  <textarea
                    rows={2}
                    value={descId}
                    onChange={(e) => setDescId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Description (EN)
                  </label>
                  <textarea
                    rows={2}
                    value={descEn}
                    onChange={(e) => setDescEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                  Highlight Poin Kontribusi (1 baris per poin)
                </label>
                <textarea
                  rows={3}
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                  placeholder="Memimpin perancangan identitas visual untuk 20+ klien UMKM..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setExpIsAdding(false);
                    setExpEditingId(null);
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
                  <span>Simpan Pengalaman</span>
                </button>
              </div>
            </form>
          )}

          {/* Experience List */}
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-start justify-between gap-4 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                      {exp.position_id} / {exp.position_en}
                    </h4>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                      {exp.company} <span className="text-neutral-400 font-normal">· {exp.period}</span>
                    </p>
                    <p className="text-xs text-neutral-500 pt-1">{exp.description_id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleStartEditExp(exp)}
                    className="p-1.5 rounded-lg text-neutral-500 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteExperience(exp.id)}
                    className="p-1.5 rounded-lg text-neutral-500 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: EDUCATION */}
      {activeTab === 'education' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!eduIsAdding && !eduEditingId && (
              <button
                onClick={() => {
                  setEduIsAdding(true);
                  setInstitution('');
                  setDegreeId('');
                  setDegreeEn('');
                  setFieldId('');
                  setFieldEn('');
                  setEduPeriod('');
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Riwayat Pendidikan</span>
              </button>
            )}
          </div>

          {(eduIsAdding || eduEditingId) && (
            <form
              onSubmit={handleSaveEdu}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {eduEditingId ? 'Edit Pendidikan' : 'Tambah Pendidikan'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Institusi / Universitas *
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Universitas Gadjah Mada"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Periode *
                  </label>
                  <input
                    type="text"
                    required
                    value={eduPeriod}
                    onChange={(e) => setEduPeriod(e.target.value)}
                    placeholder="2016 — 2020"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Gelar / Jenjang (ID)
                  </label>
                  <input
                    type="text"
                    value={degreeId}
                    onChange={(e) => setDegreeId(e.target.value)}
                    placeholder="Sarjana Desain (S.Ds.)"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Degree (EN)
                  </label>
                  <input
                    type="text"
                    value={degreeEn}
                    onChange={(e) => setDegreeEn(e.target.value)}
                    placeholder="Bachelor of Arts in Design"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Bidang Studi (ID)
                  </label>
                  <input
                    type="text"
                    value={fieldId}
                    onChange={(e) => setFieldId(e.target.value)}
                    placeholder="Desain Komunikasi Visual"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Field of Study (EN)
                  </label>
                  <input
                    type="text"
                    value={fieldEn}
                    onChange={(e) => setFieldEn(e.target.value)}
                    placeholder="Visual Communication Design"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEduIsAdding(false);
                    setEduEditingId(null);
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
                  <span>Simpan Pendidikan</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-start justify-between gap-4 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                      {edu.degree_id} / {edu.degree_en}
                    </h4>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                      {edu.field_id}
                    </p>
                    <p className="text-xs text-neutral-500">{edu.institution} · {edu.period}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleStartEditEdu(edu)}
                    className="p-1.5 rounded-lg text-neutral-500 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteEducation(edu.id)}
                    className="p-1.5 rounded-lg text-neutral-500 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
