import React from 'react';

const PGPKey = () => {
  return (
    <section id="pgp" className="py-20 px-4 md:px-8 border-t border-zp-gray max-w-5xl mx-auto">
      <div className="flex items-center mb-8">
         <span className="text-zp-terminal mr-2">&gt;</span>
         <h2 className="text-xl text-white font-bold tracking-wider">SECURE COMM</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
           <p className="text-sm text-zp-light-gray mb-4 leading-relaxed">
             All communication containing sensitive vulnerability data must be encrypted.
             Use the following PGP key for initial contact.
             Do not send raw exploits via unencrypted channels.
           </p>
           <div className="mb-4">
             <div className="text-xs text-zp-terminal mb-1">FINGERPRINT</div>
             <div className="text-sm text-white font-mono break-all">
               892F 1B3A 5C9D 4E2F 0A1B 7C8D 3E4F 9A0B 2C5D 6E8F
             </div>
           </div>
        </div>

        <div className="bg-zp-gray/10 p-4 border border-zp-gray overflow-x-auto">
          <pre className="text-[10px] md:text-xs text-zp-light-gray font-mono whitespace-pre">
{`-----BEGIN PGP PUBLIC KEY BLOCK-----

mQINBGT5u+0BEAC9yR... [TRUNCATED FOR DISPLAY]
...
(This is a placeholder key for visualization)
...
f8s9d8f9s8d7f9s8d7f9s8d7f9s8d7f9s8d7f9s8d7
a9s8d7f9s8d7f9s8d7f9s8d7f9s8d7f9s8d7f9s8d7
...
=z8d7
-----END PGP PUBLIC KEY BLOCK-----`}
          </pre>
        </div>
      </div>
    </section>
  );
};

export default PGPKey;
