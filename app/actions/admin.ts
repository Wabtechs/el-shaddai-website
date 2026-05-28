"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { images, articles, comments } from "@/lib/db/schema"
import { eq, desc, and } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Non autorisé")
  return session.user.id
}

// Images actions
export async function getImages() {
  const userId = await getUserId()
  return db.select().from(images).where(eq(images.userId, userId)).orderBy(desc(images.createdAt))
}

export async function getPublishedImages() {
  return db.select().from(images).where(eq(images.published, true)).orderBy(desc(images.createdAt))
}

export async function createImage(data: { title: string; url: string; category: string }) {
  const userId = await getUserId()
  await db.insert(images).values({
    title: data.title,
    url: data.url,
    category: data.category,
    userId,
  })
  revalidatePath("/admin")
  revalidatePath("/")
}

export async function updateImage(id: number, data: { title?: string; category?: string; published?: boolean }) {
  const userId = await getUserId()
  await db.update(images).set({ ...data, updatedAt: new Date() }).where(and(eq(images.id, id), eq(images.userId, userId)))
  revalidatePath("/admin")
}

export async function deleteImage(id: number) {
  const userId = await getUserId()
  await db.delete(images).where(and(eq(images.id, id), eq(images.userId, userId)))
  revalidatePath("/admin")
}

// Articles actions
export async function getArticles() {
  const userId = await getUserId()
  return db.select().from(articles).where(eq(articles.userId, userId)).orderBy(desc(articles.createdAt))
}

export async function getPublishedArticles() {
  return db.select().from(articles).where(eq(articles.published, true)).orderBy(desc(articles.createdAt))
}

export async function createArticle(data: { title: string; content: string; excerpt?: string }) {
  const userId = await getUserId()
  await db.insert(articles).values({
    title: data.title,
    content: data.content,
    excerpt: data.excerpt || null,
    userId,
  })
  revalidatePath("/admin")
}

export async function updateArticle(id: number, data: { title?: string; content?: string; excerpt?: string; published?: boolean }) {
  const userId = await getUserId()
  await db.update(articles).set({ ...data, updatedAt: new Date() }).where(and(eq(articles.id, id), eq(articles.userId, userId)))
  revalidatePath("/admin")
}

export async function deleteArticle(id: number) {
  const userId = await getUserId()
  await db.delete(articles).where(and(eq(articles.id, id), eq(articles.userId, userId)))
  revalidatePath("/admin")
}

// Comments actions
export async function getComments() {
  await getUserId() // Verify admin access
  return db.select().from(comments).orderBy(desc(comments.createdAt))
}

export async function approveComment(id: number) {
  await getUserId()
  await db.update(comments).set({ approved: true }).where(eq(comments.id, id))
  revalidatePath("/admin")
}

export async function deleteComment(id: number) {
  await getUserId()
  await db.delete(comments).where(eq(comments.id, id))
  revalidatePath("/admin")
}

export async function addComment(data: { content: string; authorName: string; authorEmail: string; articleId?: number }) {
  await db.insert(comments).values({
    content: data.content,
    authorName: data.authorName,
    authorEmail: data.authorEmail,
    articleId: data.articleId || null,
  })
  revalidatePath("/")
}
