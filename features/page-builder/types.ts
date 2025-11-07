export interface PageComponent {
  type: string;
  props: Record<string, unknown>;
}

export interface PageData {
  slug: string;
  title: string;
  components: PageComponent[];
}
