
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, ShoppingCart, LogOut, LayoutDashboard, MapPin, User as UserIcon, ChevronDown } from 'lucide-react';
import type { NavItem as NavItemType } from '@/types';
import NavItem from './NavItem';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { indianMajorCities } from '@/lib/mock-data';
import { useCart } from '@/context/CartContext';

const navItems: NavItemType[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/artists', label: 'Services' }, 
  { href: '/store', label: 'Shop' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [userType, setUserType] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>('Mumbai');
  const router = useRouter();
  const { cartCount } = useCart();

  useEffect(() => {
    const checkLoginStatus = () => {
      if (typeof window !== 'undefined') {
        const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
        const storedUserName = localStorage.getItem('userName');
        const storedUserType = localStorage.getItem('userType');
        setIsLoggedIn(loggedInStatus);
        setUserName(storedUserName);
        setUserType(storedUserType);
        
        const storedLocation = localStorage.getItem('selectedLocation');
        if (storedLocation) {
          setSelectedLocation(storedLocation);
        } else {
          localStorage.setItem('selectedLocation', 'Mumbai'); // Default if not set
        }
      }
    };

    checkLoginStatus(); 

    const handleStorageChange = () => {
      checkLoginStatus();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage-changed', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-changed', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userType');
    setIsLoggedIn(false);
    setUserName(null);
    setUserType(null);
    window.dispatchEvent(new Event('local-storage-changed'));
    router.push('/');
    router.refresh(); 
  };

  const handleLocationChange = (location: string) => {
    setSelectedLocation(location);
    if (typeof window !== 'undefined') {
      localStorage.setItem('selectedLocation', location);
      window.dispatchEvent(new Event('local-storage-changed')); 
    }
  };

  const dashboardUrl = userType === 'artist' ? '/dashboard/artist' : '/dashboard/user';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex items-center gap-4 mr-6">
          <Link href="/" className="flex items-center">
            <span className="font-bold text-xl text-primary">Imperial Viraasat</span>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-sm font-medium text-muted-foreground hover:text-primary">
                <MapPin className="h-4 w-4 mr-1" />
                {selectedLocation}
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {indianMajorCities.map((city) => (
                <DropdownMenuItem key={city} onClick={() => handleLocationChange(city)}>
                  {city}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium flex-grow justify-center">
          {navItems.map((item) => (
            <NavItem key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Shopping Cart</span>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>
          {isLoggedIn ? (
            <>
              <span className="hidden lg:inline text-sm text-muted-foreground">Welcome, {userName || 'User'}!</span>
              {userType && (
                <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex">
                  <Link href={dashboardUrl}>
                    <LayoutDashboard className="h-5 w-5" />
                    <span className="sr-only">Dashboard</span>
                  </Link>
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={handleLogout} className="hidden md:inline-flex">
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex items-center text-muted-foreground hover:text-primary">
                <Link href="/auth/user-login">
                  <UserIcon className="h-4 w-4 mr-1" /> User Login
                </Link>
              </Button>
              <Button size="sm" asChild className="hidden md:inline-flex">
                <Link href="/auth/artist-login">Artist Login</Link>
              </Button>
            </>
          )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {isLoggedIn && (
                  <div className="px-2 py-1 text-lg text-muted-foreground">Welcome, {userName || 'User'}!</div>
                )}
                {navItems.map((item) => (
                  <SheetClose asChild key={item.label}>
                    <Link
                      href={item.href}
                      className="block px-2 py-1 text-lg hover:underline"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                {isLoggedIn && userType && (
                  <SheetClose asChild>
                     <Link href={dashboardUrl} className="flex items-center px-2 py-1 text-lg hover:underline">
                        <LayoutDashboard className="mr-2 h-5 w-5" /> Dashboard
                     </Link>
                  </SheetClose>
                )}
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                   {isLoggedIn ? (
                     <SheetClose asChild>
                       <Button variant="outline" onClick={handleLogout}>
                         <LogOut className="mr-2 h-4 w-4" /> Logout
                       </Button>
                     </SheetClose>
                   ) : (
                     <>
                       <SheetClose asChild>
                         <Button variant="ghost" asChild className="flex items-center justify-start text-left">
                           <Link href="/auth/user-login">
                            <UserIcon className="h-4 w-4 mr-2" /> User Login
                           </Link>
                         </Button>
                       </SheetClose>
                       <SheetClose asChild>
                         <Button asChild>
                           <Link href="/auth/artist-login">Artist Login</Link>
                         </Button>
                       </SheetClose>
                     </>
                   )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
