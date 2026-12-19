import ProductCard from './ProductCard.jsx';

export default function ProductGrid({
  products,
  emptyTitle = 'No frames match your filters',
  emptySubtitle = 'Try loosening one or more filters or clearing your search query.',
  onClear = null,
  columnsClass = 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4',
}) {
  if (!products || products.length === 0) {
    return (
      <div className="border border-[#E5E5E5] bg-[#F5F5F5] py-20 px-6 text-center">
        <h3 className="font-editorial text-2xl text-[#111111]">{emptyTitle}</h3>
        <p className="mt-2 text-[14px] text-[#666666] max-w-md mx-auto">{emptySubtitle}</p>
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="mt-6 bg-black text-white px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-neutral-800 transition-colors"
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`grid ${columnsClass} gap-3 sm:gap-4`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
