import { ChangePasswordForm } from "@/components/TeamForms";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <div className="max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">My account</h1>
        <p className="mt-1 text-sm text-muted">
          {user.full_name} · {user.email} · <span className="capitalize">{user.role}</span>
        </p>
      </div>
      <section className="card p-5 sm:p-6">
        <h2 className="mb-4 font-semibold">Change password</h2>
        <ChangePasswordForm />
      </section>
    </div>
  );
}
