export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f7f3ec] text-[#1a2238]">
      <header className="flex items-center justify-between px-10 py-6">
        <p className="font-serif text-2xl leading-tight text-[#141c2e]">
          Legal
          <br />
          Casebook
        </p>
        <nav className="flex items-center gap-3 text-sm">
          <a href="/login" className="rounded-xl px-4 py-2 hover:bg-[#f1e9dc]">
            Log in
          </a>
          <a
            href="/signup"
            className="rounded-xl bg-[#141c2e] px-5 py-2 font-medium text-white hover:bg-[#1f2a44]"
          >
            Sign up
          </a>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-10 pb-24">
        <h1 className="font-serif text-6xl font-semibold leading-tight">
          Your cases, sources and timelines in one private workspace
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[#4a5063]">
          Organize case documents, keep your case law, follow events on a timeline,
          and write notes that trace back to the original file.
        </p>
        <div className="mt-10 flex gap-3">
          <a
            href="/signup"
            className="rounded-xl bg-[#141c2e] px-7 py-3.5 text-base font-medium text-white hover:bg-[#1f2a44]"
          >
            Create account
          </a>
          <a
            href="/login"
            className="rounded-xl border border-[#d9cfbd] bg-[#fffdf9] px-7 py-3.5 text-base font-medium hover:bg-[#f1e9dc]"
          >
            Log in
          </a>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-4 px-10 pb-16 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold">Documents</h2>
          <p className="mt-2 text-sm text-[#6b7080]">
            Keep the text of every case document in one place.
          </p>
        </div>
        <div className="rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold">Source-linked notes</h2>
          <p className="mt-2 text-sm text-[#6b7080]">
            Every note shows the document it came from.
          </p>
        </div>
        <div className="rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold">Private by design</h2>
          <p className="mt-2 text-sm text-[#6b7080]">
            Only you can open your own cases.
          </p>
        </div>
      </section>
    </main>
  );
}