export type ImageBlockProps = {
  src: string;
  alt: string;
};

export function ImageBlock({ src, alt }: ImageBlockProps) {
  return (
    <section className="flex justify-center p-6">
      <img src={src} alt={alt} className="rounded-lg shadow-md" />
    </section>
  );
}
