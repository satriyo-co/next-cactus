'use client';

import { useActionState } from 'react';
import { loginAction } from '@/lib/auth-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import BackToHome from '@/components/backtohome';

export default function LoginPage() {
	// Menghubungkan form ke loginAction di server
	const [state, formAction, isPending] = useActionState(loginAction, null);

	return (
		<div className="max-w-md mx-auto mt-5">
			<Card className="max-w-md mx-auto mt-5 p-10">
				<CardHeader>
					<CardTitle className="text-center mb-4">Masuk ke Akun</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<form action={formAction} className="space-y-4">
						<div className="grid grid-cols-[90px_1fr] items-center gap-x-2 gap-y-4">
							<Label htmlFor="email" className="my-2">
								Email
							</Label>
							<Input id="email" name="email" type="email" placeholder="nama@emailmu.com" required />

							<Label htmlFor="password" className="my-2">
								Password
							</Label>
							<Input id="password" name="password" type="password" placeholder="password-mu" required />
						</div>

						{/* Kotak pesan ERROR jika login gagal */}
						{state?.error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 text-center">{state.error}</p>}

						{/* Kotak pesan SUKSES jika validasi berhasil */}
						{state?.success && <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg p-3 text-center">{state.success}</p>}

						{/* Tombol nonaktif otomatis saat sedang mengirim data */}
						<Button type="submit" disabled={isPending} className="w-full py-5">
							{isPending ? 'Memproses...' : 'Login'}
						</Button>
					</form>

					<p className="text-center text-sm text-muted-foreground">
						Don&apos;t have an account?{' '}
						<Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
							Register
						</Link>
					</p>
				</CardContent>
			</Card>
			<BackToHome />
		</div>
	);
}
