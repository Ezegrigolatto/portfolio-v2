/** Fluid aurora wallpaper with sweeping light ribbons. Pure CSS (transform-only animation), sits behind everything. */
export function Wallpaper() {
  return (
    <div className="wallpaper" aria-hidden>
      <div className="wallpaper__blob wallpaper__blob--1" />
      <div className="wallpaper__blob wallpaper__blob--2" />
      <div className="wallpaper__blob wallpaper__blob--3" />
      <div className="wallpaper__blob wallpaper__blob--4" />
      <div className="wallpaper__ribbon wallpaper__ribbon--2" />
      <div className="wallpaper__ribbon wallpaper__ribbon--1" />
      <div className="wallpaper__glow" />
      <div className="wallpaper__grain" />
    </div>
  );
}
