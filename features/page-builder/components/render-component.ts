import React from "react";
import { componentsRegistry, ComponentType } from "../components-registry";

type Block = {
  type: ComponentType | string;
  props: Record<string, unknown>;
};

export function renderComponent(block: Block) {
  const Component = componentsRegistry[block.type as ComponentType];

  if (!Component) return null;

  // Gunakan "as React.ComponentType<any>" untuk menyatukan tipe props yang berbeda
  return React.createElement(
    Component as React.ComponentType<Record<string, unknown>>,
    block.props,
  );
}
