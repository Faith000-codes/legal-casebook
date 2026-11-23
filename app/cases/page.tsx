import { redirect } from "next/navigation";
import { getUserId } from "../../session";
import { prisma } from "../../db";
import { createCase } from "../actions";
import Shell from "../Shell";

export default async function CasesPage() {
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const cases = await prisma.case.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Shell>
      <h1 className="mb-6 text-2xl font-bold">My cases</h1>

      <form action={createCase} className="mb-8 flex flex-col gap-3 rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="font-semibold">New case</h2>
        <input name="title" placeholder="Case title" className="rounded-lg border p-2" required />
        <textarea name="description" placeholder="Short description (optional)" className="rounded-lg border p-2" />
        <button className="w-fit rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700">
          Create case
        </button>
      </form>
    </Shell>
  );
}