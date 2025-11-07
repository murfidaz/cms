// src/lib/render-component.ts
import React from "react";
import { componentsRegistry } from "../components-registry";

type Block = {
  type: keyof typeof componentsRegistry;
  props: Record<string, unknown>;
};

export function renderComponent(block: Block) {
  const Component = componentsRegistry[block.type];

  if (!Component) return null;

  // Gunakan "as React.ComponentType<any>" untuk menyatukan tipe props yang berbeda
  return React.createElement(
    Component as React.ComponentType<Record<string, unknown>>,
    block.props,
  );
}
