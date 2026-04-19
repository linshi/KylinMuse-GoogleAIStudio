import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Image as ImageIcon, 
  Lock,
  Settings,
  Database,
  ShoppingBag,
  Sparkles,
  BookOpen,
  Play,
  Clock,
  User,
  Calendar,
  MapPin,
  FileText,
  DollarSign,
  Tag
} from 'lucide-react';
import { Product, Service, BlogPost, VideoFeature } from '../types';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  services: Service[];
  onUpdateServices: (services: Service[]) => void;
  blogPosts: BlogPost[];
  onUpdateBlogPosts: (posts: BlogPost[]) => void;
  videos: VideoFeature[];
  onUpdateVideos: (videos: VideoFeature[]) => void;
  onResetToDefaults: () => void;
}

type TabType = 'products' | 'services' | 'journal' | 'visuals';

// Optimization: Tiny Thumbnail Helper for Admin
const getAdminThumb = (url: string) => {
  if (url.includes('unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?auto=format&fit=crop&q=60&w=100`;
  }
  return url;
};

export const AdminPortal: React.FC<AdminPortalProps> = ({ 
  isOpen, 
  onClose, 
  products, 
  onUpdateProducts,
  services,
  onUpdateServices,
  blogPosts,
  onUpdateBlogPosts,
  videos,
  onUpdateVideos,
  onResetToDefaults
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('products');
  const [authError, setAuthError] = useState(false);

  // Editing states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingVideo, setEditingVideo] = useState<VideoFeature | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'muse2026') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-6 lg:p-12 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative w-full max-w-7xl h-full bg-[#f8f9fa] flex flex-col shadow-2xl border border-black/10 overflow-hidden"
      >
        {/* Efficiency Header */}
        <div className="bg-white border-b border-black/5 px-8 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-10">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded">
                <Settings className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-black">Sanctuary Curator v2.0</h2>
            </div>

            {isAuthenticated && (
              <nav className="flex items-center space-x-1 bg-gray-100 p-1 rounded">
                <MiniTab active={activeTab === 'products'} onClick={() => setActiveTab('products')} label="Products" icon={<ShoppingBag className="h-3 w-3" />} />
                <MiniTab active={activeTab === 'services'} onClick={() => setActiveTab('services')} label="Rituals" icon={<Sparkles className="h-3 w-3" />} />
                <MiniTab active={activeTab === 'journal'} onClick={() => setActiveTab('journal')} label="Journal" icon={<BookOpen className="h-3 w-3" />} />
                <MiniTab active={activeTab === 'visuals'} onClick={() => setActiveTab('visuals')} label="Visuals" icon={<Play className="h-3 w-3" />} />
              </nav>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <button 
                onClick={onResetToDefaults}
                className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors flex items-center space-x-2"
              >
                <Database className="h-3 w-3" />
                <span>Reset Origin</span>
              </button>
            )}
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded transition-colors text-black">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white/50">
          {!isAuthenticated ? (
            <div className="h-full flex items-center justify-center">
              <div className="w-full max-w-xs space-y-8 p-12 bg-white shadow-sm border border-black/5 rounded-lg text-center">
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300">Authentication Required</div>
                  <h3 className="text-xl font-serif">Registry Key</h3>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                  <input 
                    autoFocus
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-50 border border-black/10 p-4 text-center text-sm outline-none focus:border-black transition-all"
                  />
                  <button className="w-full bg-black text-white p-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gray-800 transition-all">
                    Authorize Entry
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col">
              <div className="p-8 space-y-10">
                {/* --- CONTENT AREA --- */}
                {activeTab === 'products' && (
                  <DataGrid 
                    title="Artifact Registry"
                    count={products.length}
                    onAdd={() => setEditingProduct({ id: `p${Date.now()}`, name: '', price: 0, currency: 'USD', description: '', image: '', category: 'crystal', features: [] })}
                    columns={['Visual', 'Identification', 'Category', 'Exchange', 'Actions']}
                  >
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                        <td className="py-4 pl-4 shrink-0">
                          <img src={getAdminThumb(p.image)} className="w-12 h-12 object-cover rounded bg-gray-100 border border-black/5" loading="lazy" />
                        </td>
                        <td className="py-4 font-serif text-sm italic">{p.name}</td>
                        <td className="py-4 text-[10px] uppercase font-bold tracking-widest text-[#5a7d8c]">{p.category}</td>
                        <td className="py-4 font-mono text-xs">${p.price}</td>
                        <td className="py-4 pr-4">
                          <ActionButtons onEdit={() => setEditingProduct(p)} onDelete={() => { if(window.confirm('Delete artifact?')) onUpdateProducts(products.filter(x => x.id !== p.id)) }} />
                        </td>
                      </tr>
                    ))}
                  </DataGrid>
                )}

                {activeTab === 'services' && (
                  <DataGrid 
                    title="Ritual Architecture"
                    count={services.length}
                    onAdd={() => setEditingService({ id: `s${Date.now()}`, name: '', duration: 60, price: 0, description: '', image: '', location: 'Williamsburg, VA' })}
                    columns={['Visual', 'Ritual', 'Duration', 'Exchange', 'Actions']}
                  >
                    {services.map(s => (
                      <tr key={s.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                        <td className="py-4 pl-4 shrink-0">
                          <img src={getAdminThumb(s.image)} className="w-12 h-12 object-cover rounded bg-gray-100 border border-black/5" loading="lazy" />
                        </td>
                        <td className="py-4 font-serif text-sm italic">{s.name}</td>
                        <td className="py-4 font-mono text-xs">{s.duration} MIN</td>
                        <td className="py-4 font-mono text-xs">${s.price}</td>
                        <td className="py-4 pr-4">
                          <ActionButtons onEdit={() => setEditingService(s)} onDelete={() => { if(window.confirm('Delete ritual?')) onUpdateServices(services.filter(x => x.id !== s.id)) }} />
                        </td>
                      </tr>
                    ))}
                  </DataGrid>
                )}

                {activeTab === 'journal' && (
                  <DataGrid 
                    title="Editorial Archive"
                    count={blogPosts.length}
                    onAdd={() => setEditingPost({ id: `b${Date.now()}`, title: '', excerpt: '', coverImage: '', date: new Date().toLocaleDateString(), author: 'Sanctuary Team' })}
                    columns={['Visual', 'Title', 'Date', 'Author', 'Actions']}
                  >
                    {blogPosts.map(p => (
                      <tr key={p.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                        <td className="py-4 pl-4 shrink-0">
                          <img src={getAdminThumb(p.coverImage)} className="w-12 h-12 object-cover rounded bg-gray-100 border border-black/5" loading="lazy" />
                        </td>
                        <td className="py-4 font-serif text-sm italic line-clamp-1">{p.title}</td>
                        <td className="py-4 font-mono text-xs uppercase">{p.date}</td>
                        <td className="py-4 text-[10px] font-bold tracking-widest text-[#3a4a35] uppercase">{p.author}</td>
                        <td className="py-4 pr-4">
                          <ActionButtons onEdit={() => setEditingPost(p)} onDelete={() => { if(window.confirm('Delete journal?')) onUpdateBlogPosts(blogPosts.filter(x => x.id !== p.id)) }} />
                        </td>
                      </tr>
                    ))}
                  </DataGrid>
                )}

                {activeTab === 'visuals' && (
                  <DataGrid 
                    title="Gallery Source"
                    count={videos.length}
                    onAdd={() => setEditingVideo({ id: `v${Date.now()}`, title: '', url: '', thumbnail: '' })}
                    columns={['Visual', 'Identification', 'Source ID', 'Actions']}
                  >
                    {videos.map(v => (
                      <tr key={v.id} className="border-b border-black/5 hover:bg-black/[0.02] transition-colors group">
                        <td className="py-4 pl-4 shrink-0">
                          <img src={getAdminThumb(v.thumbnail)} className="w-12 h-12 object-cover rounded bg-gray-100 border border-black/5" loading="lazy" />
                        </td>
                        <td className="py-4 font-serif text-sm italic">{v.title}</td>
                        <td className="py-4 font-mono text-[9px] text-gray-400 truncate max-w-[150px]">{v.url}</td>
                        <td className="py-4 pr-4">
                          <ActionButtons onEdit={() => setEditingVideo(v)} onDelete={() => { if(window.confirm('Delete visual?')) onUpdateVideos(videos.filter(x => x.id !== v.id)) }} />
                        </td>
                      </tr>
                    ))}
                  </DataGrid>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* COMPACT EDIT MODALS */}
      <AnimatePresence>
        {(editingProduct || editingService || editingPost || editingVideo) && (
          <div className="fixed inset-0 z-[250] flex items-end md:items-center justify-center p-0 md:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setEditingProduct(null); setEditingService(null); setEditingPost(null); setEditingVideo(null); }} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.div 
              initial={{ y: 100, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              exit={{ y: 100, opacity: 0 }} 
              className="relative w-full max-w-xl bg-white shadow-2xl overflow-hidden border border-black/10 md:rounded-lg"
            >
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editingProduct) {
                    onUpdateProducts(products.find(x => x.id === editingProduct.id) ? products.map(x => x.id === editingProduct.id ? editingProduct : x) : [...products, editingProduct]);
                    setEditingProduct(null);
                  } else if (editingService) {
                    onUpdateServices(services.find(x => x.id === editingService.id) ? services.map(x => x.id === editingService.id ? editingService : x) : [...services, editingService]);
                    setEditingService(null);
                  } else if (editingPost) {
                    onUpdateBlogPosts(blogPosts.find(x => x.id === editingPost.id) ? blogPosts.map(x => x.id === editingPost.id ? editingPost : x) : [...blogPosts, editingPost]);
                    setEditingPost(null);
                  } else if (editingVideo) {
                    onUpdateVideos(videos.find(x => x.id === editingVideo.id) ? videos.map(x => x.id === editingVideo.id ? editingVideo : x) : [...videos, editingVideo]);
                    setEditingVideo(null);
                  }
                }}
              >
                <div className="px-8 py-4 border-b border-black/5 bg-gray-50 flex justify-between items-center">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.4em]">Modification Context</h4>
                  <button type="button" onClick={() => { setEditingProduct(null); setEditingService(null); setEditingPost(null); setEditingVideo(null); }} className="text-gray-400 hover:text-black transition-colors"><X className="h-4 w-4" /></button>
                </div>

                <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  {editingProduct && (
                    <>
                      <SmallInput label="Artifact Name" value={editingProduct.name} onChange={v => setEditingProduct({...editingProduct, name: v})} />
                      <div className="grid grid-cols-2 gap-4">
                        <SmallInput label="Exchange ($)" type="number" value={editingProduct.price} onChange={v => setEditingProduct({...editingProduct, price: parseFloat(v)})} />
                        <SmallSelect label="Category" value={editingProduct.category} onChange={v => setEditingProduct({...editingProduct, category: v as any})} options={[{v:'crystal', l: 'Crystal'}, {v: 'frequency', l:'Frequency'}, {v: 'bowl', l:'Bowl'}]} />
                      </div>
                      <SmallInput label="Image Portal" value={editingProduct.image} onChange={v => setEditingProduct({...editingProduct, image: v})} />
                      <SmallTextarea label="Frequency Profile" value={editingProduct.description} onChange={v => setEditingProduct({...editingProduct, description: v})} />
                    </>
                  )}
                  {editingService && (
                    <>
                      <SmallInput label="Ritual Name" value={editingService.name} onChange={v => setEditingService({...editingService, name: v})} />
                      <div className="grid grid-cols-2 gap-4">
                        <SmallInput label="Duration" type="number" value={editingService.duration} onChange={v => setEditingService({...editingService, duration: parseInt(v)})} />
                        <SmallInput label="Price" type="number" value={editingService.price} onChange={v => setEditingService({...editingService, price: parseFloat(v)})} />
                      </div>
                      <SmallInput label="Image Source" value={editingService.image} onChange={v => setEditingService({...editingService, image: v})} />
                      <SmallTextarea label="Ritual Description" value={editingService.description} onChange={v => setEditingService({...editingService, description: v})} />
                    </>
                  )}
                  {editingPost && (
                    <>
                      <SmallInput label="Editorial Title" value={editingPost.title} onChange={v => setEditingPost({...editingPost, title: v})} />
                      <div className="grid grid-cols-2 gap-4">
                        <SmallInput label="Date" value={editingPost.date} onChange={v => setEditingPost({...editingPost, date: v})} />
                        <SmallInput label="Author" value={editingPost.author} onChange={v => setEditingPost({...editingPost, author: v})} />
                      </div>
                      <SmallInput label="Cover Visual" value={editingPost.coverImage} onChange={v => setEditingPost({...editingPost, coverImage: v})} />
                      <SmallTextarea label="Essence/Excerpt" value={editingPost.excerpt} onChange={v => setEditingPost({...editingPost, excerpt: v})} />
                    </>
                  )}
                  {editingVideo && (
                    <>
                      <SmallInput label="Visual Identification" value={editingVideo.title} onChange={v => setEditingVideo({...editingVideo, title: v})} />
                      <SmallInput label="MP4 Source URL" value={editingVideo.url} onChange={v => setEditingVideo({...editingVideo, url: v})} />
                      <SmallInput label="Poster/Thumbnail" value={editingVideo.thumbnail} onChange={v => setEditingVideo({...editingVideo, thumbnail: v})} />
                    </>
                  )}
                </div>

                <div className="p-8 border-t border-black/5 bg-gray-50 flex space-x-3">
                  <button type="submit" className="flex-1 bg-black text-white p-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gray-800 transition-all">Write To Aether</button>
                  <button type="button" onClick={() => { setEditingProduct(null); setEditingService(null); setEditingPost(null); setEditingVideo(null); }} className="px-6 border border-black/10 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white transition-all">Abort</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- MINI COMPONENTS ---

const MiniTab = ({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon: React.ReactNode }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 rounded transition-all ${active ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-black hover:bg-white/50'}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const DataGrid = ({ title, count, onAdd, columns, children }: { title: string, count: number, onAdd: () => void, columns: string[], children: React.ReactNode }) => (
  <div className="space-y-6">
    <div className="flex justify-between items-end border-b border-black/10 pb-4">
      <div className="flex items-baseline space-x-4">
        <h3 className="text-2xl font-serif">{title}</h3>
        <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{count} ENTITIES REGISTERED</span>
      </div>
      <button 
        onClick={onAdd}
        className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-all flex items-center space-x-2"
      >
        <Plus className="h-3 w-3" />
        <span>New Entry</span>
      </button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-black text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {columns.map(c => <th key={c} className="pb-4 font-normal italic first:pl-4 last:pr-4">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
  </div>
);

const ActionButtons = ({ onEdit, onDelete }: { onEdit: () => void, onDelete: () => void }) => (
  <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
    <button onClick={onEdit} className="p-2 hover:bg-[#3a4a35] hover:text-white rounded transition-colors text-gray-400"><Edit3 className="h-4 w-4" /></button>
    <button onClick={onDelete} className="p-2 hover:bg-red-600 hover:text-white rounded transition-colors text-gray-400"><Trash2 className="h-4 w-4" /></button>
  </div>
);

const SmallInput = ({ label, value, onChange, type = 'text' }: { label: string, value: string | number, onChange: (v: string) => void, type?: string }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 pl-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-black/10 p-3 text-sm outline-none focus:border-black transition-all rounded"
    />
  </div>
);

const SmallTextarea = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 pl-1">{label}</label>
    <textarea 
      rows={3}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-black/10 p-3 text-sm outline-none focus:border-black transition-all resize-none rounded"
    />
  </div>
);

const SmallSelect = ({ label, value, onChange, options }: { label: string, value: string, onChange: (v: string) => void, options: { v: string, l: string }[] }) => (
  <div className="space-y-2">
    <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 pl-1">{label}</label>
    <select 
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-black/10 p-3 text-sm outline-none focus:border-black appearance-none cursor-pointer rounded"
    >
      {options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </div>
);
