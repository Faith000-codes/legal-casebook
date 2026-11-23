import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addDocument, addCitation, addEvent } from "../../actions";
import Shell from "../../Shell";

const card = "rounded-xl border bg-white p-5 shadow-sm";
const input = "rounded-lg border p-2";
const button = "w-fit rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700";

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
    <Shell>
      <a href="/cases" className="text-sm text-gray-500 hover:underline">&larr; All cases</a>
      <h1 className="mb-1 mt-2 text-2xl font-bold">{theCase.title}</h1>
      {theCase.description && <p className="mb-6 text-gray-600">{theCase.description}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Left column: documents */}
        <div className="flex flex-col gap-6">
          <form action={addDocument} className={`${card} flex flex-col gap-3`}>
            <h2 className="font-semibold">Add a document</h2>
            <input type="hidden" name="caseId" value={theCase.id} />
            <input name="title" placeholder="Document title" className={input} required />
            <textarea name="textBody" placeholder="Paste the document text here" rows={5} className={input} />
            <button className={button}>Add document</button>
          </form>

          <section className={card}>
            <h2 className="mb-3 font-semibold">Documents</h2>
            {theCase.documents.length === 0 ? (
              <p className="text-gray-500">No documents yet.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {theCase.documents.map((d) => (
                  <li key={d.id} className="rounded-lg border p-3 hover:bg-gray-50">
                    <a href={`/documents/${d.id}`} className="font-semibold">
                      {d.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right column: citations and timeline */}
        <div className="flex flex-col gap-6">
          <form action={addCitation} className={`${card} flex flex-col gap-3`}>
            <h2 className="font-semibold">Add a citation</h2>
            <input type="hidden" name="caseId" value={theCase.id} />
            <input name="reference" placeholder="e.g. Smith v. Jones, 123 U.S. 456 (1990)" className={input} required />
            <select name="documentId" className={input}>
              <option value="">No linked document</option>
              {theCase.documents.map((d) => (
                <option key={d.id} value={d.id}>{d.title}</option>
              ))}
            </select>
            <button className={button}>Add citation</button>
          </form>

          <section className={card}>
            <h2 className="mb-3 font-semibold">Citations</h2>
            {theCase.citations.length === 0 ? (
              <p className="text-gray-500">No citations yet.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {theCase.citations.map((c) => (
                  <li key={c.id} className="rounded-lg border p-3">
                    {c.reference}
                    {c.document && (
                      <span className="block text-sm text-gray-500">Source: {c.document.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <form action={addEvent} className={`${card} flex flex-col gap-3`}>
            <h2 className="font-semibold">Add a timeline event</h2>
            <input type="hidden" name="caseId" value={theCase.id} />
            <input name="eventDate" type="date" className={input} required />
            <input name="description" placeholder="What happened?" className={input} required />
            <select name="documentId" className={input}>
              <option value="">No linked document</option>
              {theCase.documents.map((d) => (
                <option key={d.id} value={d.id}>{d.title}</option>
              ))}
            </select>
            <button className={button}>Add event</button>
          </form>

          <section className={card}>
            <h2 className="mb-3 font-semibold">Timeline</h2>
            {theCase.timelines.length === 0 ? (
              <p className="text-gray-500">No timeline events yet.</p>
            ) : (
              <ol className="flex flex-col gap-3 border-l-2 pl-4">
                {theCase.timelines.map((e) => (
                  <li key={e.id}>
                    <span className="font-semibold">
                      {e.eventDate.toISOString().slice(0, 10)}
                    </span>
                    <span className="block">{e.description}</span>
                    {e.document && (
                      <span className="block text-sm text-gray-500">Source: {e.document.title}</span>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </Shell>
  );
}