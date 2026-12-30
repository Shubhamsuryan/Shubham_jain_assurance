// Site photos come in two widths, e.g. fire-400.webp and fire.webp, so phones
// download the smaller one. `small` is the width in the smaller file's name.
export default function Photo({ src, width, height, small, sizes, alt = '', priority, ...rest }) {
  return (
    <img
      src={src}
      srcSet={`${src.replace('.webp', `-${small}.webp`)} ${small}w, ${src} ${width}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' })}
      {...rest}
    />
  )
}
