import { Link } from 'react-router-dom';
import { Eye, ShoppingCart, ArrowRight } from 'lucide-react';
import { CONTACT_LENS_ITEMS } from '../data/editorial.js';
import { formatINR } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function ContactLensesPage() {
  const { addToCart } = useStore();

  return (
    <div className="bg-white pt-[72px] min-h-screen">
      <div className="border-b border-[#E5E5E5] bg-[#FBF9F7] py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
            Aqualens Collection
          </p>
          <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111111]">Contact Lenses</h1>
          <p className="mt-3 max-w-xl text-[14.5px] text-[#666666]">
            Daily and monthly hydrogel packs, colour edits, and isotonic lens-care essentials.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_LENS_ITEMS.map((item) => (
            <div key={item.id} className="border border-[#E5E5E5] bg-white flex flex-col justify-between">
              <div className="bg-[#F5F5F5] p-8 flex flex-col items-center justify-center text-center border-b border-[#E5E5E5] min-h-[190px]">
                <span className="bg-black text-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest">
                  {item.badge}
                </span>
                <Eye className="mt-5 w-11 h-11 text-[#111111]" strokeWidth={1.2} />
                <p className="mt-3 text-[12px] text-[#666666]">{item.pack}</p>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#666666]">{item.type}</p>
                  <h2 className="mt-1 font-editorial text-xl text-[#111111]">{item.name}</h2>
                  <p className="mt-2 text-[12.5px] text-[#555555] leading-relaxed">{item.description}</p>
                  <div className="mt-4 space-y-1 text-[11.5px] text-[#666666]">
                    <p>Hydration: {item.waterContent}</p>
                    <p>Power Range: {item.powerRange}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E5E5]">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-[18px] font-semibold">{formatINR(item.price)}</span>
                    <span className="text-[12.5px] text-[#757575] line-through">{formatINR(item.originalPrice)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        product: {
                          id: item.id,
                          name: item.name,
                          brand: 'Aqualens',
                          category: 'contact-lenses',
                          price: item.price,
                          originalPrice: item.originalPrice,
                          sizeLabel: item.pack,
                          colour: item.type,
                          image: '',
                        },
                        quantity: 1,
                      })
                    }
                    className="w-full bg-black text-white py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 inline-flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add Pack
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 border border-black bg-[#FBF9F7] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-editorial text-2xl">Prefer frames with blue-light optics?</h3>
            <p className="mt-1 text-[13.5px] text-[#666666]">
              Explore LensLab to pair any eyeglass frame with thin high-index lenses and coatings.
            </p>
          </div>
          <Link
            to="/lenslab"
            className="shrink-0 bg-black text-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-2"
          >
            Open LensLab <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
