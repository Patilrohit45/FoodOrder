import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Clock3, Loader2, MapPin, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { Button } from "../components/ui/button";

export default function LoginPage() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const [pendingAction, setPendingAction] = useState<"login" | "signup" | null>(
    null
  );
  const [error, setError] = useState("");

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const startAuth = async (action: "login" | "signup") => {
    setError("");
    setPendingAction(action);
    try {
      await loginWithRedirect(
        action === "signup"
          ? { authorizationParams: { screen_hint: "signup" } }
          : undefined
      );
    } catch {
      setPendingAction(null);
      setError("We could not open the sign-in screen. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 lg:flex">
          <div className="absolute -left-16 top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-10 bottom-10 h-72 w-72 rounded-full bg-amber-200/20 blur-3xl" />
          <div className="relative z-10 flex h-full w-full flex-col p-12 text-white">
            <Link
              to="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-2xl font-bold tracking-tight backdrop-blur-sm transition hover:bg-white/25"
            >
              <UtensilsCrossed className="h-7 w-7 text-white" />
              OrderEats
            </Link>
            <div className="flex flex-1 items-center">
              <div className="max-w-lg space-y-8">
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-100">
                    Welcome back
                  </p>
                  <h1 className="text-5xl font-bold leading-tight">
                    Tuck into a takeaway today
                  </h1>
                  <p className="text-lg text-white/90">
                    Sign in to browse nearby restaurants, place orders, and follow
                    every delivery in one place.
                  </p>
                </div>
                <ul className="space-y-3 text-sm font-medium text-white/95">
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <MapPin className="h-4 w-4" />
                    </span>
                    Find restaurants near you
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <Clock3 className="h-4 w-4" />
                    </span>
                    Reorder favourites in a few taps
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center overflow-x-hidden px-4 py-10 sm:px-6 sm:py-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-between gap-3 lg:hidden">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-orange-600"
              >
                <UtensilsCrossed className="h-6 w-6" />
                OrderEats
              </Link>
              <Link
                to="/"
                className="shrink-0 text-sm font-medium text-slate-500 hover:text-orange-600"
              >
                Back home
              </Link>
            </div>

            <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xl shadow-orange-100/70 sm:p-8">
              <div className="mb-8 space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Secure sign in
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Log in to OrderEats
                </h2>
                <p className="text-slate-600">
                  Continue with your account to save addresses, reorder
                  favourites, and check out faster.
                </p>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </p>
              ) : null}

              <div className="space-y-3">
                <Button
                  type="button"
                  disabled={pendingAction !== null}
                  onClick={() => startAuth("login")}
                  className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-base font-bold text-white shadow-lg shadow-orange-200 transition hover:from-orange-600 hover:to-amber-600"
                >
                  {pendingAction === "login" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Opening sign in...
                    </>
                  ) : (
                    "Continue to sign in"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={pendingAction !== null}
                  onClick={() => startAuth("signup")}
                  className="h-12 w-full rounded-xl border-orange-200 text-base font-semibold text-orange-700 hover:bg-orange-50"
                >
                  {pendingAction === "signup" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Opening sign up...
                    </>
                  ) : (
                    "Create an account"
                  )}
                </Button>
              </div>

              <p className="mt-6 text-center text-sm text-slate-500">
                New here or already a regular? You can sign in or create an
                account on the next screen.
              </p>
            </div>

            <p className="mt-6 hidden text-center text-sm text-slate-500 lg:block">
              <Link to="/" className="font-medium text-orange-600 hover:underline">
                Return to the homepage
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
