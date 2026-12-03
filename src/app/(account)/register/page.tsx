'use client';

import { useActionState } from 'react';
import { registerAction } from '@/lib/auth-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import BackToHome from '@/components/backtohome';

export default function RegisterPage() {
	// state = balasan { error / success } dari server
	// formAction = fungsi pembungkus yang dipasang ke <form action={...}>
	// isPending = true saat server sedang memproses data
	const [state, formAction, isPending] = useActionState(registerAction, null);

	return (
		<div className="max-w-md mx-auto mt-5">
			<Card className="p-10">
				<CardHeader>
					<CardTitle className="text-center mb-4">Buat Akun Baru</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<form action={formAction} className="space-y-4">
						<div className="grid grid-cols-[120px_1fr] items-center gap-x-2 gap-y-4">
							<Label htmlFor="name" className="my-2">
								Nama
							</Label>
							<Input id="name" name="name" type="text" placeholder="nama lengkap" defaultValue={state?.values?.name} required />

							<Label htmlFor="email" className="my-2">
								Email
							</Label>
							<Input id="email" name="email" type="email" placeholder="nama@emailmu.com" defaultValue={state?.values?.email} required />

							<Label htmlFor="password" className="my-2">
								Password
							</Label>
							<Input id="password" name="password" type="password" placeholder="password-mu" required />

							<Label htmlFor="confirmPassword" className="my-2">
								Konfirmasi
							</Label>
							<Input id="confirmPassword" name="confirmPassword" type="password" placeholder="ulangi password" required />
						</div>

						{/* Tampilkan pesan ERROR jika ada */}
						{state?.error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 text-center">{state.error}</p>}

						{/* Tampilkan pesan SUKSES jika berhasil */}
						{state?.success && <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg p-3 text-center">{state.success}</p>}

						{/* Tombol otomatis nonaktif saat sedang loading (isPending) */}
						<Button type="submit" disabled={isPending} className="w-full py-5">
							{isPending ? 'Memproses...' : 'Register'}
						</Button>
					</form>

					<p className="text-center text-sm text-muted-foreground">
						Already have an account?{' '}
						<Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
							Login
						</Link>
					</p>
				</CardContent>
			</Card>
			<BackToHome />
		</div>
	);
}
