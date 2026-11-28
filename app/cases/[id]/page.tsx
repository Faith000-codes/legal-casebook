import { notFound, redirect } from "next/navigation";
import { getUserId } from "../../../session";
import { prisma } from "../../../db";
import { addDocument, addCitation, addEvent } from "../../actions";
import Shell from "../../Shell";

const card = "rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm";
const field = "rounded-xl border border-[#e0d6c4] bg-white p-2.5 text-sm";
const primary =
  "w-fit rounded-xl bg-[#141c2e] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1f2a44]";
const addButton =
  "cursor-pointer list-none rounded-full border border-[#d9cfbd] px-4 py-1 text-sm hover:bg-[#f1e9dc] [&::-webkit-details-marker]:hidden";
const count = "rounded-full bg-[#f1e9dc] px-2.5 py-0.5 text-xs text-[#6b7080]";
const formBox = "mt-4 flex flex-col gap-3 rounded-xl bg-[#f1e9dc] p-4";
const summaryRow =
  "flex list-none items-center gap-3 [&::-webkit-details-marker]:hidden";
const heading = "font-serif text-xl font-semibold";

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
      <nav className="mb-4 text-sm text-[#6b7080]">
        <a href="/cases" className="hover:underline">Cases</a>
        <span className="mx-2">&rsaquo;</span>
        <span>{theCase.title}</span>
      </nav>
      <h1 className="font-serif text-4xl font-semibold">{theCase.title}</h1>
      {theCase.description && (
        <p className="mt-2 font-serif text-lg italic text-[#4a5063]">{theCase.description}</p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Documents */}
        <section className={card}>
          <details>
            <summary className={summaryRow}>
              <h2 className={heading}>Documents</h2>
              <span className={count}>{theCase.documents.length}</span>
              <span className={`${addButton} ml-auto`}>+ Add</span>
            </summary>
            <form action={addDocument} className={formBox}>
              <input type="hidden" name="caseId" value={theCase.id} />
              <input name="title" placeholder="Document title" className={field} required />
              <textarea name="textBody" placeholder="Paste the document text here" rows={5} className={field} />
              <button className={primary}>Save document</button>
            </form>
          </details>
          {theCase.documents.length === 0 ? (
            <p className="mt-4 text-[#6b7080]">No documents yet.</p>
          ) : (
            <ul className="mt-4 flex flex-col">
              {theCase.documents.map((d) => (
                <li key={d.id} className="border-t border-[#eee6d8]">
                  <a
                    href={`/documents/${d.id}`}
                    className="flex items-center justify-between py-3 font-medium hover:text-[#6b7080]"
                  >
                    <span>{d.title}</span>
                    <span aria-hidden="true" className="text-xl text-[#9a9486]">&rsaquo;</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Case law */}
        <section className={card}>
          <details>
            <summary className={summaryRow}>
              <h2 className={heading}>Case law</h2>
              <span className={count}>{theCase.citations.length}</span>
              <span className={`${addButton} ml-auto`}>+ Add</span>
            </summary>
            <form action={addCitation} className={formBox}>
              <input type="hidden" name="caseId" value={theCase.id} />
              <input name="reference" placeholder="e.g. Smith v. Jones, 123 U.S. 456 (1990)" className={field} required />
              <select name="documentId" className={field}>
                <option value="">No linked document</option>
                {theCase.documents.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
              <button className={primary}>Save case law</button>
            </form>
          </details>
          {theCase.citations.length === 0 ? (
            <p className="mt-4 text-[#6b7080]">No case law yet.</p>
          ) : (
            <ul className="mt-4 flex flex-col">
              {theCase.citations.map((c) => (
                <li key={c.id} className="border-t border-[#eee6d8] py-3">
                  <span className="font-serif">{c.reference}</span>
                  {c.document && (
                    <span className="block text-sm text-[#6b7080]">Source: {c.document.title}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Timeline */}
      <section className={`${card} mt-6`}>
        <details>
          <summary className={summaryRow}>
            <h2 className={heading}>Timeline</h2>
            <span className={count}>{theCase.timelines.length}</span>
            <span className={`${addButton} ml-auto`}>+ Add</span>
          </summary>
          <form action={addEvent} className={formBox}>
            <input type="hidden" name="caseId" value={theCase.id} />
            <input name="eventDate" type="date" className={field} required />
            <input name="description" placeholder="What happened?" className={field} required />
            <select name="documentId" className={field}>
              <option value="">No linked document</option>
              {theCase.documents.map((d) => (
                <option key={d.id} value={d.id}>{d.title}</option>
              ))}
            </select>
            <button className={primary}>Save event</button>
          </form>
        </details>
        {theCase.timelines.length === 0 ? (
          <p className="mt-4 text-[#6b7080]">No timeline events yet.</p>
        ) : (
          <ol className="ml-1 mt-5 flex flex-col gap-5 border-l border-[#d9cfbd] pl-6">
            {theCase.timelines.map((e) => (
              <li key={e.id} className="relative">
                <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-[#141c2e]" />
                <span className="font-serif font-semibold">
                  {e.eventDate.toISOString().slice(0, 10)}
                </span>
                <span className="block">{e.description}</span>
                {e.document && (
                  <span className="block text-sm text-[#6b7080]">Source: {e.document.title}</span>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </Shell>
  );
}