import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-600">
            Sign in to access your dashboard.
          </p>
        </div>

        <LoginForm />

        <div className="mt-8 border-t pt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?
          </p>

          <a
            href="/register"
            className="mt-2 inline-block font-semibold text-blue-600 hover:text-blue-700"
          >
            Create an Account
          </a>
        </div>
      </div>
    </div>
  );
}