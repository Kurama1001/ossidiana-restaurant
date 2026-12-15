/**
 * Immagine ottimizzata: nessuna rielaborazione lato client.
 * Le immagini caricate sono già compresse all'origine, quindi qui basta un <img>
 * con lazy loading nativo, decoding asincrono e priorità configurabile.
 */
export default function CompressedImage({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  fetchPriority,
  onClick,
  style,
  ...rest
}) {
  if (!src) {
    return <div className={`bg-[#161618] ${className}`} style={style} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      className={className}
      onClick={onClick}
      style={style}
      {...rest}
    />
  );
}