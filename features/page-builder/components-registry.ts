import {
  HeroBlock,
  HeroBlockProps,
} from "@/features/page-builder/components/hero-block";
import {
  ImageBlock,
  ImageBlockProps,
} from "@/features/page-builder/components/image-block";
import {
  TextBlock,
  TextBlockProps,
} from "@/features/page-builder/components/text-block";

export const componentsRegistry = {
  hero: HeroBlock as React.FC<HeroBlockProps>,
  text: TextBlock as React.FC<TextBlockProps>,
  image: ImageBlock as React.FC<ImageBlockProps>,
};
export type ComponentType = keyof typeof componentsRegistry;
