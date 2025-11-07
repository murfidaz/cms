// src/lib/pages-data.ts
export const pagesData = {
  home: {
    title: "Home",
    components: [
      {
        type: "hero",
        props: {
          title: "Welcome to Our Site",
          subtitle: "This is a dynamic page built with JSON",
        },
      },
      {
        type: "text",
        props: {
          content:
            "This content is rendered from JSON, not hardcoded in React.",
        },
      },
      {
        type: "image",
        props: {
          src: "https://picsum.photos/800/300",
          alt: "Sample image",
        },
      },
    ],
  },
  about: {
    title: "About Us",
    components: [
      {
        type: "hero",
        props: {
          title: "About Our Company",
          subtitle: "We build things dynamically!",
        },
      },
      {
        type: "text",
        props: {
          content: "We started with a simple idea: make pages dynamic!",
        },
      },
    ],
  },
} as const;
