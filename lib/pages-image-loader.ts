export default function pagesImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return `/Webnest${src}?w=${width}`;
}
