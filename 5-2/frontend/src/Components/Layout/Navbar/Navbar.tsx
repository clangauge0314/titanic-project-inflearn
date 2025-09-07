import Logo from "./Logo";
import LanguageSelector from "./LanguageSelector";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center space-x-6">
            <div className="hidden md:block">
              <LanguageSelector />
            </div>
            <DesktopNav />
            <MobileNav />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
