import Link from 'next/link';
import Image from 'next/image';
import CactusLogo from '@/assets/cactooar_logo.webp';
import { NavBar } from '@/components/navbar';
import { getCurrentUser } from '@/lib/auth-actions';

export default async function Header() {
	const user = await getCurrentUser();

	return (
		<div id="innerHeader" className="flex flex-col md:flex-row justify-between items-center gap-4 py-4 md:p-4 max-w-[1200px] w-full">
			<div className="flex justify-start items-center">
				<Link href="/">
					<Image className="block h-7 w-auto mr-auto" src={CactusLogo} alt="Logo Cactus Store" />
				</Link>
			</div>
			<NavBar user={user} />
		</div>
	);
}
