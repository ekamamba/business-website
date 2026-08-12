import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Create Your Account
          </h1>

          <p className="mt-2 text-gray-600">
            Join DMK Consulting today.
          </p>
        </div>

        <RegisterForm />

        <div className="mt-8 border-t pt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?
          </p>

          <a
            href="/login"
            className="mt-2 inline-block font-semibold text-blue-600 hover:text-blue-700"
          >
            Sign In
          </a>
        </div>
      </div>
    </div>
  );
}