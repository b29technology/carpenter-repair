import { redirect } from "next/navigation";
import BrandMark from "@/components/BrandMark";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";
import { loginAction } from "../actions";
import { btnDark, inputCls } from "../_components/ui";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const { e } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-[#EFE8DD] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <BrandMark className="h-10 w-10" />
          <div className="text-lg font-black">Admin login</div>
        </div>
        {!adminEnabled() ? (
          <p className="text-sm text-[#5A5046]">
            Set <code>ADMIN_PASSWORD</code> (8+ characters) in the environment to turn on the admin panel.
          </p>
        ) : (
          <form action={loginAction} className="space-y-3">
            <input
              type="password"
              name="password"
              required
              autoFocus
              autoComplete="current-password"
              placeholder="Password"
              className={inputCls}
            />
            {e === "1" && <p className="text-sm text-red-600">Wrong password.</p>}
            {e === "wait" && <p className="text-sm text-red-600">Too many tries. Wait 15 minutes.</p>}
            <SubmitButton className={`${btnDark} w-full`} pendingText="Logging in…">Log in</SubmitButton>
          </form>
        )}
      </div>
    </main>
  );
}
