'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES, APP_NAME } from '@/lib/utils/constants';

export function Header() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: ROUTES.HOME },
        { name: 'Search', href: ROUTES.SEARCH },
        { name: 'Upload', href: ROUTES.UPLOAD },
        { name: 'Jobs', href: ROUTES.JOBS },
    ];

    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href={ROUTES.HOME} className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                            V
                        </div>
                        <span className="text-xl font-bold text-gray-900">{APP_NAME}</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="flex gap-6">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors ${isActive
                                        ? 'text-blue-600'
                                        : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User menu placeholder */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 rounded-lg hover:bg-gray-100">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
