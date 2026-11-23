import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addNote } from "../../actions";

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const doc = await prisma.document.findFirst({
    where: { id, case: { ownerId: userId } },
    include: {
      case: true,
      notes: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!doc) notFound();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <a href={`/cases/${doc.caseId}`} className="text-sm underline">
        &larr; Back to {doc.case.title}
      </a>
      <h1 className="mb-4 mt-2 text-2xl font-bold">{doc.title}</h1>

      <section className="mb-8 whitespace-pre-wrap rounded border bg-gray-50 p-4">
        {doc.textBody || "This document has no text."}
      </section>

      <form action={addNote} className="mb-6 flex flex-col gap-3 rounded border p-4">
        <h2 className="font-semibold">Add a note</h2>
        <input type="hidden" name="documentId" value={doc.id} />
        <textarea name="body" placeholder="Your note about this document" rows={3} className="rounded border p-2" required />
        <input name="pageNumber" type="number" min="1" placeholder="Page number (optional)" className="rounded border p-2" />
        <button className="rounded bg-black p-2 text-white">Save note</button>
      </form>

      <h2 className="mb-2 font-semibold">Notes on this document</h2>
      {doc.notes.length === 0 ? (
        <p>No notes yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {doc.notes.map((n) => (
            <li key={n.id} className="rounded border p-3">
              <p>{n.body}</p>
              <span className="block text-sm">
                Source: {doc.title}
                {n.pageNumber ? `, page ${n.pageNumber}` : ""}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}