import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import UsernameMenu from "./UsernameMenu";

export default function MainNav() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  return (
    <div className="flex items-center gap-3">
      {isAuthenticated ? (
        <UsernameMenu />
      ) : (
        <Button
          className="font-bold bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full shadow-md transition-all duration-200"
          onClick={async () => await loginWithRedirect()}
        >
          Log In
        </Button>
      )}
    </div>
  );
}
