import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-zp-gray text-center text-xs text-zp-light-gray">
       <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto">
         <div className="mb-4 md:mb-0">
           &copy; {new Date().getFullYear()} ZERO PAYLOAD INC.
         </div>
         <div className="flex items-center space-x-2">
           <span className="w-2 h-2 rounded-full bg-zp-terminal animate-pulse"></span>
           <span className="text-zp-terminal">ENCRYPTED CONNECTION ESTABLISHED</span>
         </div>
       </div>
    </footer>
  );
};

export default Footer;
