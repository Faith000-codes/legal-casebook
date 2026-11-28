import { redirect } from "next/navigation";
import { getUserId } from "../../session";
import { prisma } from "../../db";
import Shell from "../Shell";

const card = "rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm";
const heading = "mb-3 font-serif text-xl font-semibold";
const row = "rounded-xl border border-[#eee6d8] p-3 hover:bg-[#f1e9dc]";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const { q } = await searchParams;
  const term = (q || "").trim();
  const mine = { ownerId: userId };
  const contains = { contains: term, mode: "insensitive" as const };

  const [cases, documents, citations, events] = term
    ? await Promise.all([
        prisma.case.findMany({
          where: { ...mine, OR: [{ title: contains }, { description: contains }] },
        }),
        prisma.document.findMany({
          where: { case: mine, OR: [{ title: contains }, { textbody: contains }] },
          include: { case: true },
        }),
        prisma.citation.findMany({
          where: { case: mine, reference: contains },
          include: { case: true },
        }),
        prisma.timelineEvent.findMany({
          where: { case: mine, description: contains },
          include: { case: true },
        }),
      ])
    : [[], [], [], []];

  const total = cases.length + documents.length + citations.length + events.length;

  return (
    <Shell>
      <h1 className="mb-1 font-serif text-4xl font-semibold">Search</h1>
      <p className="mb-6 text-[#6b7080]">Results from your own cases only</p>
      <form className="mb-8 flex gap-2">
        <input
          name="q"
          defaultValue={term}
          placeholder="Search cases, documents, case law, events"
          className="flex-1 rounded-xl border border-[#e0d6c4] bg-white p-2.5 text-sm"
          required
        />
        <button className="rounded-xl bg-[#141c2e] px-5 text-sm font-medium text-white hover:bg-[#1f2a44]">
          Search
        </button>
      </form>

      {term && total === 0 && <p className="text-[#6b7080]">No results for "{term}".</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        {cases.length > 0 && (
          <section className={card}>
            <h2 className={heading}>Cases</h2>
            <ul className="flex flex-col gap-2">
              {cases.map((c) => (
                <li key={c.id} className={row}>
                  <a href={`/cases/${c.id}`}>{c.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {documents.length > 0 && (
          <section className={card}>
            <h2 className={heading}>Documents</h2>
            <ul className="flex flex-col gap-2">
              {documents.map((d) => (
                <li key={d.id} className={row}>
                  <a href={`/documents/${d.id}`}>{d.title}</a>
                  <span className="block text-sm text-[#6b7080]">In case: {d.case.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {citations.length > 0 && (
          <section className={card}>
            <h2 className={heading}>Case law</h2>
            <ul className="flex flex-col gap-2">
              {citations.map((c) => (
                <li key={c.id} className={row}>
                  <a href={`/cases/${c.caseId}`}>{c.reference}</a>
                  <span className="block text-sm text-[#6b7080]">In case: {c.case.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {events.length > 0 && (
          <section className={card}>
            <h2 className={heading}>Timeline events</h2>
            <ul className="flex flex-col gap-2">
              {events.map((e) => (
                <li key={e.id} className={row}>
                  <a href={`/cases/${e.caseId}`}>{e.description}</a>
                  <span className="block text-sm text-[#6b7080]">In case: {e.case.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Shell>
  );
}