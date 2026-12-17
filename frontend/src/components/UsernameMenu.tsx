import { useAuth0 } from '@auth0/auth0-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Separator } from '@radix-ui/react-separator';
import { CircleUserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export default function UsernameMenu() {
    const {user,logout} = useAuth0();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className='flex items-center px-4 py-2 font-bold hover:text-orange-500 gap-2 rounded-full bg-orange-50/80 border border-orange-200/60 shadow-sm transition-all duration-200'>
        <CircleUserRound className='text-orange-500 h-5 w-5'/>
        <span className='text-slate-700 max-w-[160px] truncate'>{user?.email}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56 bg-white border border-slate-100 shadow-xl rounded-xl p-2'>
        <DropdownMenuItem className='rounded-lg focus:bg-orange-50 cursor-pointer'>
        <Link to="/user-profile" className="font-bold text-slate-700 hover:text-orange-500 w-full py-1 px-2">
            User Profile
        </Link>
        </DropdownMenuItem>
        <Separator className="my-1 bg-slate-100" />
        <DropdownMenuItem className='focus:bg-transparent p-0 pt-1'>
            <Button className='w-full font-bold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg shadow-md transition-all' onClick={() => logout()}>Log Out</Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
