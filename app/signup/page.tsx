import { signup } from "../actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-4 text-2xl font-bold">Create account</h1>
      {error && (
        <p className="mb-2 text-red-600">
          {error === "2"
            ? "That email is already used."
            : "Enter an email and a password of at least 8 characters."}
        </p>
      )}
      <form action={signup} className="flex flex-col gap-3">
        <input name="email" type="email" placeholder="Email" className="rounded border p-2" required />
        <input name="password" type="password" placeholder="Password" className="rounded border p-2" required />
        <button className="rounded bg-black p-2 text-white">Sign up</button>
      </form>
      <p className="mt-4 text-sm">
        Have an account? <a href="/login" className="underline">Log in</a>
      </p>
    </main>
  );
}
