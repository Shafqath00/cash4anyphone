"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { Lock } from "lucide-react";
import { loginAction } from "./actions";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin/products";

  const [state, formAction, pending] = useActionState(loginAction, { error: "" });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-emerald-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-sm text-gray-400 mt-1">Cash4AnyPhone</p>
        </div>

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="from" value={from} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
            <input
              type="password"
              name="password"
              required
              autoFocus
              placeholder="Enter admin password"
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400"
            />
          </div>
          {state.error && (
            <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">{state.error}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
