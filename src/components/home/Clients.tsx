import React from 'react';
import { publicAsset } from '../../lib/publicAssets';

const clientLogos = [
  { src: publicAsset('csr-logos/accurate-logo.png'), alt: 'Accurate' },
  { src: publicAsset('csr-logos/biozed-logo.png'), alt: 'Biozed' },
  { src: publicAsset('csr-logos/hella-logo.png'), alt: 'Hella' },
  { src: publicAsset('csr-logos/moscot-logo.png'), alt: 'Moscot' },
  { src: publicAsset('csr-logos/glamac-logo.png'), alt: 'Glamac' },
  { src: publicAsset('csr-logos/ntt-gdc-logo.png'), alt: 'NTT Global Data Centers' },
  { src: publicAsset('csr-logos/taj-trees-logo.png'), alt: 'Taj Trees' },
  { src: publicAsset('csr-logos/vivanta-logo.png'), alt: 'Vivanta' },
];

const Clients: React.FC = () => {
  return (
    <section className="section bg-white" aria-labelledby="clients-heading">
      <div className="container-custom">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
            Trusted partners
          </p>
          <h2 id="clients-heading" className="text-neutral-900">
            Our Clients
          </h2>
        </div>

        <div className="relative overflow-hidden" aria-label="Client logos">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16" />

          <div className="clients-track flex w-max">
            <ul className="flex gap-3 pr-3 sm:gap-4 sm:pr-4">
              {clientLogos.map((logo) => (
                <LogoCard key={logo.alt} logo={logo} />
              ))}
            </ul>
            <ul className="flex gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden>
              {clientLogos.map((logo) => (
                <LogoCard key={`${logo.alt}-copy`} logo={logo} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

function LogoCard({ logo }: { logo: { src: string; alt: string } }) {
  return (
    <li className="w-40 shrink-0 sm:w-48">
      <div className="group flex h-24 items-center justify-center rounded-2xl bg-primary-50/60 px-5 ring-1 ring-primary-100 transition duration-300 hover:bg-white hover:shadow-md hover:ring-primary-300 motion-reduce:transition-none motion-reduce:hover:shadow-none sm:h-28 sm:px-6">
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
                  className="max-h-12 w-auto max-w-full object-contain sm:max-h-14"
        />
      </div>
    </li>
  );
}

export default Clients;
