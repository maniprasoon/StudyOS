import { motion } from "motion/react";
import { Search, Link as LinkIcon, BookOpen, FileText, Bookmark, Eye, Plus, X, Maximize2, Minimize2, Save } from "lucide-react";
import { useState, useEffect } from "react";

export function Library() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewLink, setPreviewLink] = useState<string | null>(null);
  
  const [libraryItems, setLibraryItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [uploadData, setUploadData] = useState({ title: "", cloud_link: "" });
  const [uploading, setUploading] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [previewId, setPreviewId] = useState<number | null>(null);
  const [bookmarkPage, setBookmarkPage] = useState("");

  useEffect(() => {
    fetchLibrary();
  }, []);

  const fetchLibrary = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/library/", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (res.ok) {
        const data = await res.json();
        setLibraryItems(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!uploadData.title || !uploadData.cloud_link) return;
    setUploading(true);
    try {
      const res = await fetch("http://localhost:8000/api/library/", {
        method: "POST",
        headers: { 
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: uploadData.title,
          cloud_link: uploadData.cloud_link,
          cover_photo_url: "from-blue-400 to-indigo-600" // Mock cover
        })
      });
      if (res.ok) {
        setShowUploadModal(false);
        setUploadData({ title: "", cloud_link: "" });
        fetchLibrary();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const toggleSave = async (id: number, is_saved: boolean) => {
    try {
      await fetch(`http://localhost:8000/api/library/${id}`, {
        method: "PUT",
        headers: { 
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ is_saved: !is_saved })
      });
      fetchLibrary();
    } catch (err) {
      console.error(err);
    }
  };

  const markOpened = async (id: number, link: string, bookmark: string | null) => {
    setPreviewLink(link);
    setPreviewId(id);
    setBookmarkPage(bookmark || "");
    try {
      await fetch(`http://localhost:8000/api/library/${id}`, {
        method: "PUT",
        headers: { 
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ last_opened: new Date().toISOString() })
      });
      fetchLibrary();
    } catch (err) {
      console.error(err);
    }
  };

  const saveBookmark = async () => {
    if (!previewId) return;
    try {
      await fetch(`http://localhost:8000/api/library/${previewId}`, {
        method: "PUT",
        headers: { 
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ bookmark_page: bookmarkPage })
      });
      fetchLibrary();
    } catch (err) {
      console.error(err);
    }
  };

  // Derive categories for filter
  const categories = ["All", "Saved", ...Array.from(new Set(libraryItems.map(item => item.category)))];
  
  const filteredItems = libraryItems.filter(item => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Saved") return item.is_saved;
    return item.category === activeFilter;
  });

  const recentlyOpened = [...libraryItems]
    .filter(i => i.last_opened)
    .sort((a, b) => new Date(b.last_opened).getTime() - new Date(a.last_opened).getTime())
    .slice(0, 3);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl">Library</h1>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowUploadModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg flex items-center gap-2"
          >
            <LinkIcon className="w-5 h-5" />
            Upload via Cloud Link
          </motion.button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search library..."
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as string)}
              className={`px-4 py-2 rounded-xl text-sm transition-all whitespace-nowrap ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="col-span-3 space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <h3 className="mb-4">Quick Navigation</h3>
            <div className="space-y-2">
              <button onClick={() => setActiveFilter("All")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-purple-50 text-sm transition-colors">All Items</button>
              <button onClick={() => setActiveFilter("Saved")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-purple-50 text-sm transition-colors flex items-center justify-between">
                Saved Books <Bookmark className="w-4 h-4 text-purple-500" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <h3 className="mb-4 text-sm">Recently Opened</h3>
            {recentlyOpened.length === 0 ? (
              <p className="text-xs text-gray-400">No recent items</p>
            ) : (
              <div className="space-y-3">
                {recentlyOpened.map((item, idx) => (
                  <div key={idx} className="pb-3 border-b border-gray-100 last:border-0 cursor-pointer" onClick={() => markOpened(item.id, item.cloud_link, item.bookmark_page)}>
                    <div className="text-sm mb-1 hover:text-purple-600">{item.title}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-500">{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="col-span-9">
          {loading ? (
            <div className="flex justify-center p-20"><div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div></div>
          ) : filteredItems.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20">
                <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-xl mb-2">No books found</h3>
                <p className="text-gray-500 mb-6">Upload a public cloud link to add a book to your library.</p>
                <button onClick={() => setShowUploadModal(true)} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg">
                  Upload Book Link
                </button>
             </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {filteredItems.map((book, index) => (
                <motion.div
                  key={book.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 15px 30px -8px rgba(147, 51, 234, 0.3)",
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 cursor-pointer group"
                >
                  {/* Book Cover */}
                  <div className={`w-full h-48 bg-gradient-to-br ${book.cover_photo_url || 'from-purple-400 to-purple-600'} rounded-xl mb-4 flex items-center justify-center shadow-lg relative overflow-hidden`}>
                    <FileText className="w-16 h-16 text-white opacity-50" />
                    {book.is_saved && (
                      <div className="absolute top-3 right-3">
                        <Bookmark className="w-5 h-5 text-white fill-white" />
                      </div>
                    )}
                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button onClick={(e) => { e.stopPropagation(); markOpened(book.id, book.cloud_link, book.bookmark_page); }} className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100">
                        <Eye className="w-5 h-5 text-gray-700" />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); toggleSave(book.id, book.is_saved); }} className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100">
                        <Bookmark className={`w-5 h-5 ${book.is_saved ? 'text-purple-600 fill-purple-600' : 'text-gray-700'}`} />
                      </button>
                    </div>
                  </div>

                  {/* Book Info */}
                  <h3 className="text-sm mb-1 leading-tight line-clamp-2" title={book.title}>{book.title}</h3>

                  {/* Tags */}
                  <div className="flex gap-2 mb-3 mt-2">
                    <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full">
                      {book.category}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button onClick={() => markOpened(book.id, book.cloud_link, book.bookmark_page)} className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl text-xs hover:shadow-lg transition-shadow">
                      Preview
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Upload Link Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
          >
            <h2 className="text-2xl mb-4">Add Cloud Link</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Book / Document Title</label>
                <input 
                  type="text" 
                  value={uploadData.title}
                  onChange={e => setUploadData({...uploadData, title: e.target.value})}
                  placeholder="e.g. Advanced Calculus"
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Public Cloud Link (Google Drive, Dropbox)</label>
                <input 
                  type="url" 
                  value={uploadData.cloud_link}
                  onChange={e => setUploadData({...uploadData, cloud_link: e.target.value})}
                  placeholder="https://..."
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                disabled={uploading}
              >
                Cancel
              </button>
              <button 
                onClick={handleUpload}
                disabled={uploading || !uploadData.title || !uploadData.cloud_link}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg disabled:opacity-50"
              >
                {uploading ? "Analyzing & Adding..." : "Add to Library"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Preview Modal */}
      {previewLink && (
        <div className={`fixed inset-0 bg-black/80 flex items-center justify-center z-50 ${isFullScreen ? "p-0" : "p-4"}`}>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className={`bg-white ${isFullScreen ? "w-full h-full rounded-none" : "w-full max-w-5xl h-[80vh] rounded-3xl"} overflow-hidden flex flex-col relative transition-all duration-300`}
           >
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <div className="flex items-center gap-4">
                   <h3 className="font-semibold text-gray-700">Document Preview</h3>
                   <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                     <span className="text-sm text-gray-500">Bookmark Page:</span>
                     <input 
                       type="text" 
                       value={bookmarkPage}
                       onChange={(e) => setBookmarkPage(e.target.value)}
                       className="w-16 text-sm outline-none border-b border-gray-300 focus:border-purple-500 bg-transparent text-center" 
                       placeholder="e.g. 12"
                     />
                     <button onClick={saveBookmark} className="p-1 hover:bg-gray-100 rounded text-purple-600 transition-colors" title="Save Bookmark">
                       <Save className="w-4 h-4" />
                     </button>
                   </div>
                 </div>
                 <div className="flex gap-2">
                   <button onClick={() => setIsFullScreen(!isFullScreen)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                      {isFullScreen ? <Minimize2 className="w-5 h-5 text-gray-500" /> : <Maximize2 className="w-5 h-5 text-gray-500" />}
                   </button>
                   <button onClick={() => setPreviewLink(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                      <X className="w-5 h-5 text-gray-500" />
                   </button>
                 </div>
              </div>
              <div className="flex-1 bg-gray-100 w-full h-full">
                 <iframe 
                   src={previewLink} 
                   className="w-full h-full border-none"
                   title="Document Preview"
                 />
              </div>
           </motion.div>
        </div>
      )}
    </div>
  );
}
