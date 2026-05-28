"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image,
  FileText,
  MessageSquare,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Menu,
  X,
  Home,
  LogOut,
  Upload,
  Send,
} from "lucide-react";

// Mock data - replace with real data/API later
const initialImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400", title: "Louange", category: "Prière", published: true },
  { id: 2, src: "https://images.unsplash.com/photo-1609234656388-0ff363383899?w=400", title: "Communion", category: "Communion", published: true },
  { id: 3, src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400", title: "Étude", category: "Enseignement", published: false },
];

const initialArticles = [
  { id: 1, title: "La puissance de la prière", excerpt: "Découvrez comment...", date: "2024-01-15", published: true },
  { id: 2, title: "Marcher dans la foi", excerpt: "Un guide pratique...", date: "2024-01-10", published: true },
  { id: 3, title: "L'intercession efficace", excerpt: "Les clés pour...", date: "2024-01-05", published: false },
];

const initialComments = [
  { id: 1, author: "Marie K.", content: "Merci pour ce message inspirant!", date: "2024-01-16", approved: true },
  { id: 2, author: "Jean P.", content: "Que Dieu vous bénisse abondamment.", date: "2024-01-15", approved: true },
  { id: 3, author: "Paul M.", content: "J'ai été touché par cette prière.", date: "2024-01-14", approved: false },
];

type Tab = "images" | "articles" | "comments";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("images");
  const [images, setImages] = useState(initialImages);
  const [articles, setArticles] = useState(initialArticles);
  const [comments, setComments] = useState(initialComments);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"image" | "article" | null>(null);

  const tabs = [
    { id: "images" as Tab, label: "Images", icon: Image, count: images.length },
    { id: "articles" as Tab, label: "Articles", icon: FileText, count: articles.length },
    { id: "comments" as Tab, label: "Commentaires", icon: MessageSquare, count: comments.filter(c => !c.approved).length },
  ];

  const togglePublish = (type: "image" | "article", id: number) => {
    if (type === "image") {
      setImages(images.map(img => img.id === id ? { ...img, published: !img.published } : img));
    } else {
      setArticles(articles.map(art => art.id === id ? { ...art, published: !art.published } : art));
    }
  };

  const toggleApprove = (id: number) => {
    setComments(comments.map(c => c.id === id ? { ...c, approved: !c.approved } : c));
  };

  const deleteItem = (type: "image" | "article" | "comment", id: number) => {
    if (type === "image") setImages(images.filter(img => img.id !== id));
    else if (type === "article") setArticles(articles.filter(art => art.id !== id));
    else setComments(comments.filter(c => c.id !== id));
  };

  const openAddModal = (type: "image" | "article") => {
    setModalType(type);
    setShowModal(true);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border bg-card transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <span className="font-serif text-xl font-bold text-[var(--gold)]">EL-SHADDAI</span>
          <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground lg:hidden">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Gestion</p>
          <div className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-[var(--gold)]/10 text-[var(--gold)]"
                    : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
                {tab.count > 0 && (
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${
                    activeTab === tab.id ? "bg-[var(--gold)]/20" : "bg-secondary"
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="border-t border-border p-4">
          <a
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Home size={18} />
            Retour au site
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/95 px-4 py-4 backdrop-blur-sm lg:px-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="text-foreground lg:hidden">
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold text-foreground">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          
          {(activeTab === "images" || activeTab === "articles") && (
            <button
              onClick={() => openAddModal(activeTab === "images" ? "image" : "article")}
              className="flex items-center gap-2 rounded-lg bg-[var(--gold)] px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--gold-light)]"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Ajouter</span>
            </button>
          )}
        </header>

        {/* Content Area */}
        <main className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            {/* Images Tab */}
            {activeTab === "images" && (
              <motion.div
                key="images"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {images.map((image) => (
                  <div key={image.id} className="group overflow-hidden rounded-xl border border-border bg-card">
                    <div className="relative aspect-video">
                      <img src={image.src} alt={image.title} className="h-full w-full object-cover" />
                      {!image.published && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                            Brouillon
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="mb-2 flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-foreground">{image.title}</h3>
                          <span className="text-xs text-muted-foreground">{image.category}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => togglePublish("image", image.id)}
                          className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                            image.published
                              ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                              : "bg-muted text-muted-foreground hover:bg-muted/80"
                          }`}
                        >
                          {image.published ? <Eye size={14} /> : <EyeOff size={14} />}
                          {image.published ? "Publié" : "Publier"}
                        </button>
                        <button className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => deleteItem("image", image.id)}
                          className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Articles Tab */}
            {activeTab === "articles" && (
              <motion.div
                key="articles"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{article.title}</h3>
                        {!article.published && (
                          <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                            Brouillon
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{article.excerpt}</p>
                      <span className="mt-2 inline-block text-xs text-muted-foreground">{article.date}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => togglePublish("article", article.id)}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          article.published
                            ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                            : "bg-[var(--gold)]/10 text-[var(--gold)] hover:bg-[var(--gold)]/20"
                        }`}
                      >
                        {article.published ? <Eye size={14} /> : <Send size={14} />}
                        {article.published ? "Publié" : "Publier"}
                      </button>
                      <button className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => deleteItem("article", article.id)}
                        className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Comments Tab */}
            {activeTab === "comments" && (
              <motion.div
                key="comments"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`rounded-xl border bg-card p-4 ${
                      comment.approved ? "border-border" : "border-[var(--gold)]/30"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{comment.author}</span>
                          {!comment.approved && (
                            <span className="rounded-full bg-[var(--gold)]/10 px-2 py-0.5 text-xs text-[var(--gold)]">
                              En attente
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm text-foreground/80">{comment.content}</p>
                        <span className="mt-2 inline-block text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleApprove(comment.id)}
                          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                            comment.approved
                              ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                              : "bg-[var(--gold)]/10 text-[var(--gold)] hover:bg-[var(--gold)]/20"
                          }`}
                        >
                          {comment.approved ? <Eye size={14} /> : <Eye size={14} />}
                          {comment.approved ? "Approuvé" : "Approuver"}
                        </button>
                        <button
                          onClick={() => deleteItem("comment", comment.id)}
                          className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md rounded-xl border border-border bg-card p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                {modalType === "image" ? "Ajouter une image" : "Nouvel article"}
              </h2>

              {modalType === "image" ? (
                <div className="space-y-4">
                  <div className="flex aspect-video cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 transition-colors hover:border-[var(--gold)]/50">
                    <div className="text-center">
                      <Upload className="mx-auto mb-2 text-muted-foreground" size={32} />
                      <p className="text-sm text-muted-foreground">Cliquez pour télécharger</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Titre de l'image"
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--gold)] focus:outline-none focus:ring-1 focus:ring-[var(--gold)]"
                  />
                  <select className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground focus:border-[var(--gold)] focus:outline-none focus:ring-1 focus:ring-[var(--gold)]">
                    <option value="">Catégorie</option>
                    <option value="Prière">Prière</option>
                    <option value="Communion">Communion</option>
                    <option value="Enseignement">Enseignement</option>
                  </select>
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Titre de l'article"
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--gold)] focus:outline-none focus:ring-1 focus:ring-[var(--gold)]"
                  />
                  <textarea
                    placeholder="Contenu de l'article..."
                    rows={6}
                    className="w-full resize-none rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--gold)] focus:outline-none focus:ring-1 focus:ring-[var(--gold)]"
                  />
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Annuler
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg bg-[var(--gold)] px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--gold-light)]"
                >
                  Enregistrer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
