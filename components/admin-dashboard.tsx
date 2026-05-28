"use client"

import { useState, useTransition } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import {
  Image as ImageIcon,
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
  Check,
} from "lucide-react"
import { signOut } from "@/lib/auth-client"
import {
  createImage,
  updateImage,
  deleteImage,
  createArticle,
  updateArticle,
  deleteArticle,
  approveComment,
  deleteComment,
} from "@/app/actions/admin"

type ImageData = {
  id: number
  title: string
  url: string
  category: string
  published: boolean
  createdAt: Date
}

type ArticleData = {
  id: number
  title: string
  content: string
  excerpt: string | null
  published: boolean
  createdAt: Date
}

type CommentData = {
  id: number
  content: string
  authorName: string
  authorEmail: string
  approved: boolean
  createdAt: Date
}

type Tab = "images" | "articles" | "comments"

interface AdminDashboardProps {
  initialImages: ImageData[]
  initialArticles: ArticleData[]
  initialComments: CommentData[]
  userName: string
}

export function AdminDashboard({ initialImages, initialArticles, initialComments, userName }: AdminDashboardProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>("images")
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState<"image" | "article" | null>(null)
  
  // Form states
  const [imageTitle, setImageTitle] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [imageCategory, setImageCategory] = useState("Prière")
  const [articleTitle, setArticleTitle] = useState("")
  const [articleContent, setArticleContent] = useState("")
  const [articleExcerpt, setArticleExcerpt] = useState("")

  const tabs = [
    { id: "images" as Tab, label: "Images", icon: ImageIcon, count: initialImages.length },
    { id: "articles" as Tab, label: "Articles", icon: FileText, count: initialArticles.length },
    { id: "comments" as Tab, label: "Commentaires", icon: MessageSquare, count: initialComments.filter(c => !c.approved).length },
  ]

  const handleTogglePublishImage = (id: number, published: boolean) => {
    startTransition(async () => {
      await updateImage(id, { published: !published })
      router.refresh()
    })
  }

  const handleDeleteImage = (id: number) => {
    startTransition(async () => {
      await deleteImage(id)
      router.refresh()
    })
  }

  const handleTogglePublishArticle = (id: number, published: boolean) => {
    startTransition(async () => {
      await updateArticle(id, { published: !published })
      router.refresh()
    })
  }

  const handleDeleteArticle = (id: number) => {
    startTransition(async () => {
      await deleteArticle(id)
      router.refresh()
    })
  }

  const handleApproveComment = (id: number) => {
    startTransition(async () => {
      await approveComment(id)
      router.refresh()
    })
  }

  const handleDeleteComment = (id: number) => {
    startTransition(async () => {
      await deleteComment(id)
      router.refresh()
    })
  }

  const handleAddImage = () => {
    if (!imageTitle || !imageUrl) return
    startTransition(async () => {
      await createImage({ title: imageTitle, url: imageUrl, category: imageCategory })
      setImageTitle("")
      setImageUrl("")
      setImageCategory("Prière")
      setShowModal(false)
      router.refresh()
    })
  }

  const handleAddArticle = () => {
    if (!articleTitle || !articleContent) return
    startTransition(async () => {
      await createArticle({ title: articleTitle, content: articleContent, excerpt: articleExcerpt || undefined })
      setArticleTitle("")
      setArticleContent("")
      setArticleExcerpt("")
      setShowModal(false)
      router.refresh()
    })
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
    router.refresh()
  }

  const openAddModal = (type: "image" | "article") => {
    setModalType(type)
    setShowModal(true)
  }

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
          <span className="font-serif text-xl font-bold text-primary">EL-SHADDAI</span>
          <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground lg:hidden">
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-border px-4 py-3">
          <p className="text-sm font-medium text-foreground">{userName}</p>
          <p className="text-xs text-muted-foreground">Administrateur</p>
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
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
                {tab.count > 0 && (
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${
                    activeTab === tab.id ? "bg-primary/20" : "bg-secondary"
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="border-t border-border p-4 space-y-1">
          <a
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Home size={18} />
            Retour au site
          </a>
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut size={18} />
            Déconnexion
          </button>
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
              disabled={isPending}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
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
                {initialImages.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
                    <ImageIcon className="mb-4 text-muted-foreground" size={48} />
                    <p className="text-muted-foreground">Aucune image pour le moment</p>
                    <button
                      onClick={() => openAddModal("image")}
                      className="mt-4 text-sm text-primary hover:underline"
                    >
                      Ajouter votre première image
                    </button>
                  </div>
                ) : (
                  initialImages.map((image) => (
                    <div key={image.id} className="group overflow-hidden rounded-xl border border-border bg-card">
                      <div className="relative aspect-video">
                        <img src={image.url} alt={image.title} className="h-full w-full object-cover" />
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
                            onClick={() => handleTogglePublishImage(image.id, image.published)}
                            disabled={isPending}
                            className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors disabled:opacity-50 ${
                              image.published
                                ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            }`}
                          >
                            {image.published ? <Eye size={14} /> : <EyeOff size={14} />}
                            {image.published ? "Publié" : "Publier"}
                          </button>
                          <button
                            onClick={() => handleDeleteImage(image.id)}
                            disabled={isPending}
                            className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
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
                {initialArticles.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="mb-4 text-muted-foreground" size={48} />
                    <p className="text-muted-foreground">Aucun article pour le moment</p>
                    <button
                      onClick={() => openAddModal("article")}
                      className="mt-4 text-sm text-primary hover:underline"
                    >
                      Écrire votre premier article
                    </button>
                  </div>
                ) : (
                  initialArticles.map((article) => (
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
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{article.excerpt || article.content.slice(0, 100)}</p>
                        <span className="mt-2 inline-block text-xs text-muted-foreground">
                          {new Date(article.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleTogglePublishArticle(article.id, article.published)}
                          disabled={isPending}
                          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors disabled:opacity-50 ${
                            article.published
                              ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                              : "bg-primary/10 text-primary hover:bg-primary/20"
                          }`}
                        >
                          {article.published ? <Eye size={14} /> : <Send size={14} />}
                          {article.published ? "Publié" : "Publier"}
                        </button>
                        <button
                          onClick={() => handleDeleteArticle(article.id)}
                          disabled={isPending}
                          className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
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
                {initialComments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <MessageSquare className="mb-4 text-muted-foreground" size={48} />
                    <p className="text-muted-foreground">Aucun commentaire pour le moment</p>
                  </div>
                ) : (
                  initialComments.map((comment) => (
                    <div
                      key={comment.id}
                      className={`rounded-xl border bg-card p-4 ${
                        comment.approved ? "border-border" : "border-primary/30"
                      }`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground">{comment.authorName}</span>
                            {!comment.approved && (
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                                En attente
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm text-foreground/80">{comment.content}</p>
                          <span className="mt-2 inline-block text-xs text-muted-foreground">
                            {new Date(comment.createdAt).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          {!comment.approved && (
                            <button
                              onClick={() => handleApproveComment(comment.id)}
                              disabled={isPending}
                              className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20 disabled:opacity-50"
                            >
                              <Check size={14} />
                              Approuver
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            disabled={isPending}
                            className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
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
                  <input
                    type="text"
                    placeholder="Titre de l'image"
                    value={imageTitle}
                    onChange={(e) => setImageTitle(e.target.value)}
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="url"
                    placeholder="URL de l'image"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <select
                    value={imageCategory}
                    onChange={(e) => setImageCategory(e.target.value)}
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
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
                    value={articleTitle}
                    onChange={(e) => setArticleTitle(e.target.value)}
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Résumé (optionnel)"
                    value={articleExcerpt}
                    onChange={(e) => setArticleExcerpt(e.target.value)}
                    className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <textarea
                    placeholder="Contenu de l'article..."
                    rows={6}
                    value={articleContent}
                    onChange={(e) => setArticleContent(e.target.value)}
                    className="w-full resize-none rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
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
                  onClick={modalType === "image" ? handleAddImage : handleAddArticle}
                  disabled={isPending}
                  className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {isPending ? "Enregistrement..." : "Enregistrer"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
