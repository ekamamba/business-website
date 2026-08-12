import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const userName = session.user.name ?? "User";
  const userEmail = session.user.email ?? "";

  return (
    <main className="min-h-[80vh] bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-blue-600">
              DMK Consulting
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Welcome back, {userName}!
            </h1>

            <p className="mt-2 text-gray-600">
              You are successfully authenticated.
            </p>
          </div>

          <LogoutButton />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Your Account
            </h2>

            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="font-medium text-gray-700">
                  Name:
                </span>{" "}
                {userName}
              </p>

              <p>
                <span className="font-medium text-gray-700">
                  Email:
                </span>{" "}
                {userEmail}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Authentication
            </h2>

            <p className="mt-4 text-sm text-green-600">
              ● Authenticated
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Your Auth.js session is active.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Dashboard
            </h2>

            <p className="mt-4 text-sm text-gray-600">
              This dashboard is protected and requires authentication.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}