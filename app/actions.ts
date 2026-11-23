"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "../db";
import { createSession, deleteSession, getUserId } from "../session";

export async function signup(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!email || password.length < 8) redirect("/signup?error=1");
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) redirect("/signup?error=2");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, passwordHash } });
  await createSession(user.id);
  redirect("/cases");
}

export async function login(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    redirect("/login?error=1");
  }
  await createSession(user.id);
  redirect("/cases");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

export async function createCase(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  if (!title) return;
  await prisma.case.create({
    data: { title, description: description || null, ownerId: userId },
  });
  revalidatePath("/cases");
}

export async function addDocument(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const caseId = String(formData.get("caseId") || "");
  const title = String(formData.get("title") || "").trim();
  const textBody = String(formData.get("textBody") || "").trim();
  if (!title || !caseId) return;

  // Only the owner of the case may add documents to it.
  const owned = await prisma.case.findFirst({ where: { id: caseId, ownerId: userId } });
  if (!owned) redirect("/cases");

  await prisma.document.create({
    data: { caseId, title, textbody: textBody || null, filePath: "" },
  });
  revalidatePath(`/cases/${caseId}`);
}

export async function addCitation(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const caseId = String(formData.get("caseId") || "");
  const reference = String(formData.get("reference") || "").trim();
  const documentId = String(formData.get("documentId") || "");
  if (!reference || !caseId) return;

  // Only the owner of the case may add citations to it.
  const owned = await prisma.case.findFirst({ where: { id: caseId, ownerId: userId } });
  if (!owned) redirect("/cases");

  await prisma.citation.create({
    data: { caseId, reference, documentId: documentId || null },
  });
  revalidatePath(`/cases/${caseId}`);
}
export async function addEvent(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const caseId = String(formData.get("caseId") || "");
  const description = String(formData.get("description") || "").trim();
  const dateText = String(formData.get("eventDate") || "");
  const documentId = String(formData.get("documentId") || "");
  if (!description || !caseId || !dateText) return;

  const eventDate = new Date(dateText);
  if (isNaN(eventDate.getTime())) return;

  // Only the owner of the case may add events to it.
  const owned = await prisma.case.findFirst({ where: { id: caseId, ownerId: userId } });
  if (!owned) redirect("/cases");

  await prisma.timelineEvent.create({
    data: { caseId, description, eventDate, documentId: documentId || null },
  });
  revalidatePath(`/cases/${caseId}`);
}

export async function addNote(formData: FormData) {  const userId = await getUserId();  if (!userId) redirect("/login");  const documentId = String(formData.get("documentId") || "");  const body = String(formData.get("body") || "").trim();  const pageText = String(formData.get("pageNumber") || "").trim();  if (!documentId || !body) return;
  // Only the owner of the case may add notes to its documents.  const doc = await prisma.document.findFirst({    where: { id: documentId, case: { ownerId: userId } },  });  if (!doc) redirect("/cases");
  const pageNumber = pageText ? parseInt(pageText, 10) : NaN;  await prisma.note.create({    data: {      documentId,      authorId: userId,      body,      pageNumber: isNaN(pageNumber) ? null : pageNumber,    },  });  revalidatePath(`/documents/${documentId}`);}
