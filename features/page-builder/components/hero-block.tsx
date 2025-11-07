export type HeroBlockProps = {
  title: string;
  subtitle: string;
};

export function HeroBlock({ title, subtitle }: HeroBlockProps) {
  return (
    <section className="p-8 text-center bg-blue-100 rounded-xl">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-gray-600">{subtitle}</p>
    </section>
  );
}
