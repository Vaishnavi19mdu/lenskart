/**
 * Brand mark using the supplied original infinity-eyeglasses logo extracted
 * onto transparent backgrounds (`logo-white.png` for dark/hero surfaces,
 * `logo-dark.png` for light surfaces).
 */
export default function BrandMark({
  className = 'h-7 w-auto',
  variant = 'dark',
  wordmark = false,
}) {
  const src = variant === 'white' ? '/logo-white.png' : '/logo-dark.png';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={src}
        alt="Lenskart logo"
        className={`${className} object-contain`}
        draggable={false}
      />
      {wordmark && (
        <span className="text-[18px] font-semibold tracking-[0.03em] lowercase leading-none">
          lenskart
        </span>
      )}
    </span>
  );
}
