import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addDocument, addCitation, addEvent } from "../../actions";
import Shell from "../../Shell";

const card = "rounded-xl border bg-white p-5 shadow-sm";
const input = "rounded-lg border p-2";
const button = "w-fit rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700";
const addButton =
  "cursor-pointer list-none rounded-lg border px-3 py-1 text-sm hover:bg-gray-100 [&::-webkit-details-marker]:hidden";
const count = "rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600";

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

      <div className="mt-6 flex flex-col gap-6">
        {/* Documents */}
        <section className={card}>
          <details>
            <summary className="flex list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
              <h2 className="font-semibold">Documents</h2>
              <span className={count}>{theCase.documents.length}</span>
              <span className={`${addButton} ml-auto`}>+ Add</span>
            </summary>
            <form action={addDocument} className="mt-4 flex flex-col gap-3 rounded-lg bg-gray-50 p-4">
              <input type="hidden" name="caseId" value={theCase.id} />
              <input name="title" placeholder="Document title" className={input} required />
              <textarea name="textBody" placeholder="Paste the document text here" rows={5} className={input} />
              <button className={button}>Save document</button>
            </form>
          </details>
          {theCase.documents.length === 0 ? (
            <p className="mt-3 text-gray-500">No documents yet.</p>
          ) : (
            <ul className="mt-3 flex flex-col">
              {theCase.documents.map((d) => (
                <li key={d.id} className="border-t py-3">
                  <a href={`/documents/${d.id}`} className="font-medium hover:underline">
                    {d.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Case law */}
        <section className={card}>
          <details>
            <summary className="flex list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
              <h2 className="font-semibold">Case law</h2>
              <span className={count}>{theCase.citations.length}</span>
              <span className={`${addButton} ml-auto`}>+ Add</span>
            </summary>
            <form action={addCitation} className="mt-4 flex flex-col gap-3 rounded-lg bg-gray-50 p-4">
              <input type="hidden" name="caseId" value={theCase.id} />
              <input name="reference" placeholder="e.g. Smith v. Jones, 123 U.S. 456 (1990)" className={input} required />
              <select name="documentId" className={input}>
                <option value="">No linked document</option>
                {theCase.documents.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
              <button className={button}>Save case law</button>
            </form>
          </details>
          {theCase.citations.length === 0 ? (
            <p className="mt-3 text-gray-500">No case law yet.</p>
          ) : (
            <ul className="mt-3 flex flex-col">
              {theCase.citations.map((c) => (
                <li key={c.id} className="border-t py-3">
                  {c.reference}
                  {c.document && (
                    <span className="block text-sm text-gray-500">Source: {c.document.title}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Timeline */}
        <section className={card}>
          <details>
            <summary className="flex list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
              <h2 className="font-semibold">Timeline</h2>
              <span className={count}>{theCase.timelines.length}</span>
              <span className={`${addButton} ml-auto`}>+ Add</span>
            </summary>
            <form action={addEvent} className="mt-4 flex flex-col gap-3 rounded-lg bg-gray-50 p-4">
              <input type="hidden" name="caseId" value={theCase.id} />
              <input name="eventDate" type="date" className={input} required />
              <input name="description" placeholder="What happened?" className={input} required />
              <select name="documentId" className={input}>
                <option value="">No linked document</option>
                {theCase.documents.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
              <button className={button}>Save event</button>
            </form>
          </details>
          {theCase.timelines.length === 0 ? (
            <p className="mt-3 text-gray-500">No timeline events yet.</p>
          ) : (
            <ol className="mt-3 flex flex-col gap-3 border-l-2 pl-4">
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
    </Shell>
  );
}