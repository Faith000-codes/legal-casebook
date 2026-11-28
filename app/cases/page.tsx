import { redirect } from "next/navigation";
import { getUserId } from "../../session";
import { prisma } from "../../db";
import { createCase } from "../actions";
import Shell from "../Shell";

const card = "rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] shadow-sm";
const field = "rounded-xl border border-[#e0d6c4] bg-white p-2.5 text-sm";
const primary =
  "w-fit rounded-xl bg-[#141c2e] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1f2a44]";

export default async function CasesPage() {
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const cases = await prisma.case.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Shell>
      <h1 className="font-serif text-4xl font-semibold">Cases</h1>
      <p className="mb-8 mt-1 text-[#6b7080]">Your private legal case database</p>

      <form action={createCase} className={`${card} mb-8 flex flex-col gap-3 p-6`}>
        <h2 className="font-serif text-xl font-semibold">New case</h2>
        <input name="title" placeholder="Case title" className={field} required />
        <textarea name="description" placeholder="Short description (optional)" className={field} />
        <button className={primary}>Create case</button>
      </form>

      {cases.length === 0 ? (
        <p className="text-[#6b7080]">No cases yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {cases.map((c) => (
            <li key={c.id}>
              <a
                href={`/cases/${c.id}`}
                className={`${card} flex items-center justify-between gap-4 p-5 hover:bg-[#f1e9dc]`}
              >
                <span>
                  <span className="block font-serif text-lg font-semibold">{c.title}</span>
                  {c.description && (
                    <span className="mt-1 block text-sm text-[#6b7080]">{c.description}</span>
                  )}
                </span>
                <span aria-hidden="true" className="text-2xl text-[#9a9486]">&rsaquo;</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}