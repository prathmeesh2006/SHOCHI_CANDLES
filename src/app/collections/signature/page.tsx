import { Metadata } from 'next';
import { products } from '@/lib/data/products';
import { SignatureCollection } from '@/components/collection/SignatureCollection';

export const metadata: Metadata = {
  title: 'Signature Collection | SHOCHI CANDLES',
  description: 'Our most beloved scents — crafted to define the SHOCHI experience.',
};

export default function SignatureCollectionPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="relative pt-28 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #2A1808 0%, #1A1A1A 80%, #FFFFF0 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 40%, rgba(201,168,76,0.3) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Timeless Elegance</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            SIGNATURE<br /><span className="text-gold">COLLECTION</span>
          </h1>
          <p className="mt-4 text-beige/80 text-lg max-w-lg mx-auto">
            Our most beloved scents — crafted to define the SHOCHI experience. Timeless, luxurious, unforgettable.
          </p>
        </div>
      </div>
      <SignatureCollection />
    </div>
  );
}