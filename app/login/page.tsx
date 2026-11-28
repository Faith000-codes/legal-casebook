import { login } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f3ec] p-8 text-[#1a2238]">
      <div className="w-full max-w-xl rounded-2xl border border-[#e8e0d2] bg-[#fffdf9] p-12 shadow-sm">
        <p className="mb-8 font-serif text-3xl leading-tight text-[#141c2e]">
          Legal
          <br />
          Casebook
        </p>
        <h1 className="mb-2 font-serif text-4xl font-semibold">Log in</h1>
        <p className="mb-8 text-base text-[#6b7080]">Access your private case records</p>

        {error && (
          <p className="mb-5 rounded-xl bg-[#f6e3df] px-4 py-3 text-sm text-[#8a2f22]">
            Wrong email or password.
          </p>
        )}

        <form action={login} className="flex flex-col gap-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="rounded-xl border border-[#e0d6c4] bg-white p-4 text-base"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="rounded-xl border border-[#e0d6c4] bg-white p-4 text-base"
            required
          />
          <button className="mt-2 rounded-xl bg-[#141c2e] px-6 py-4 text-base font-medium text-white hover:bg-[#1f2a44]">
            Log in
          </button>
        </form>

        <p className="mt-8 text-sm text-[#6b7080]">
          No account?{" "}
          <a href="/signup" className="font-medium text-[#141c2e] underline">
            Sign up
          </a>
        </p>
      </div>
    </main>
  );
}