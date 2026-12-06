/** Shimmering placeholder in the shape of an app window, used by route-level loading states. */
export function AppSkeleton({ variant = 'detail' }: { variant?: 'detail' | 'grid' | 'profile' }) {
  return (
    <main
      aria-busy="true"
      className="mx-auto min-h-dvh w-full pb-32 pt-9 md:max-w-[960px] md:px-6 md:pt-14"
    >
      <div className="md:glass-strong px-4 pb-10 md:rounded-[36px] md:px-8">
        <div className="flex h-14 items-center">
          <span className="skeleton h-6 w-20 rounded-full" />
        </div>
        {variant === 'profile' ? (
          <div className="flex flex-col items-center gap-3 pt-2">
            <span className="skeleton size-28 rounded-full" />
            <span className="skeleton h-8 w-64 rounded-full" />
            <span className="skeleton h-4 w-40 rounded-full" />
          </div>
        ) : variant === 'grid' ? (
          <>
            <span className="skeleton block h-10 w-32 rounded-2xl" />
            <span className="skeleton mt-3 block h-4 w-72 rounded-full" />
            <span className="skeleton mt-6 block h-12 w-full rounded-full" />
            <div className="mt-6 grid grid-cols-4 gap-y-6 sm:grid-cols-5 md:grid-cols-6">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="skeleton size-14 rounded-[17px] sm:size-[60px]" />
                  <span className="skeleton h-3 w-12 rounded-full" />
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-4">
              <span className="skeleton size-24 rounded-[28px] sm:size-28" />
              <div className="flex flex-col gap-2">
                <span className="skeleton h-3 w-24 rounded-full" />
                <span className="skeleton h-8 w-56 rounded-xl" />
                <span className="skeleton h-5 w-32 rounded-full" />
              </div>
            </div>
            <span className="skeleton mt-6 block h-4 w-full rounded-full" />
            <span className="skeleton mt-2 block h-4 w-4/5 rounded-full" />
            <span className="skeleton mt-6 block aspect-[16/10] w-[86%] rounded-[22px] sm:w-[64%]" />
          </>
        )}
        <div className="mt-8 flex flex-col gap-2 rounded-[24px] bg-muted/60 p-4">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="skeleton h-4 rounded-full" style={{ width: `${92 - i * 12}%` }} />
          ))}
        </div>
      </div>
    </main>
  );
}
