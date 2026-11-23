 import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addDocument, addCitation, addEvent } from "../../actions";

export default async function CasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const theCase = await prisma.case.findFirst({
    where: { id, ownerId: userId },
    include: {
      documents: { orderBy: { createdAt: "desc" } },
      citations: { orderBy: { createdAt: "desc" }, include: { document: true } },
      timelines: { orderBy: { eventDate: "asc" }, include: { document: true } },
    },
  });
  if (!theCase) notFound();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <a href="/cases" className="text-sm underline">&larr; All cases</a>
      <h1 className="mb-1 mt-2 text-2xl font-bold">{theCase.title}</h1>
      {theCase.description && <p className="mb-6">{theCase.description}</p>}

      <form action={addDocument} className="mb-8 flex flex-col gap-3 rounded border p-4">
        <h2 className="font-semibold">Add a document</h2>
        <input type="hidden" name="caseId" value={theCase.id} />
        <input name="title" placeholder="Document title" className="rounded border p-2" required />
        <textarea name="textBody" placeholder="Paste the document text here" rows={6} className="rounded border p-2" />
        <button className="rounded bg-black p-2 text-white">Add document</button>
      </form>

      <h2 className="mb-2 font-semibold">Documents</h2>
      {theCase.documents.length === 0 ? (
        <p>No documents yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {theCase.documents.map((d) => (
            <li key={d.id} className="rounded border p-3">
              <a href={`/documents/${d.id}`} className="font-semibold underline">
                {d.title}
              </a>
            </li>
          ))}
        </ul>
      )}

      <h2 className="mb-2 mt-10 font-semibold">Citations</h2>
      <form action={addCitation} className="mb-4 flex flex-col gap-3 rounded border p-4">
        <input type="hidden" name="caseId" value={theCase.id} />
        <input name="reference" placeholder="Citation, e.g. Smith v. Jones, 123 U.S. 456 (1990)" className="rounded border p-2" required />
        <select name="documentId" className="rounded border p-2">
          <option value="">No linked document</option>
          {theCase.documents.map((d) => (
            <option key={d.id} value={d.id}>{d.title}</option>
          ))}
        </select>
        <button className="rounded bg-black p-2 text-white">Add citation</button>
      </form>
      {theCase.citations.length === 0 ? (
        <p>No citations yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {theCase.citations.map((c) => (
            <li key={c.id} className="rounded border p-3">
              {c.reference}
              {c.document && (
                <span className="block text-sm">Source: {c.document.title}</span>
              )}
            </li>
          ))}
        </ul>
      )}

      <h2 className="mb-2 mt-10 font-semibold">Timeline</h2>
      <form action={addEvent} className="mb-4 flex flex-col gap-3 rounded border p-4">
        <input type="hidden" name="caseId" value={theCase.id} />
        <input name="eventDate" type="date" className="rounded border p-2" required />
        <input name="description" placeholder="What happened?" className="rounded border p-2" required />
        <select name="documentId" className="rounded border p-2">
          <option value="">No linked document</option>
          {theCase.documents.map((d) => (
            <option key={d.id} value={d.id}>{d.title}</option>
          ))}
        </select>
        <button className="rounded bg-black p-2 text-white">Add event</button>
      </form>
      {theCase.timelines.length === 0 ? (
        <p>No timelines yet.</p>
      ) : (
        <ol className="flex flex-col gap-2 border-l-2 pl-4">
          {theCase.timelines.map((e) => (
            <li key={e.id}>
              <span className="font-semibold">
                {e.eventDate.toISOString().slice(0, 10)}
              </span>
              <span className="block">{e.description}</span>
              {e.document && (
                <span className="block text-sm">Source: {e.document.title}</span>
              )}
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}