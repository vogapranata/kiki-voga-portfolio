import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Copy,
  Trash2,
  Edit,
  Eye,
  Star,
  CheckCircle,
  XCircle,
  ArrowUpDown,
  MoveUp,
  MoveDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Project } from '../../types';

interface AdminProjectsProps {
  onNewProject: () => void;
  onEditProject: (id: string) => void;
  onPreviewProject: (slug: string) => void;
}

export const AdminProjects: React.FC<AdminProjectsProps> = ({
  onNewProject,
  onEditProject,
  onPreviewProject,
}) => {
  const {
    projects,
    categories,
    updateProject,
    deleteProject,
    duplicateProject,
    reorderProjects,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (selectedCat !== 'all' && p.category_id !== selectedCat) return false;
    if (selectedStatus === 'published' && !p.published) return false;
    if (selectedStatus === 'draft' && p.published) return false;
    if (selectedStatus === 'featured' && !p.featured) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.title_id.toLowerCase().includes(q) ||
        p.title_en.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const newArr = [...projects];
    const temp = newArr[index];
    newArr[index] = newArr[targetIndex];
    newArr[targetIndex] = temp;

    reorderProjects(newArr.map((p) => p.id));
  };

  return (
    <div id="admin-projects-view" className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Kelola Proyek & Studi Kasus
          </h1>
          <p className="text-xs text-neutral-500">
            Total {projects.length} proyek terdaftar dalam database
          </p>
        </div>

        <button
          onClick={onNewProject}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Proyek Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul proyek, klien, slug..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name_id}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="published">Hanya Published</option>
            <option value="draft">Hanya Draft</option>
            <option value="featured">Hanya Featured</option>
          </select>
        </div>
      </div>

      {/* Projects Table / List */}
      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 dark:bg-neutral-800/60 text-neutral-500 font-accent uppercase border-b border-neutral-200 dark:border-neutral-800">
              <tr>
                <th className="py-3.5 px-4 font-bold">Urutan</th>
                <th className="py-3.5 px-4 font-bold">Proyek</th>
                <th className="py-3.5 px-4 font-bold">Kategori</th>
                <th className="py-3.5 px-4 font-bold">Klien & Tahun</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold">Featured</th>
                <th className="py-3.5 px-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 font-medium">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-neutral-500">
                    Tidak ada proyek yang cocok dengan kriteria filter.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p, idx) => (
                  <tr
                    key={p.id}
                    className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors"
                  >
                    {/* Sort Order Controls */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <button
                          disabled={idx === 0}
                          onClick={() => handleMove(idx, 'up')}
                          className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-700 disabled:opacity-30"
                          title="Geser ke atas"
                        >
                          <MoveUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={idx === filteredProjects.length - 1}
                          onClick={() => handleMove(idx, 'down')}
                          className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-700 disabled:opacity-30"
                          title="Geser ke bawah"
                        >
                          <MoveDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* Project Title & Thumb */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 border border-neutral-200 dark:border-neutral-700">
                          <img
                            src={p.thumbnail_image || p.cover_image}
                            alt={p.title_en}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-900 dark:text-white">
                            {p.title_id || p.title_en}
                          </p>
                          <p className="text-[11px] text-neutral-500">/{p.slug}</p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                        {p.category_name || 'Design'}
                      </span>
                    </td>

                    {/* Client & Year */}
                    <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                      <p className="font-bold text-neutral-900 dark:text-white">{p.client}</p>
                      <p className="text-[11px]">{p.year}</p>
                    </td>

                    {/* Publish toggle */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => updateProject(p.id, { published: !p.published, status: !p.published ? 'published' : 'draft' })}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-colors ${
                          p.published
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {p.published ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>{p.published ? 'Published' : 'Draft'}</span>
                      </button>
                    </td>

                    {/* Featured toggle */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => updateProject(p.id, { featured: !p.featured })}
                        className={`p-1.5 rounded-lg transition-colors ${
                          p.featured
                            ? 'text-purple-600 bg-purple-50 dark:bg-purple-950/50'
                            : 'text-neutral-400 hover:text-neutral-600'
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`w-4 h-4 ${p.featured ? 'fill-purple-600' : ''}`} />
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onPreviewProject(p.slug)}
                          className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900"
                          title="Lihat Pratinjau Publik"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => duplicateProject(p.id)}
                          className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900"
                          title="Duplikasi Proyek"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditProject(p.id)}
                          className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors"
                          title="Edit Proyek"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(p.id)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                          title="Hapus Proyek"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 max-w-sm w-full border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              Hapus Proyek Ini?
            </h3>
            <p className="text-xs text-neutral-500">
              Tindakan ini akan menghapus proyek dan seluruh data studi kasus terkait dari database.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  deleteProject(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
              >
                Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
