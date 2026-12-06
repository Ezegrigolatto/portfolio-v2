/** Home screen placeholder: widget tiles and app icons shimmer while the screen loads. */
export default function Loading() {
  return (
    <main aria-busy="true" className="mx-auto w-full max-w-[1240px] px-3 pb-36 pt-12 sm:px-6 sm:pt-16">
      <div className="grid grid-cols-4 gap-3 md:grid-cols-8 md:gap-4 lg:grid-cols-12">
        <div className="tile col-span-4 flex min-h-[300px] flex-col gap-5 p-5 sm:p-7 md:col-span-8 lg:col-span-7 lg:row-span-2">
          <div className="flex items-center gap-4">
            <span className="skeleton size-16 rounded-full sm:size-[72px]" />
            <div className="flex flex-col gap-2">
              <span className="skeleton h-4 w-32 rounded-full" />
              <span className="skeleton h-3 w-48 rounded-full" />
            </div>
          </div>
          <span className="skeleton h-9 w-11/12 rounded-xl" />
          <span className="skeleton h-9 w-3/4 rounded-xl" />
          <div className="mt-auto flex gap-2.5">
            <span className="skeleton h-11 w-36 rounded-full" />
            <span className="skeleton h-11 w-32 rounded-full" />
          </div>
        </div>
        <div className="tile col-span-4 flex items-center gap-4 p-5 md:col-span-8 lg:col-span-5">
          <span className="skeleton size-20 rounded-[24px]" />
          <div className="flex flex-1 flex-col gap-2">
            <span className="skeleton h-3 w-16 rounded-full" />
            <span className="skeleton h-5 w-44 rounded-full" />
            <span className="skeleton h-3 w-full rounded-full" />
          </div>
        </div>
        <div className="tile col-span-4 grid grid-cols-2 gap-4 p-5 md:col-span-8 lg:col-span-5">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="skeleton h-8 w-16 rounded-lg" />
              <span className="skeleton h-3 w-28 rounded-full" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 grid grid-cols-4 gap-y-5 sm:grid-cols-6 lg:grid-cols-9">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span className="skeleton size-14 rounded-[17px] sm:size-[60px] sm:rounded-[18px]" />
            <span className="skeleton h-3 w-12 rounded-full" />
          </div>
        ))}
      </div>
    </main>
  );
}
