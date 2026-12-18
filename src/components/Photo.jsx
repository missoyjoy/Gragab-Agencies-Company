/*
  A photo that downloads a smaller file on smaller screens.
  Widths available for each photo in public/: "/Road1.webp" has "/Road1-480.webp" and so
  on; the last number is the width of the full file. A photo that is not listed here
  still works, it just has one size.
*/
const WIDTHS = {
  "/Road1.webp": [480, 800, 960],
  "/Road2.webp": [480, 800, 960],
  "/Equipment.webp": [480, 800, 1280],
  "/Equipment2.webp": [480, 800, 1280],
  "/Equipment3.webp": [480, 800, 1280],
  "/Equipment4.webp": [480, 800, 960],
  "/Truck.webp": [480, 780],
  "/Water2.webp": [540],
  "/Water4.webp": [480, 736],
  "/Water7.webp": [480, 800, 980],
  "/Asphalt2.webp": [480, 800, 1600],
  "/Asphalt3.webp": [480, 800, 1575],
  "/Careers4.webp": [480, 800, 1000],
  "/hero/kttc1.webp": [480, 800, 1500],
  "/hero/kttc2.webp": [480, 800, 1600],
};

export default function Photo({ src, sizes = "100vw", ...props }) {
  const widths = WIDTHS[src];
  const srcSet = widths
    ?.map((w, i) =>
      i === widths.length - 1 ? `${src} ${w}w` : `${src.replace(".webp", `-${w}.webp`)} ${w}w`
    )
    .join(", ");

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet && sizes}
      onError={(e) => (e.currentTarget.style.display = "none")}
      {...props}
    />
  );
}
