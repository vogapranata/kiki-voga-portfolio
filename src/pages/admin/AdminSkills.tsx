import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Sparkles, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SkillCapability, SkillTool } from '../../types';

export const AdminSkills: React.FC<{ initialTab?: 'capabilities' | 'tools' }> = ({ initialTab = 'capabilities' }) => {
  const {
    skillCapabilities,
    addCapability,
    updateCapability,
    deleteCapability,
    skillTools,
    addTool,
    updateTool,
    deleteTool,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'capabilities' | 'tools'>(initialTab);

  // Capability form
  const [capEditingId, setCapEditingId] = useState<string | null>(null);
  const [capIsAdding, setCapIsAdding] = useState(false);
  const [capNameId, setCapNameId] = useState('');
  const [capNameEn, setCapNameEn] = useState('');
  const [capCategory, setCapCategory] = useState<SkillCapability['category']>('Design');
  const [capProficiency, setCapProficiency] = useState(90);

  // Tool form
  const [toolEditingId, setToolEditingId] = useState<string | null>(null);
  const [toolIsAdding, setToolIsAdding] = useState(false);
  const [toolName, setToolName] = useState('');
  const [toolCategory, setToolCategory] = useState<SkillTool['category']>('Design');

  // Capability handlers
  const handleStartEditCap = (cap: SkillCapability) => {
    setCapEditingId(cap.id);
    setCapNameId(cap.name_id);
    setCapNameEn(cap.name_en);
    setCapCategory(cap.category);
    setCapProficiency(cap.proficiency || 90);
    setCapIsAdding(false);
  };

  const handleSaveCap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!capNameId.trim()) return;

    const payload = {
      name_id: capNameId,
      name_en: capNameEn || capNameId,
      category: capCategory,
      proficiency: Number(capProficiency),
      sort_order: skillCapabilities.length + 1,
    };

    if (capEditingId) {
      updateCapability(capEditingId, payload);
      setCapEditingId(null);
    } else {
      addCapability(payload);
      setCapIsAdding(false);
    }

    setCapNameId('');
    setCapNameEn('');
  };

  // Tool handlers
  const handleStartEditTool = (tool: SkillTool) => {
    setToolEditingId(tool.id);
    setToolName(tool.name);
    setToolCategory(tool.category || 'Design');
    setToolIsAdding(false);
  };

  const handleSaveTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toolName.trim()) return;

    const payload = {
      name: toolName,
      category: toolCategory,
      sort_order: skillTools.length + 1,
    };

    if (toolEditingId) {
      updateTool(toolEditingId, payload);
      setToolEditingId(null);
    } else {
      addTool(payload);
      setToolIsAdding(false);
    }

    setToolName('');
  };

  return (
    <div id="admin-skills-view" className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Keahlian & Perangkat Lunak
          </h1>
          <p className="text-xs text-neutral-500">
            Pemisahan yang ketat antara keahlian profesional (Capabilities) dan aplikasi kerja (Software Tools).
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 p-1 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <button
            onClick={() => setActiveTab('capabilities')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'capabilities'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Capabilities ({skillCapabilities.length})
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'tools'
                ? 'bg-blue-600 text-white'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            Software Tools ({skillTools.length})
          </button>
        </div>
      </div>

      {/* TAB 1: CAPABILITIES */}
      {activeTab === 'capabilities' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!capIsAdding && !capEditingId && (
              <button
                onClick={() => {
                  setCapIsAdding(true);
                  setCapNameId('');
                  setCapNameEn('');
                  setCapProficiency(90);
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Keahlian</span>
              </button>
            )}
          </div>

          {(capIsAdding || capEditingId) && (
            <form
              onSubmit={handleSaveCap}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {capEditingId ? 'Edit Keahlian' : 'Tambah Keahlian Baru'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Nama Keahlian (ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={capNameId}
                    onChange={(e) => setCapNameId(e.target.value)}
                    placeholder="Desain Identitas Brand"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Name (EN) *
                  </label>
                  <input
                    type="text"
                    required
                    value={capNameEn}
                    onChange={(e) => setCapNameEn(e.target.value)}
                    placeholder="Brand Identity Design"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Kategori Disiplin
                  </label>
                  <select
                    value={capCategory}
                    onChange={(e) => setCapCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  >
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Digital & Web">Digital & Web</option>
                    <option value="Content">Content</option>
                    <option value="Strategy">Strategy</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Tingkat Kemahiran ({capProficiency}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={capProficiency}
                  onChange={(e) => setCapProficiency(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCapIsAdding(false);
                    setCapEditingId(null);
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
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCapabilities.map((cap) => (
              <div
                key={cap.id}
                className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2 relative shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-900 dark:text-white">
                    {cap.name_id}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleStartEditCap(cap)}
                      className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-blue-600"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteCapability(cap.id)}
                      className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/50 text-neutral-500 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-neutral-500">
                  <span>{cap.category}</span>
                  <span>{cap.proficiency}%</span>
                </div>
                {cap.proficiency && (
                  <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: `${cap.proficiency}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: TOOLS */}
      {activeTab === 'tools' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            {!toolIsAdding && !toolEditingId && (
              <button
                onClick={() => {
                  setToolIsAdding(true);
                  setToolName('');
                }}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Software Tool</span>
              </button>
            )}
          </div>

          {(toolIsAdding || toolEditingId) && (
            <form
              onSubmit={handleSaveTool}
              className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
            >
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {toolEditingId ? 'Edit Tool' : 'Tambah Tool Baru'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Nama Aplikasi / Tools *
                  </label>
                  <input
                    type="text"
                    required
                    value={toolName}
                    onChange={(e) => setToolName(e.target.value)}
                    placeholder="Adobe Illustrator, Figma, Visual Studio Code..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                    Kategori Tool
                  </label>
                  <select
                    value={toolCategory}
                    onChange={(e) => setToolCategory(e.target.value as SkillTool['category'])}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
                  >
                    <option value="Design">Design</option>
                    <option value="Motion & Video">Motion & Video</option>
                    <option value="Development">Development</option>
                    <option value="Marketing & Analytics">Marketing & Analytics</option>
                    <option value="Productivity">Productivity</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setToolIsAdding(false);
                    setToolEditingId(null);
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
                  <span>Simpan Tool</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {skillTools.map((tool) => (
              <div
                key={tool.id}
                className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between shadow-xs"
              >
                <div>
                  <p className="text-xs font-bold text-neutral-900 dark:text-white">
                    {tool.name}
                  </p>
                  <p className="text-[10px] text-neutral-500">{tool.category}</p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleStartEditTool(tool)}
                    className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-blue-600"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteTool(tool.id)}
                    className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/50 text-neutral-500 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
