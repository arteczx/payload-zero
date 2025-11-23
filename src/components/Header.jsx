import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center py-6 px-4 md:px-8 border-b border-zp-gray">
      <div className="text-xl font-bold tracking-tighter text-white">
        ZERO PAYLOAD
      </div>
      <nav className="hidden md:flex space-x-8 text-sm">
        <a href="#advisories" className="hover:text-zp-terminal transition-colors duration-200">ADVISORIES</a>
        <a href="#pgp" className="hover:text-zp-terminal transition-colors duration-200">PGP KEYS</a>
        <a href="mailto:secure@zeropayload.com" className="hover:text-zp-terminal transition-colors duration-200">CONTACT</a>
      </nav>
      <div className="md:hidden text-zp-terminal text-xs">[MENU]</div>
    </header>
  );
};

export default Header;
