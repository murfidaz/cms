import PageNotFound from "@/features/page-builder/components/page-not-found";
import { renderComponent } from "@/features/page-builder/components/render-component";
import { PagesService } from "@/features/page-builder/services/pages-service";

export default async function DynamicPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = new PagesService();
  const page = await service.getPage(slug);

  if (!page) {
    return <PageNotFound />;
  }

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold mb-4">{page.title}</h1>
      {page.components.map((block, index) => (
        <div key={index}>{renderComponent(block)}</div>
      ))}
    </main>
  );
}
