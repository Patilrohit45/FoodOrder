import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";


export default function MobileNavLinks() {
    const { logout } = useAuth0();
  return (
    <div className="flex flex-col space-y-3">
        <Link 
          to="/user-profile" 
          className="flex items-center font-semibold text-slate-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-2.5 rounded-lg transition-colors"
        >
            User Profile
        </Link>
        <Button 
          className="w-full flex items-center justify-center px-4 font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-xl transition-colors"
          onClick={() => logout()}
        >
            Log Out
        </Button>
    </div>
  );
}
