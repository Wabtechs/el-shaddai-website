import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { AdminDashboard } from "@/components/admin-dashboard"
import { db } from "@/lib/db"
import { images, articles, comments } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"

export default async function AdminPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    redirect("/sign-in")
  }

  const userId = session.user.id

  // Fetch data from database
  const [userImages, userArticles, allComments] = await Promise.all([
    db.select().from(images).where(eq(images.userId, userId)).orderBy(desc(images.createdAt)),
    db.select().from(articles).where(eq(articles.userId, userId)).orderBy(desc(articles.createdAt)),
    db.select().from(comments).orderBy(desc(comments.createdAt)),
  ])

  return (
    <AdminDashboard 
      initialImages={userImages}
      initialArticles={userArticles}
      initialComments={allComments}
      userName={session.user.name}
    />
  )
}
