import { logout } from "./actions";

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#f7f3ec] text-[#1a2238]">
      <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col overflow-y-auto bg-[#141c2e] px-5 py-7 text-[#e9e4d8]">
        <a href="/cases" className="mb-10 block font-serif text-2xl leading-tight">
          Legal
          <br />
          Casebook
        </a>
        <nav className="flex flex-col gap-1 text-sm">
          <a href="/cases" className="rounded-lg px-3 py-2.5 hover:bg-white/10">
            All cases
          </a>
          <a href="/search" className="rounded-lg px-3 py-2.5 hover:bg-white/10">
            Search
          </a>
        </nav>
        <form action={logout} className="mt-auto pt-6">
          <button className="w-full rounded-lg border border-white/30 px-3 py-2.5 text-center text-sm text-[#e9e4d8] hover:bg-white/10">
            Log out
          </button>
        </form>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="px-8 py-5">
          <form action="/search" className="max-w-xl">
            <input
              name="q"
              placeholder="Search cases, documents, case law, events..."
              className="w-full rounded-xl border border-[#e8e0d2] bg-[#fffdf9] px-4 py-2.5 text-sm shadow-sm placeholder:text-[#9a9486]"
              required
            />
          </form>
        </header>
        <main className="flex-1 px-8 pb-10">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}