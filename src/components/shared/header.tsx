import Link from 'next/link';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <h1 className="text-xl font-semibold text-slate-900">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-indigo-100 text-sm font-medium text-indigo-700">
              MS
            </AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-slate-700">
            Kag. Maria Santos
          </span>
        </div>
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-700">
            Sign Out
          </Button>
        </Link>
      </div>
    </header>
  );
}
