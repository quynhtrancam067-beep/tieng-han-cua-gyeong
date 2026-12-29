import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'tiếng Hàn của 경', description: 'Không gian học tiếng Hàn cá nhân của 경.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
