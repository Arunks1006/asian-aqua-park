/** Placeholder shapes shown while a page opens. They copy the real layouts so nothing jumps. */

function ProductCardSkeleton() {
  return (
    <div className="card-aqua flex flex-col overflow-hidden">
      <div className="skeleton aspect-4/3 w-full" />
      <div className="space-y-3 p-6">
        <div className="skeleton h-4 w-1/4 rounded" />
        <div className="skeleton h-6 w-3/4 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-6 w-2/5 rounded" />
        <div className="space-y-2 pt-4">
          <div className="skeleton h-3 w-1/2 rounded" />
          <div className="skeleton h-3 w-2/5 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
        <div className="skeleton mt-5 h-10 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function CatalogSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <div className="card-aqua mb-10 p-4 sm:p-5">
        <div className="skeleton h-10 max-w-xl rounded-xl" />
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#e8f1f2] pt-4">
          {["w-24", "w-32", "w-28", "w-36", "w-28", "w-32", "w-24", "w-36"].map((width, index) => (
            <div key={index} className={`skeleton h-7 rounded-full ${width}`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function ProductSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="hero-aqua min-h-screen border-b border-[#d9e8ea] pt-8 pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="skeleton mb-8 h-5 w-56 rounded" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="skeleton aspect-square rounded-3xl sm:aspect-4/3 lg:aspect-square" />
            <div className="mt-4 grid grid-cols-5 gap-2.5 sm:grid-cols-8 lg:grid-cols-6">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="skeleton aspect-square rounded-xl" />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-10 w-3/4 rounded" />
            <div className="skeleton h-5 w-full rounded" />
            <div className="skeleton h-9 w-40 rounded" />
            <div className="space-y-3 pt-6">
              <div className="skeleton h-4 w-1/2 rounded" />
              <div className="skeleton h-4 w-2/5 rounded" />
              <div className="skeleton h-4 w-1/2 rounded" />
            </div>
            <div className="flex gap-3 pt-4">
              <div className="skeleton h-11 w-36 rounded-full" />
              <div className="skeleton h-11 w-36 rounded-full" />
            </div>
            <div className="skeleton mt-6 h-36 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** For any page: intro text beside a photo, then a row of cards. */
export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page" className="hero-aqua min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="skeleton h-4 w-32 rounded" />
            <div className="skeleton h-12 w-11/12 rounded-lg" />
            <div className="skeleton h-12 w-3/5 rounded-lg" />
            <div className="skeleton h-5 w-full rounded" />
            <div className="skeleton h-5 w-4/5 rounded" />
            <div className="skeleton h-11 w-40 rounded-full" />
          </div>
          <div className="skeleton aspect-4/3 rounded-3xl" />
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="skeleton h-56 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

/** The whole products page: heading, filters and cards. */
export function CatalogPageSkeleton() {
  return (
    <div className="hero-aqua min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-4">
          <div className="skeleton h-4 w-32 rounded" />
          <div className="skeleton h-10 w-4/5 max-w-lg rounded-lg" />
          <div className="skeleton h-5 w-full max-w-2xl rounded" />
        </div>
        <CatalogSkeleton />
      </div>
    </div>
  );
}
