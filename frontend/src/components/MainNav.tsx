import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import UsernameMenu from "./UsernameMenu";

export default function MainNav() {
  const { isAuthenticated } = useAuth0();
  return (
    <div className="flex items-center gap-4">
      {isAuthenticated ? (
        <UsernameMenu />
      ) : (
        <Button
          asChild
          className="font-bold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-2.5 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <Link to="/login">Log in</Link>
        </Button>
      )}
    </div>
  );
}
