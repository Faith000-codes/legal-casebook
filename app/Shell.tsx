import { logout } from "./actions";

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r bg-white p-5">
        <a href="/cases" className="mb-6 text-lg font-bold">
          Legal Casebook
        </a>
        <form action="/search" className="mb-6">
          <input
            name="q"
            placeholder="Search..."
            className="w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm"
            required
          />
        </form>
        <nav className="flex flex-col gap-1 text-sm">
          <a href="/cases" className="rounded-lg px-3 py-2 hover:bg-gray-100">
            All cases
          </a>
          <a href="/search" className="rounded-lg px-3 py-2 hover:bg-gray-100">
            Search
          </a>
        </nav>
        <form action={logout} className="mt-auto">
          <button className="w-full rounded-lg border px-3 py-2 text-sm hover:bg-gray-100">
            Log out
          </button>
        </form>
      </aside>
      <main className="min-w-0 flex-1 p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}