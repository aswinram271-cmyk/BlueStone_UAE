import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const {
    language,
    setLanguage,
    t
  } = useLanguage();
  const location = useLocation();
  const navLinks = [{
    path: '/',
    label: t('nav.home')
  }, {
    path: '/about',
    label: t('nav.about')
  }, {
    path: '/services',
    label: t('nav.services'),
    children: [{
      path: '/services/welding',
      label: t('services.welding.title')
    }, {
      path: '/services/electrical',
      label: t('services.electrical.title')
    }, {
      path: '/services/fmcg',
      label: t('services.fmcg.title')
    }, {
      path: '/services/warehouse',
      label: t('services.warehouse.title')
    }, {
      path: '/services/pipeline',
      label: t('services.pipeline.title')
    }, {
      path: '/services/dewatering',
      label: t('services.dewatering.title')
    }, {
      path: '/services/fabrication',
      label: t('services.fabrication.title')
    }]
  }, {
    path: '/industries',
    label: t('nav.industries')
  }, {
    path: '/certifications',
    label: t('nav.certifications')
  }, {
    path: '/gallery',
    label: t('nav.gallery')
  }, {
    path: '/contact',
    label: t('nav.contact')
  }];
  const languages = [{
    code: 'en',
    label: 'English',
    flag: '🇬🇧'
  }, {
    code: 'ar',
    label: 'العربية',
    flag: '🇦🇪'
  }, {
    code: 'ml',
    label: 'മലയാളം',
    flag: '🇮🇳'
  }];
  const isActive = (path: string) => location.pathname === path;
  return <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-wide flex items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+971501234567" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">+971 50 123 4567</span>
            </a>
            <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
          
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-accent hover:bg-primary/80 gap-2">
                <Globe className="h-4 w-4" />
                <span>{languages.find(l => l.code === language)?.flag}</span>
                <span className="hidden sm:inline">{languages.find(l => l.code === language)?.label}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card">
              {languages.map(lang => <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code as 'en' | 'ar' | 'ml')} className={`cursor-pointer ${language === lang.code ? 'bg-accent/10 text-accent' : ''}`}>
                  <span className="mr-2">{lang.flag}</span>
                  {lang.label}
                </DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container-wide">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center shadow-gold">
              <span className="text-accent-foreground font-bold text-lg lg:text-xl">BS</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg lg:text-xl text-foreground leading-tight">Blue Stone</h1>
              <p className="text-xs text-muted-foreground">Solutions LLC</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => link.children ? <DropdownMenu key={link.path}>
                  <DropdownMenuTrigger asChild>
                    <button className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                        ${location.pathname.startsWith('/services') ? 'text-accent bg-accent/10' : 'text-foreground hover:text-accent hover:bg-accent/5'}`}>
                      {link.label}
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 bg-card">
                    <DropdownMenuItem asChild>
                      <Link to={link.path} className="cursor-pointer font-medium text-accent">
                        {t('services.viewAll')}
                      </Link>
                    </DropdownMenuItem>
                    {link.children.map(child => <DropdownMenuItem key={child.path} asChild>
                        <Link to={child.path} className={`cursor-pointer ${isActive(child.path) ? 'bg-accent/10 text-accent' : ''}`}>
                          {child.label}
                        </Link>
                      </DropdownMenuItem>)}
                  </DropdownMenuContent>
                </DropdownMenu> : <Link key={link.path} to={link.path} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${isActive(link.path) ? 'text-accent bg-accent/10' : 'text-foreground hover:text-accent hover:bg-accent/5'}`}>
                  {link.label}
                </Link>)}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold">
                {t('nav.getQuote')}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && <div className="lg:hidden bg-card border-t border-border animate-fade-in">
          <div className="container-wide py-4 space-y-2">
            {navLinks.map(link => link.children ? <div key={link.path}>
                  <button onClick={() => setIsServicesOpen(!isServicesOpen)} className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-colors">
                    {link.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isServicesOpen && <div className="ml-4 mt-1 space-y-1">
                      <Link to={link.path} className="block px-4 py-2 rounded-lg text-sm font-medium text-accent hover:bg-accent/10 transition-colors" onClick={() => setIsMenuOpen(false)}>
                        {t('services.viewAll')}
                      </Link>
                      {link.children.map(child => <Link key={child.path} to={child.path} className={`block px-4 py-2 rounded-lg text-sm transition-colors
                            ${isActive(child.path) ? 'text-accent bg-accent/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`} onClick={() => setIsMenuOpen(false)}>
                          {child.label}
                        </Link>)}
                    </div>}
                </div> : <Link key={link.path} to={link.path} className={`block px-4 py-3 rounded-lg transition-colors
                    ${isActive(link.path) ? 'text-accent bg-accent/10 font-medium' : 'text-foreground hover:bg-muted'}`} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </Link>)}
            <div className="pt-4 border-t border-border">
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold">
                  {t('nav.getQuote')}
                </Button>
              </Link>
            </div>
          </div>
        </div>}
    </header>;
};
export default Header;