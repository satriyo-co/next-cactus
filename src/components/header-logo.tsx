import Link from 'next/link';
import Image from 'next/image';
import CactusLogo from '@/assets/cactooar_logo.webp';

export default function Header() {
	return (
		<div id="innerHeader" className="flex flex-col md:flex-row justify-center items-center md:p-4 max-w-[1200px] w-full">
			<div className="flex justify-start items-center">
				<Image className="block h-12 w-auto mx-auto" src={CactusLogo} alt="Logo Cactus Store" />
			</div>
		</div>
	);
}
