import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addNote } from "../../actions";
import Shell from "../../Shell";

const card = "rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm";
const field = "rounded-xl border border-[#e0d6c4] bg-white p-2.5 text-sm";
const heading = "mb-3 font-serif text-xl font-semibold";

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
    <Shell>
      <nav className="mb-4 text-sm text-[#6b7080]">
        <a href="/cases" className="hover:underline">Cases</a>
        <span className="mx-2">&rsaquo;</span>
        <a href={`/cases/${doc.caseId}`} className="hover:underline">{doc.case.title}</a>
        <span className="mx-2">&rsaquo;</span>
        <span>{doc.title}</span>
      </nav>
      <h1 className="mb-8 font-serif text-4xl font-semibold">{doc.title}</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${card} whitespace-pre-wrap leading-relaxed`}>
          <h2 className={heading}>Document text</h2>
          {doc.textbody || "This document has no text."}
        </section>

        <div className="flex flex-col gap-6">
          <form action={addNote} className="flex flex-col gap-3 rounded-2xl bg-[#f1e9dc] p-6">
            <h2 className="font-serif text-xl font-semibold">Add a note</h2>
            <input type="hidden" name="documentId" value={doc.id} />
            <textarea name="body" placeholder="Add a note..." rows={3} className={field} required />
            <input name="pageNumber" type="number" min="1" placeholder="Page number (optional)" className={field} />
            <button className="w-fit rounded-xl bg-[#141c2e] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1f2a44]">
              Save note
            </button>
          </form>

          <section className={card}>
            <h2 className={heading}>Notes on this document</h2>
            {doc.notes.length === 0 ? (
              <p className="text-[#6b7080]">No notes yet.</p>
            ) : (
              <ul className="flex flex-col">
                {doc.notes.map((n) => (
                  <li key={n.id} className="border-t border-[#eee6d8] py-3">
                    <p>{n.body}</p>
                    <span className="block text-sm text-[#6b7080]">
                      Source: {doc.title}
                      {n.pageNumber ? `, page ${n.pageNumber}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </Shell>
  );
}