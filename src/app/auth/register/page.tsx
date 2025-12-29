"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  IoMailOutline,
  IoLockClosedOutline,
  IoPersonOutline,
} from "react-icons/io5";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { registerUser } from "@/lib/actions/auth";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const result = await registerUser(formData);

    if (result.success && result.user) {
      setUser(result.user);
      router.push("/");
    } else {
      setError(result.error || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8 animate-slideUp">
          <div className="text-center mb-8 flex flex-col items-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <IoPersonOutline className="text-pink-500" /> Join Us!
            </h1>
            <p className="text-gray-600">
              Create your account to start shopping
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-600 text-sm">
                {error}
              </div>
            )}

            <Input
              name="name"
              type="text"
              label="Full Name"
              placeholder="Your name"
              required
              icon={<IoPersonOutline />}
            />

            <Input
              name="email"
              type="email"
              label="Email"
              placeholder="your@email.com"
              required
              icon={<IoMailOutline />}
            />

            <Input
              name="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              required
              minLength={6}
              icon={<IoLockClosedOutline />}
            />

            <Input
              name="confirmPassword"
              type="password"
              label="Confirm Password"
              placeholder="••••••••"
              required
              minLength={6}
              icon={<IoLockClosedOutline />}
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={loading}
            >
              Register
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-pink-500 font-bold hover:text-pink-600"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
