import Link from 'next/link';

export default function BackToHome() {
	return (
		<Link href="/" className="mt-10 block text-center text-sm text-muted-foreground underline-offset-4 hover:underline">
			&lt;- back to home
		</Link>
	);
}
