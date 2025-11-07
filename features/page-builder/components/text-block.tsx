export type TextBlockProps = {
  content: string;
};

export function TextBlock({ content }: TextBlockProps) {
  return (
    <section className="p-6">
      <p className="text-lg text-gray-800">{content}</p>
    </section>
  );
}
