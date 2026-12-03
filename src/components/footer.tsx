import Link from 'next/link';
import Image from 'next/image';
import CactusLogo from '@/assets/cactooar_logo.webp';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
	return (
		<footer className="flex justify-center pt-10 py-15 lg:p-10 text-sm mt-20 border-t-3 border-double">
			<div className="innerFooter grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-10 w-full md:gap-[30px] max-w-[1200px] ">
				<div className="foot01 flex-2 md:col-span-3 lg:col-span-2">
					<Link href="/">
						<Image className="max-w-[200px] " src={CactusLogo} alt="Logo Cactus Store" />
					</Link>
					<div className="store-desc mt-5">
						<p>Cactus Store — toko kaktus hias pilihan untuk mempercantik ruanganmu. Tanaman sehat, pot cantik, dikirim aman ke seluruh Indonesia. </p>
					</div>
				</div>
				<div className="foot02 flex-1 lg:col-start-3 md:col-start-1 md:col-span-2 lg:col-span-1">
					<ul className="gap-1 flex-col flex">
						<li>
							<Link href="/" className="border-b-2 border-dotted">
								Home
							</Link>
						</li>
						<li>
							<Link href="/about" className="border-b-2 border-dotted">
								About
							</Link>
						</li>
						<li>
							<Link href="/blog" className="border-b-2 border-dotted">
								Blog
							</Link>
						</li>
						<li>
							<Link href="/" className="border-dotted">
								Privacy Policy
							</Link>
						</li>
					</ul>
				</div>
				<div className="foot03 flex-2 flex flex-col gap-2 md:col-span-2 lg:col-span-2">
					<div className="flex items-start gap-2 ">
						<MapPin size={16} className="mt-1 shrink-0" />
						<p>Jl Bumi Raya, Kel.Mangunharjo, Kec.Mbrosot, Jawa Tengah</p>
					</div>
					<div className="flex items-start gap-2">
						<Phone size={16} className="mt-1 shrink-0" />
						<p>(62) 271 1234567</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
