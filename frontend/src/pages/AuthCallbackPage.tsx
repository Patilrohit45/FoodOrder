import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCreateMyUser } from "../api/MyUserApi";

const AuthCallbackPage = () => {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth0();
  const { createUser } = useCreateMyUser();

  const hasCreateUser = useRef(false);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (user?.sub && user?.email && !hasCreateUser.current) {
      createUser({ auth0Id: user.sub, email: user.email });
      hasCreateUser.current = true;
    }
    navigate("/");
  }, [createUser, isLoading, navigate, user]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 px-6 text-center">
      <div className="rounded-3xl border border-orange-100 bg-white px-10 py-12 shadow-xl shadow-orange-100/70">
        <Loader2 className="mx-auto h-10 w-10 animate-spin text-orange-500" />
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">
          Signing you in
        </h1>
        <p className="mt-2 max-w-sm text-slate-600">
          Hang tight while we finish setting up your OrderEats account.
        </p>
      </div>
    </div>
  );
};

export default AuthCallbackPage;
