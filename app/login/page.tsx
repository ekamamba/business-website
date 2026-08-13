import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

function LoginFormFallback() {
  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 h-5 w-32 animate-pulse rounded bg-gray-200" />
        <div className="h-12 animate-pulse rounded-lg bg-gray-200" />
      </div>

      <div>
        <div className="mb-2 h-5 w-24 animate-pulse rounded bg-gray-200" />
        <div className="h-12 animate-pulse rounded-lg bg-gray-200" />
      </div>

      <div className="h-12 animate-pulse rounded-lg bg-gray-200" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-600">
            Sign in to your DMK Consulting account.
          </p>
        </div>

        <Suspense fallback={<LoginFormFallback />}>
          <LoginForm />
        </Suspense>

        <div className="mt-8 border-t pt-6 text-center">
          <p className="text-sm text-gray-600">
            Don&apos;t have an account?
          </p>

          <Link
            href="/register"
            className="mt-2 inline-block font-semibold text-blue-600 hover:text-blue-700"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}