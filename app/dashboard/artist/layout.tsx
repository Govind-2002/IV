
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, User, CalendarDays, DollarSign, LogOut, LayoutDashboard, CalendarOff } from 'lucide-react'; // Added CalendarOff
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const sidebarNavItems = [
  { title: 'Dashboard', href: '/dashboard/artist', icon: LayoutDashboard },
  { title: 'My Profile', href: '/dashboard/artist/profile', icon: User },
  { title: 'My Schedule', href: '/dashboard/artist/schedule', icon: CalendarDays },
  { title: 'My Availability', href: '/dashboard/artist/availability', icon: CalendarOff }, // New item
  { title: 'My Earnings', href: '/dashboard/artist/earnings', icon: DollarSign },
];

export default function ArtistDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userType');
    localStorage.removeItem('loggedInArtistId'); // Clear artist ID on logout
    window.dispatchEvent(new Event('local-storage-changed'));
    router.push('/');
  };

  return (
    <div className="flex min-h-[calc(100vh-10rem)]">
      <aside className="w-64 border-r p-4 space-y-4 flex flex-col">
        <div>
          <h2 className="text-xl font-semibold text-primary mb-6">Artist Dashboard</h2>
          <nav className="flex flex-col space-y-1">
            {sidebarNavItems.map((item) => (
              <Button
                key={item.title}
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full justify-start",
                  pathname === item.href && "font-semibold"
                )}
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Link>
              </Button>
            ))}
          </nav>
          <Separator className="my-4" />
          <Button variant="outline" className="w-full justify-start" asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Site
            </Link>
          </Button>
        </div>
        <Button variant="destructive" className="w-full justify-start mt-auto" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
        </Button>
      </aside>
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}
