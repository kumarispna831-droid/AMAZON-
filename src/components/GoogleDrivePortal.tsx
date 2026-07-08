import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FileText, 
  FileSpreadsheet, 
  Image as ImageIcon, 
  File, 
  Plus, 
  FolderPlus, 
  Trash2, 
  ExternalLink, 
  RefreshCw, 
  Search, 
  ChevronRight, 
  ArrowLeft, 
  LogOut, 
  Sparkles, 
  Download, 
  CheckCircle, 
  AlertCircle, 
  User, 
  ArrowUpRight 
} from 'lucide-react';
import { googleSignIn, logout, getAccessToken, initAuth } from '../utils/auth';
import { PRODUCTS } from '../data';
import { User as FirebaseUser } from 'firebase/auth';

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
}

interface NavFolder {
  id: string;
  name: string;
}

export default function GoogleDrivePortal() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [folderStack, setFolderStack] = useState<NavFolder[]>([{ id: 'root', name: 'My Drive' }]);
  
  // Create folder states
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  
  // Custom Draft states
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  
  // Feedback states
  const [alertMsg, setAlertMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const currentFolder = folderStack[folderStack.length - 1];

  // Auto initialize Auth state on mount
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, cachedToken) => {
        setUser(currentUser);
        setToken(cachedToken);
        setIsAuthChecking(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setIsAuthChecking(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Fetch files when folder changes or when authenticated
  useEffect(() => {
    if (token) {
      fetchFiles();
    }
  }, [token, currentFolder.id]);

  const showAlert = (type: 'success' | 'error', text: string) => {
    setAlertMsg({ type, text });
    setTimeout(() => {
      setAlertMsg(null);
    }, 5000);
  };

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        showAlert('success', 'Successfully connected with Google Drive!');
      }
    } catch (error: any) {
      console.error('Sign-in error:', error);
      showAlert('error', 'Authentication failed or popup closed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await logout();
      setUser(null);
      setToken(null);
      setFiles([]);
      setFolderStack([{ id: 'root', name: 'My Drive' }]);
      showAlert('success', 'Logged out of Google account.');
    } catch (error) {
      console.error('Logout error:', error);
      showAlert('error', 'Error signing out.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFiles = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      // Build search query based on current folder
      let q = `'${currentFolder.id}' in parents and trashed = false`;
      
      // If there is a search filter, add it
      if (searchQuery.trim() !== '') {
        q += ` and name contains '${searchQuery.replace(/'/g, "\\'")}'`;
      }

      const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,mimeType,size,modifiedTime,webViewLink,iconLink)&orderBy=folder,name,modifiedTime desc&pageSize=100`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 401) {
          // Token expired, require re-auth
          setToken(null);
          setUser(null);
          throw new Error('Session expired. Please sign in again.');
        }
        throw new Error(errorData?.error?.message || 'Failed to fetch Drive files');
      }

      const data = await response.json();
      setFiles(data.files || []);
    } catch (err: any) {
      console.error('Fetch error:', err);
      showAlert('error', err.message || 'Could not fetch Google Drive files.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !newFolderName.trim()) return;
    setIsLoading(true);
    try {
      const response = await fetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: newFolderName.trim(),
          mimeType: 'application/vnd.google-apps.folder',
          parents: currentFolder.id !== 'root' ? [currentFolder.id] : undefined
        })
      });

      if (!response.ok) {
        throw new Error('Failed to create folder');
      }

      setNewFolderName('');
      setIsCreatingFolder(false);
      showAlert('success', 'New folder created successfully!');
      fetchFiles();
    } catch (err: any) {
      console.error(err);
      showAlert('error', err.message || 'Error creating folder');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteFile = async (fileId: string, fileName: string) => {
    // MANDATORY explicit confirmation dialogue for file deletion/destructive operation
    const isConfirmed = window.confirm(`Delete Notice:\nAre you sure you want to delete "${fileName}" from Google Drive? This action cannot be undone.`);
    if (!isConfirmed) return;

    setIsLoading(true);
    try {
      const response = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete file');
      }

      showAlert('success', `"${fileName}" deleted successfully.`);
      fetchFiles();
    } catch (err: any) {
      console.error(err);
      showAlert('error', err.message || 'Error deleting file.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnterFolder = (folderId: string, folderName: string) => {
    setFolderStack([...folderStack, { id: folderId, name: folderName }]);
  };

  const handleNavigateBreadcrumb = (index: number) => {
    const newStack = folderStack.slice(0, index + 1);
    setFolderStack(newStack);
  };

  const getMimeIcon = (mimeType: string) => {
    if (mimeType === 'application/vnd.google-apps.folder') {
      return <Folder className="h-5 w-5 text-amber-500 fill-amber-500/20" />;
    }
    if (mimeType.includes('document') || mimeType.includes('word')) {
      return <FileText className="h-5 w-5 text-blue-500" />;
    }
    if (mimeType.includes('spreadsheet') || mimeType.includes('excel') || mimeType.includes('sheet')) {
      return <FileSpreadsheet className="h-5 w-5 text-emerald-500" />;
    }
    if (mimeType.includes('image')) {
      return <ImageIcon className="h-5 w-5 text-purple-500" />;
    }
    return <File className="h-5 w-5 text-gray-400" />;
  };

  const formatBytes = (bytesStr?: string) => {
    if (!bytesStr) return '--';
    const bytes = parseInt(bytesStr, 10);
    if (isNaN(bytes)) return '--';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDateTime = (dateStr?: string) => {
    if (!dateStr) return '--';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Double-hop create file method
  const createDriveFile = async (fileName: string, mimeType: string, content: string) => {
    if (!token) return;
    
    // 1. Create file metadata
    const metaResponse = await fetch('https://www.googleapis.com/drive/v3/files', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: fileName,
        mimeType: mimeType,
        parents: currentFolder.id !== 'root' ? [currentFolder.id] : undefined
      })
    });

    if (!metaResponse.ok) {
      throw new Error('Failed to register file metadata in Google Drive');
    }

    const fileMeta = await metaResponse.json();
    const fileId = fileMeta.id;

    // 2. Upload file content
    const contentResponse = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'text/plain'
      },
      body: content
    });

    if (!contentResponse.ok) {
      throw new Error('Metadata registered but failed to upload text content');
    }

    return fileId;
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !draftTitle.trim() || !draftContent.trim()) {
      showAlert('error', 'Please complete the title and review contents first.');
      return;
    }

    setIsDraftSaving(true);
    try {
      const fileName = `${draftTitle.trim().replace(/[^a-zA-Z0-9 ]/g, '')} - Review Draft.txt`;
      const fileId = await createDriveFile(fileName, 'text/plain', draftContent);

      if (fileId) {
        setDraftTitle('');
        setDraftContent('');
        showAlert('success', `Review draft saved to Google Drive as "${fileName}"!`);
        fetchFiles();
      }
    } catch (err: any) {
      console.error(err);
      showAlert('error', err.message || 'Error saving review draft.');
    } finally {
      setIsDraftSaving(false);
    }
  };

  const handleExportSiteReviews = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const reportTitle = `Hindi Deals Reviews - Product Catalog Backup (${new Date().toLocaleDateString()}).txt`;
      
      // Build an elegant text report from all current products
      let reportContent = `==================================================================\n`;
      reportContent += `         HINDI DEALS REVIEWS - PRODUCT CATALOG REPORT\n`;
      reportContent += `==================================================================\n`;
      reportContent += `Generated: ${new Date().toLocaleString()}\n`;
      reportContent += `Total Verified Products: ${PRODUCTS.length}\n\n`;

      PRODUCTS.forEach((product, idx) => {
        reportContent += `[${idx + 1}] ${product.title}\n`;
        reportContent += `------------------------------------------------------------------\n`;
        reportContent += `Category: ${product.category}\n`;
        reportContent += `Base Price: $${product.price}\n`;
        reportContent += `Editorial Rating: ${product.rating}/5.0 (${product.reviewCount} user feedback points)\n`;
        reportContent += `Affiliate Catalog Target: ${product.affiliateUrl}\n\n`;
        reportContent += `Description:\n${product.description}\n\n`;
        reportContent += `Pros:\n` + product.pros.map(p => `  + ${p}`).join('\n') + `\n\n`;
        reportContent += `Cons:\n` + product.cons.map(c => `  - ${c}`).join('\n') + `\n\n`;
        reportContent += `==================================================================\n\n`;
      });

      const fileId = await createDriveFile(reportTitle, 'text/plain', reportContent);
      if (fileId) {
        showAlert('success', `Exported full product list to Google Drive: "${reportTitle}"`);
        fetchFiles();
      }
    } catch (err: any) {
      console.error(err);
      showAlert('error', err.message || 'Could not export products catalog.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportComparisonMatrix = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const reportTitle = `Hindi Deals Reviews - Comparison Matrix (${new Date().toLocaleDateString()}).txt`;
      
      // Build a clean comparison layout
      let reportContent = `==================================================================\n`;
      reportContent += `        HINDI DEALS REVIEWS - COMPLETE HEAD-TO-HEAD MATRIX\n`;
      reportContent += `==================================================================\n`;
      reportContent += `Generated: ${new Date().toLocaleString()}\n\n`;

      // Group products by category
      const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

      categories.forEach(category => {
        reportContent += `CATEGORY: ${category.toUpperCase()}\n`;
        reportContent += `==================================================================\n`;
        reportContent += `Product Title | Price | Rating | Key Specs Summary\n`;
        reportContent += `------------------------------------------------------------------\n`;

        const categoryProducts = PRODUCTS.filter(p => p.category === category);
        categoryProducts.forEach(p => {
          const specKeys = Object.keys(p.specs).slice(0, 3);
          const specsSummary = specKeys.map(k => `${k}: ${p.specs[k]}`).join(', ');
          reportContent += `* ${p.title} | $${p.price} | ${p.rating}/5.0 | ${specsSummary}\n`;
        });
        reportContent += `\n`;
      });

      const fileId = await createDriveFile(reportTitle, 'text/plain', reportContent);
      if (fileId) {
        showAlert('success', `Comparison matrix exported successfully: "${reportTitle}"`);
        fetchFiles();
      }
    } catch (err: any) {
      console.error(err);
      showAlert('error', err.message || 'Could not export comparison matrix.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="google-drive-portal-container">
      {/* Editorial Header Hero Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent p-6 rounded-2xl border border-amber-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500 text-white uppercase tracking-wider">Editor Panel</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">Google Drive Workspace Setup</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
            Google Drive Editorial Integration
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl">
            Authorize your secure Google connection to draft articles directly inside your Google Drive, search references, and export structured product spreadsheets.
          </p>
        </div>
        
        {/* Sign In/Out controls */}
        {user && token && (
          <div className="flex items-center gap-3 bg-white dark:bg-gray-800 p-2.5 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm">
            <div className="flex items-center gap-2.5">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || 'Google User'} 
                  className="w-9 h-9 rounded-full object-cover border border-amber-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
                  <User className="h-5 w-5" />
                </div>
              )}
              <div className="text-left">
                <p className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[120px]">{user.displayName || 'Editor Profile'}</p>
                <p className="text-[10px] text-gray-400 truncate max-w-[120px]">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={handleSignOut}
              className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-gray-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
              title="Sign Out of Google"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Alert Banner feedback */}
      {alertMsg && (
        <div className={`p-4 rounded-xl flex items-start gap-3 border animate-fade-in ${
          alertMsg.type === 'success' 
            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300' 
            : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
        }`}>
          {alertMsg.type === 'success' ? <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" /> : <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />}
          <div className="text-xs font-semibold leading-relaxed">
            {alertMsg.text}
          </div>
        </div>
      )}

      {isAuthChecking ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-3">
          <RefreshCw className="h-8 w-8 text-amber-500 animate-spin" />
          <p className="text-xs text-gray-400 font-mono font-semibold">Validating OAuth Connection Token...</p>
        </div>
      ) : !user || !token ? (
        /* Standard Unauthenticated Sign In State */
        <div className="max-w-md mx-auto py-12 px-6 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 shadow-xl rounded-3xl text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"/>
            </svg>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-black text-gray-900 dark:text-white">Connect Your Google Drive</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
              Access documents and articles safely. This connects only the authorized folders and maintains strict editorial data policies.
            </p>
          </div>

          <div className="flex justify-center pt-2">
            <button 
              onClick={handleSignIn}
              disabled={isLoading}
              className="gsi-material-button w-full sm:w-auto hover:shadow-md transition-all duration-300 disabled:opacity-50 cursor-pointer"
            >
              <div className="gsi-material-button-state"></div>
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  </svg>
                </div>
                <span className="gsi-material-button-contents font-sans font-semibold text-gray-700">Sign in with Google</span>
              </div>
            </button>
          </div>
        </div>
      ) : (
        /* Authenticated Google Drive Dashboard */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Quick Actions & New Draft Form */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Quick Export Tools Panel */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
              <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" /> Export Reports
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Backup or export active affiliate site reviews to your Google Drive directory instantly in clean structured report documents.
              </p>
              
              <div className="space-y-2 pt-1">
                <button 
                  onClick={handleExportSiteReviews}
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-amber-500 hover:text-white dark:hover:bg-amber-500 dark:hover:text-white rounded-xl border border-gray-200 dark:border-gray-850 hover:border-amber-500 text-xs font-bold transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span>Export Products Catalog</span>
                  <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors" />
                </button>
                
                <button 
                  onClick={handleExportComparisonMatrix}
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-amber-500 hover:text-white dark:hover:bg-amber-500 dark:hover:text-white rounded-xl border border-gray-200 dark:border-gray-850 hover:border-amber-500 text-xs font-bold transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span>Export Comparison Matrix</span>
                  <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>

            {/* Write New Review Draft Panel */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
              <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Plus className="h-4 w-4 text-amber-500" /> Write Drive Draft
              </h2>
              
              <form onSubmit={handleSaveDraft} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase">Draft Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Dell XPS vs MacBook Air M3"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl text-xs bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-750 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase">Draft Body</label>
                  <textarea 
                    rows={6}
                    placeholder="Write article overview, affiliate specs drafts, pros or cons to save..."
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    className="w-full p-2.5 rounded-xl text-xs bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-750 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none font-sans"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isDraftSaving || !draftTitle.trim() || !draftContent.trim()}
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isDraftSaving ? (
                    <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                  ) : (
                    <FileText className="h-4.5 w-4.5" />
                  )}
                  <span>Save Draft to Drive</span>
                </button>
              </form>
            </div>

          </div>

          {/* Right Column (2-cols span): Google Drive File Explorer */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Folder Navigation & Actions Header */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Folder Breadcrumbs */}
              <div className="flex items-center gap-1 overflow-x-auto py-1 w-full sm:w-auto font-sans text-xs">
                {folderStack.map((folder, index) => (
                  <React.Fragment key={folder.id}>
                    {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-gray-400 shrink-0" />}
                    <button 
                      onClick={() => handleNavigateBreadcrumb(index)}
                      className={`font-semibold transition-colors shrink-0 cursor-pointer ${
                        index === folderStack.length - 1 
                          ? 'text-amber-500 dark:text-amber-400 font-bold' 
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      {folder.name}
                    </button>
                  </React.Fragment>
                ))}
              </div>

              {/* Action Buttons: New Folder & Refresh */}
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                <button 
                  onClick={() => setIsCreatingFolder(!isCreatingFolder)}
                  className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 border border-gray-200 dark:border-gray-850 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
                  title="Create New Folder"
                >
                  <FolderPlus className="h-4 w-4" />
                  <span className="hidden md:inline">New Folder</span>
                </button>

                <button 
                  onClick={fetchFiles}
                  disabled={isLoading}
                  className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 border border-gray-200 dark:border-gray-850 rounded-xl transition-all cursor-pointer disabled:opacity-50"
                  title="Refresh Files List"
                >
                  <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-amber-500' : ''}`} />
                </button>
              </div>

            </div>

            {/* Create Folder Input Form Panel */}
            {isCreatingFolder && (
              <form onSubmit={handleCreateFolder} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-amber-500/20 shadow-sm flex items-center gap-3 animate-fade-in">
                <FolderPlus className="h-5 w-5 text-amber-500" />
                <input 
                  type="text"
                  placeholder="Enter new folder name..."
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="grow p-2 rounded-xl text-xs bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-750 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  autoFocus
                  required
                />
                <button 
                  type="submit"
                  disabled={isLoading || !newFolderName.trim()}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Create
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    setIsCreatingFolder(false);
                    setNewFolderName('');
                  }}
                  className="px-3.5 py-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </form>
            )}

            {/* Search Files Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search files inside this folder..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    fetchFiles();
                  }
                }}
                className="w-full pl-10 pr-20 py-2.5 rounded-xl text-xs bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
              />
              <button 
                onClick={fetchFiles}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-amber-500 text-white text-[10px] font-mono font-bold uppercase rounded-lg cursor-pointer hover:bg-amber-600 transition-colors"
              >
                Go
              </button>
            </div>

            {/* Files List Table/Grid container */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden">
              {isLoading && files.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-3">
                  <RefreshCw className="h-8 w-8 text-amber-500 animate-spin" />
                  <p className="text-xs text-gray-400 font-mono font-semibold">Loading Drive assets...</p>
                </div>
              ) : files.length === 0 ? (
                <div className="text-center py-20 px-4 space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-400 border border-gray-100 dark:border-gray-850">
                    <Search className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">No matching files found</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                    This folder is empty, or no files match your current search query "{searchQuery}".
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 dark:divide-gray-750">
                  {/* Table Header */}
                  <div className="grid grid-cols-12 gap-3 p-3 bg-gray-50 dark:bg-gray-900 text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    <div className="col-span-6">Name</div>
                    <div className="col-span-3 text-right">Modified</div>
                    <div className="col-span-2 text-right font-mono">Size</div>
                    <div className="col-span-1 text-right">Action</div>
                  </div>

                  {/* Table Rows */}
                  {files.map((file) => {
                    const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
                    
                    return (
                      <div 
                        key={file.id}
                        className="grid grid-cols-12 gap-3 p-3 items-center hover:bg-amber-500/[0.02] dark:hover:bg-amber-500/[0.01] transition-colors group text-xs text-gray-750 dark:text-gray-300"
                      >
                        {/* Name Column */}
                        <div className="col-span-6 flex items-center gap-2.5 min-w-0">
                          {getMimeIcon(file.mimeType)}
                          {isFolder ? (
                            <button 
                              onClick={() => handleEnterFolder(file.id, file.name)}
                              className="font-bold text-gray-900 dark:text-white hover:text-amber-500 dark:hover:text-amber-400 hover:underline text-left truncate cursor-pointer"
                            >
                              {file.name}
                            </button>
                          ) : (
                            <span className="truncate font-medium text-gray-850 dark:text-gray-200" title={file.name}>
                              {file.name}
                            </span>
                          )}
                        </div>

                        {/* Last Modified Column */}
                        <div className="col-span-3 text-right text-[11px] text-gray-450 dark:text-gray-400 font-mono truncate">
                          {formatDateTime(file.modifiedTime)}
                        </div>

                        {/* Size Column */}
                        <div className="col-span-2 text-right text-[11px] text-gray-450 dark:text-gray-400 font-mono">
                          {isFolder ? 'Folder' : formatBytes(file.size)}
                        </div>

                        {/* Action Column */}
                        <div className="col-span-1 flex items-center justify-end gap-1.5">
                          {file.webViewLink && (
                            <a 
                              href={file.webViewLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="p-1.5 text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-all cursor-pointer"
                              title="Open in Google Drive"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          
                          <button 
                            onClick={() => handleDeleteFile(file.id, file.name)}
                            disabled={isLoading}
                            className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
                            title="Delete File"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Folder stats footer bar */}
            {!isLoading && files.length > 0 && (
              <div className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 text-right px-2">
                Showing {files.length} items in current directory
              </div>
            )}

          </div>

        </div>
      )}
    </div>
  );
}
