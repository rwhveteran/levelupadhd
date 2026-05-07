import { useState, useEffect, useRef } from 'react';
import {
  Upload, FileText, Trash2, Download, Search, Tag,
  FolderOpen, Eye, X, ChevronDown, File, AlertCircle,
  Shield, Star, Clock
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface VADocument {
  id: string;
  user_id: string;
  title: string;
  description: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  category: string;
  tags: string[];
  is_public: boolean;
  created_at: string;
}

const CATEGORIES = ['All', 'HUD-VASH', 'Medical', 'Benefits', 'Housing', 'Case Management', 'General'];

const CATEGORY_COLORS: Record<string, string> = {
  'HUD-VASH': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'Medical': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Benefits': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Housing': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'Case Management': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'General': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

export default function VAProgram() {
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [documents, setDocuments] = useState<VADocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewDoc, setViewDoc] = useState<VADocument | null>(null);
  const [viewUrl, setViewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'HUD-VASH',
    tags: '',
    is_public: false,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showUploadPanel, setShowUploadPanel] = useState(false);

  useEffect(() => {
    loadDocuments();
  }, [user]);

  const loadDocuments = async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('va_documents')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setDocuments(data);
    setLoading(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    if (!uploadForm.title) {
      setUploadForm(f => ({
        ...f,
        title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      }));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !user || !uploadForm.title.trim()) {
      setUploadError('Please provide a title and select a file.');
      return;
    }
    setUploadError('');
    setUploading(true);

    try {
      const ext = selectedFile.name.split('.').pop();
      const filePath = `${user.id}/${Date.now()}.${ext}`;

      const { error: storageError } = await supabase.storage
        .from('va-documents')
        .upload(filePath, selectedFile);

      if (storageError) throw storageError;

      const tags = uploadForm.tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);

      const { error: dbError } = await supabase
        .from('va_documents')
        .insert([{
          user_id: user.id,
          title: uploadForm.title.trim(),
          description: uploadForm.description.trim(),
          file_name: selectedFile.name,
          file_path: filePath,
          file_size: selectedFile.size,
          mime_type: selectedFile.type || 'application/pdf',
          category: uploadForm.category,
          tags,
          is_public: uploadForm.is_public,
        }]);

      if (dbError) throw dbError;

      setUploadForm({ title: '', description: '', category: 'HUD-VASH', tags: '', is_public: false });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setShowUploadPanel(false);
      await loadDocuments();
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleView = async (doc: VADocument) => {
    setViewDoc(doc);
    setViewUrl(null);
    const { data } = await supabase.storage
      .from('va-documents')
      .createSignedUrl(doc.file_path, 3600);
    if (data?.signedUrl) setViewUrl(data.signedUrl);
  };

  const handleDownload = async (doc: VADocument) => {
    const { data } = await supabase.storage
      .from('va-documents')
      .createSignedUrl(doc.file_path, 60);
    if (data?.signedUrl) {
      const a = document.createElement('a');
      a.href = data.signedUrl;
      a.download = doc.file_name;
      a.click();
    }
  };

  const handleDelete = async (doc: VADocument) => {
    if (!confirm(`Delete "${doc.title}"? This cannot be undone.`)) return;
    setDeletingId(doc.id);
    await supabase.storage.from('va-documents').remove([doc.file_path]);
    await supabase.from('va_documents').delete().eq('id', doc.id);
    setDeletingId(null);
    await loadDocuments();
  };

  const filtered = documents.filter(doc => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      doc.file_name.toLowerCase().includes(q) ||
      doc.tags.some(t => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const stats = {
    total: documents.length,
    categories: new Set(documents.map(d => d.category)).size,
    totalSize: documents.reduce((sum, d) => sum + d.file_size, 0),
  };

  return (
    <div className="min-h-screen bg-[#060f1e] text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
              <Shield className="text-cyan-400" size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">VA Program Documents</h1>
              <p className="text-gray-400 text-sm">HUD-VASH case files, benefits records, and program PDFs</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-[#0d1a2d] border border-white/10 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <FileText className="text-cyan-400" size={18} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.total}</div>
              <div className="text-xs text-gray-400">Total Documents</div>
            </div>
          </div>
          <div className="bg-[#0d1a2d] border border-white/10 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <FolderOpen className="text-amber-400" size={18} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.categories}</div>
              <div className="text-xs text-gray-400">Categories</div>
            </div>
          </div>
          <div className="bg-[#0d1a2d] border border-white/10 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Star className="text-green-400" size={18} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{formatBytes(stats.totalSize)}</div>
              <div className="text-xs text-gray-400">Total Storage</div>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search documents, tags, descriptions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#0d1a2d] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowUploadPanel(!showUploadPanel)}
            className="flex items-center gap-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <Upload size={16} />
            Upload Document
            <ChevronDown size={14} className={`transition-transform ${showUploadPanel ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Upload Panel */}
        {showUploadPanel && (
          <div className="bg-[#0d1a2d] border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <Upload size={16} className="text-cyan-400" />
              Upload New Document
            </h3>

            {uploadError && (
              <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2.5 mb-4 text-sm">
                <AlertCircle size={14} />
                {uploadError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Document Title *</label>
                <input
                  type="text"
                  value={uploadForm.title}
                  onChange={e => setUploadForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. HUD-VASH Lease Agreement 2024"
                  className="w-full bg-[#060f1e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Category</label>
                <select
                  value={uploadForm.category}
                  onChange={e => setUploadForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full bg-[#060f1e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                >
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-gray-400 mb-1.5">Description</label>
                <input
                  type="text"
                  value={uploadForm.description}
                  onChange={e => setUploadForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Brief description of the document..."
                  className="w-full bg-[#060f1e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={uploadForm.tags}
                  onChange={e => setUploadForm(f => ({ ...f, tags: e.target.value }))}
                  placeholder="lease, 2024, housing"
                  className="w-full bg-[#060f1e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>
              <div className="flex items-center gap-3 pt-5">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={uploadForm.is_public}
                    onChange={e => setUploadForm(f => ({ ...f, is_public: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:bg-cyan-500/50 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                  <span className="ml-2 text-sm text-gray-400">Shared document</span>
                </label>
              </div>
            </div>

            <div
              className={`border-2 border-dashed rounded-xl p-6 mb-4 text-center cursor-pointer transition-colors ${
                selectedFile
                  ? 'border-cyan-500/50 bg-cyan-500/5'
                  : 'border-white/10 hover:border-white/20'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                className="hidden"
                onChange={handleFileSelect}
              />
              {selectedFile ? (
                <div className="flex items-center justify-center gap-3">
                  <File className="text-cyan-400" size={20} />
                  <div className="text-left">
                    <div className="text-sm font-medium text-white">{selectedFile.name}</div>
                    <div className="text-xs text-gray-400">{formatBytes(selectedFile.size)}</div>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); setSelectedFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                    className="ml-2 text-gray-500 hover:text-gray-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div>
                  <Upload className="mx-auto mb-2 text-gray-500" size={24} />
                  <p className="text-sm text-gray-400">Click to select a file</p>
                  <p className="text-xs text-gray-600 mt-1">PDF, DOC, DOCX, PNG, JPG up to 50MB</p>
                </div>
              )}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => { setShowUploadPanel(false); setUploadError(''); }}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading || !selectedFile}
                className="flex items-center gap-2 bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-40 disabled:cursor-not-allowed border border-cyan-500/30 text-cyan-400 px-5 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {uploading ? (
                  <div className="w-4 h-4 border border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                {uploading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                activeCategory === cat
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
              {cat !== 'All' && (
                <span className="ml-1.5 text-gray-500">
                  {documents.filter(d => d.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Document List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#0d1a2d] border border-white/10 rounded-2xl p-16 text-center">
            <FolderOpen className="mx-auto mb-4 text-gray-600" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchQuery || activeCategory !== 'All' ? 'No documents found' : 'No documents yet'}
            </h3>
            <p className="text-sm text-gray-500">
              {searchQuery || activeCategory !== 'All'
                ? 'Try adjusting your search or category filter'
                : 'Upload your first VA program document to get started'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(doc => (
              <div
                key={doc.id}
                className="bg-[#0d1a2d] border border-white/10 hover:border-white/20 rounded-xl p-4 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="text-cyan-400" size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <h3 className="text-sm font-semibold text-white truncate">{doc.title}</h3>
                        {doc.description && (
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{doc.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-xs px-2 py-0.5 rounded-md border ${CATEGORY_COLORS[doc.category] || CATEGORY_COLORS['General']}`}>
                          {doc.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock size={11} />
                        {formatDate(doc.created_at)}
                      </span>
                      <span className="text-xs text-gray-500">{formatBytes(doc.file_size)}</span>
                      <span className="text-xs text-gray-600 truncate max-w-[180px]">{doc.file_name}</span>
                      {doc.tags.length > 0 && (
                        <div className="flex items-center gap-1">
                          <Tag size={10} className="text-gray-500" />
                          {doc.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                          {doc.tags.length > 3 && (
                            <span className="text-xs text-gray-600">+{doc.tags.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleView(doc)}
                      title="View"
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={() => handleDownload(doc)}
                      title="Download"
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Download size={15} />
                    </button>
                    {doc.user_id === user?.id && (
                      <button
                        onClick={() => handleDelete(doc)}
                        title="Delete"
                        disabled={deletingId === doc.id}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-40"
                      >
                        {deletingId === doc.id
                          ? <div className="w-3.5 h-3.5 border border-red-400/40 border-t-red-400 rounded-full animate-spin" />
                          : <Trash2 size={15} />
                        }
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document Viewer Modal */}
      {viewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0d1a2d] border border-white/10 rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="text-cyan-400 flex-shrink-0" size={18} />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">{viewDoc.title}</h3>
                  <p className="text-xs text-gray-400">{viewDoc.file_name} · {formatBytes(viewDoc.file_size)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => handleDownload(viewDoc)}
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Download size={13} />
                  Download
                </button>
                <button
                  onClick={() => { setViewDoc(null); setViewUrl(null); }}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden rounded-b-2xl">
              {!viewUrl ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-6 h-6 border border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                </div>
              ) : viewDoc.mime_type === 'application/pdf' || viewDoc.file_name.endsWith('.pdf') ? (
                <iframe
                  src={viewUrl}
                  className="w-full h-full"
                  title={viewDoc.title}
                />
              ) : viewDoc.mime_type.startsWith('image/') ? (
                <div className="flex items-center justify-center h-full p-4">
                  <img src={viewUrl} alt={viewDoc.title} className="max-w-full max-h-full object-contain rounded-lg" />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <File className="text-gray-500" size={48} />
                  <p className="text-gray-400 text-sm">Preview not available for this file type</p>
                  <button
                    onClick={() => handleDownload(viewDoc)}
                    className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 px-4 py-2 rounded-lg transition-colors"
                  >
                    <Download size={14} />
                    Download to view
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
