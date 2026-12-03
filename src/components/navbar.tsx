'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getLinkClassName } from '@/lib/navigation';
import { logoutAction, type SessionUser } from '@/lib/auth-actions';

const links = [
	{ href: '/', label: 'Beranda' },
	{ href: '/products', label: 'Katalog' },
	{ href: '/cart', label: 'Keranjang' },
];

type NavBarProps = {
	user: SessionUser | null;
};

export function NavBar({ user }: NavBarProps) {
	const pathname = usePathname();

	return (
		<nav aria-label="Navigasi Utama" className="flex items-center gap-4 text-sm md:text-[16px]">
			{links.map((link) => (
				<span key={link.href} className="flex items-center gap-4">
					<Link href={link.href} className={getLinkClassName(pathname, link.href)}>
						{link.label}
					</Link>
					<span className="text-gray-500">/</span>
				</span>
			))}

			{user ? (
				<div className="flex items-center gap-3">
					<span className="font-medium text-foreground">Halo, {user.name}</span>
					<form action={logoutAction}>
						<button type="submit" className="text-red-600 hover:underline cursor-pointer font-medium">
							Logout
						</button>
					</form>
				</div>
			) : (
				<Link href="/login" className={getLinkClassName(pathname, '/login')}>
					Login
				</Link>
			)}
		</nav>
	);
}
