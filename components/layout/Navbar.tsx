'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Globe,
  ChevronDown,
  Layers,
  Upload,
  FileText,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { itemCount } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/gallery', label: t('nav.gallery') },
    { href: '/materials', label: t('nav.materials') },
    { href: '/portfolio', label: t('nav.portfolio') },
    { href: '/about', label: t('nav.about') },
    { href: '/contact', label: t('nav.contact') },
  ];

  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-md'
    : 'bg-transparent';

  const textColor = scrolled || !isHome ? 'text-gray-800' : 'text-white';
  const logoColor = scrolled || !isHome ? 'text-[#111827]' : 'text-white';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className={`font-bold text-lg leading-none block ${logoColor}`}>
                Ink Fusion
              </span>
              <span className={`text-xs leading-none ${scrolled || !isHome ? 'text-gray-500' : 'text-white/70'}`}>
                Printing Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  pathname === link.href
                    ? `${scrolled || !isHome ? 'text-[#1E40AF] bg-blue-50' : 'text-white bg-white/20'}`
                    : textColor
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${textColor}`}
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Quick Actions Dropdown */}
            <div className="hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`gap-1.5 ${textColor} hover:bg-white/10`}
                  >
                    <Upload className="w-4 h-4" />
                    <span className="text-sm font-medium">{t('nav.upload')}</span>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/upload" className="flex items-center gap-2">
                      <Upload className="w-4 h-4" /> {t('nav.upload')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/quote" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" /> {t('nav.quote')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/contact" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" /> {t('nav.contact')}
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <Button
                variant="ghost"
                size="sm"
                className={`relative ${textColor} hover:bg-white/10`}
              >
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-[#06B6D4] text-white border-0">
                    {itemCount > 9 ? '9+' : itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Account */}
            <Link href="/account">
              <Button
                variant="ghost"
                size="sm"
                className={`hidden md:flex ${textColor} hover:bg-white/10`}
              >
                <User className="w-5 h-5" />
              </Button>
            </Link>

            {/* CTA */}
            <Link href="/quote" className="hidden md:block">
              <Button
                size="sm"
                className="bg-[#06B6D4] hover:bg-[#0891B2] text-white font-semibold shadow-lg shadow-cyan-500/20 transition-all duration-200"
              >
                {t('nav.quote')}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${textColor} hover:bg-white/10`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-[#1E40AF] bg-blue-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 pb-1 border-t border-gray-100 flex items-center gap-3">
              <Link
                href="/upload"
                onClick={() => setIsOpen(false)}
                className="flex-1"
              >
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Upload className="w-4 h-4" /> {t('nav.upload')}
                </Button>
              </Link>
              <Link href="/quote" onClick={() => setIsOpen(false)} className="flex-1">
                <Button size="sm" className="w-full bg-[#06B6D4] hover:bg-[#0891B2] text-white gap-2">
                  <FileText className="w-4 h-4" /> {t('nav.quote')}
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-between px-4 py-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                <Globe className="w-4 h-4" />
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
              <Link href="/account" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" size="sm" className="gap-2 text-gray-600">
                  <User className="w-4 h-4" /> {t('nav.account')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
