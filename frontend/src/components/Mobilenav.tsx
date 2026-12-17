import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { CircleUserRound, Menu } from "lucide-react";
import { Separator } from "@radix-ui/react-separator";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import MobileNavLinks from "./MobileNavLinks";
("./ui/sheet");

export default function Mobilenav() {
  const { isAuthenticated, loginWithRedirect, user } = useAuth0();

  return (
    <Sheet>
      <SheetTrigger className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
        <Menu className="h-6 w-6 text-orange-600" />
      </SheetTrigger>
      <SheetContent className="space-y-4 px-6">
        <SheetTitle className="text-left">
          {isAuthenticated ? (
            <span className="flex items-center font-bold text-slate-800 gap-2 text-base">
              <CircleUserRound className="h-6 w-6 text-orange-500" />
              <span className="truncate">{user?.email}</span>
            </span>
          ) : (
            <span className="text-xl font-bold text-slate-800">Welcome to OrderEats!</span>
          )}
        </SheetTitle>
        <Separator className="my-2" />
        <SheetDescription className="flex flex-col gap-4 text-slate-600">
          {isAuthenticated ? (
            <MobileNavLinks />
          ) : (
            <Button
              className="w-full font-bold bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-xl shadow"
              onClick={() => loginWithRedirect()}
            >
              Log In
            </Button>
          )}
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );
}
