'use server';

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';

export type AuthState = {
	error?: string;
	success?: string;
	values?: {
		name?: string;
		email?: string;
	};
} | null;

export type SessionUser = {
	id: number;
	name: string;
	email: string;
};

const SESSION_COOKIE_NAME = 'cactus_session';

export async function registerAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
	const name = (formData.get('name') as string).trim();
	const email = (formData.get('email') as string).trim().toLowerCase();
	const password = formData.get('password') as string;
	const confirmPassword = formData.get('confirmPassword') as string;

	if (password !== confirmPassword) {
		return {
			error: 'Password dan konfirmasi password tidak cocok!',
			values: { name, email },
		};
	}

	if (password.length < 6) {
		return {
			error: 'Password minimal harus 6 karakter.',
			values: { name, email },
		};
	}

	try {
		const passwordHash = await bcrypt.hash(password, 10);

		await sql`
      INSERT INTO users (name, email, password_hash)
      VALUES (${name}, ${email}, ${passwordHash})
    `;

		return {
			success: `Akun ${name} berhasil terdaftar! Silakan menuju halaman Login.`,
		};
	} catch (err: unknown) {
		if ((err as { code?: string })?.code === '23505') {
			return {
				error: 'Email ini sudah terdaftar. Silakan gunakan email lain atau login.',
				values: { name, email },
			};
		}

		console.error('Register DB Error:', err);
		return {
			error: 'Terjadi kesalahan pada server. Coba lagi beberapa saat.',
			values: { name, email },
		};
	}
}

export async function loginAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
	const email = (formData.get('email') as string).trim().toLowerCase();
	const password = formData.get('password') as string;

	if (!email || !password) {
		return {
			error: 'Email dan password wajib diisi.',
			values: { email },
		};
	}

	let authenticatedUser: SessionUser | null = null;

	try {
		const users = await sql`
      SELECT id, name, email, password_hash
      FROM users
      WHERE email = ${email}
      LIMIT 1
    `;

		const user = users[0];

		if (!user) {
			return {
				error: 'Email atau password salah.',
				values: { email },
			};
		}

		const isPasswordValid = await bcrypt.compare(password, user.password_hash);

		if (!isPasswordValid) {
			return {
				error: 'Email atau password salah.',
				values: { email },
			};
		}

		authenticatedUser = {
			id: user.id,
			name: user.name,
			email: user.email,
		};
	} catch (err) {
		console.error('Login DB Error:', err);
		return {
			error: 'Terjadi kesalahan saat mencoba masuk. Coba lagi nanti.',
			values: { email },
		};
	}

	// Simpan sesi ke HTTP-only Cookie (di Next.js 15+, cookies() bersifat async)
	const cookieStore = await cookies();
	cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(authenticatedUser), {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 7, // Berlaku 7 hari
	});

	// Arahkan langsung ke halaman Beranda setelah login sukses
	redirect('/');
}

export async function logoutAction() {
	const cookieStore = await cookies();
	cookieStore.delete(SESSION_COOKIE_NAME);
	redirect('/login');
}

export async function getCurrentUser(): Promise<SessionUser | null> {
	const cookieStore = await cookies();
	const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

	if (!sessionCookie?.value) {
		return null;
	}

	try {
		return JSON.parse(sessionCookie.value) as SessionUser;
	} catch {
		return null;
	}
}
