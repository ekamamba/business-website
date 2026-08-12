import LoginForm from "@/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-600">
            Sign in to your DMK Consulting account.
          </p>
        </div>

        <LoginForm />

        <div className="mt-8 border-t pt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?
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