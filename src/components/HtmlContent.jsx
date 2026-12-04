// برای نمایش محتوای html ک با تگ از سکند دریافت میشود

import styled from "styled-components";
import { createElement, useMemo } from "react";
import DOMPurify from "dompurify";
import { DOMPURIFY_CONFIG, ensureDomPurifyHooks } from "../services/Utility";
import { getSize } from "../styles/sizes";

const REACT_ATTRIBUTE_NAMES = {
  class: "className",
  colspan: "colSpan",
  rowspan: "rowSpan",
};

const toReactStyle = (element) => {
  const styles = {};

  for (const property of element.style) {
    const reactProperty = property.replace(/-([a-z])/g, (_, letter) =>
      letter.toUpperCase(),
    );
    styles[reactProperty] = element.style.getPropertyValue(property);
  }

  return styles;
};

const toReactNode = (node, key) => {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType !== 1) return null;

  const props = { key };

  for (const attribute of node.attributes) {
    if (attribute.name === "style") {
      const style = toReactStyle(node);
      if (Object.keys(style).length > 0) props.style = style;
    } else {
      const name = REACT_ATTRIBUTE_NAMES[attribute.name] || attribute.name;
      props[name] = attribute.value;
    }
  }

  const children = Array.from(node.childNodes, toReactNode).filter(
    (child) => child !== null,
  );

  return createElement(node.tagName.toLowerCase(), props, ...children);
};

const Content = styled.div`
  width: 100%;
  overflow-wrap: anywhere;
  font-size: ${({ $size }) => getSize($size, "base")};
  color: ${({ theme }) => theme.colors.newColors.shades.title};

  @media (min-width: 500px) and (max-width: 999px) {
    font-size: ${({ $size }) => getSize($size, "tablet")};
  }

  @media (min-width: 1280px) {
    font-size: ${({ $size }) => getSize($size, "desktop")};
  }

  img {
    max-width: 100%;
    height: auto;
  }
`;

const HtmlContent = ({ html, className, style, size = "default" }) => {
  ensureDomPurifyHooks();
  const children = useMemo(() => {
    if (typeof html !== "string" || !html.trim()) return [];

    const safeFragment = DOMPurify.sanitize(html, {
      ...DOMPURIFY_CONFIG,
      RETURN_DOM_FRAGMENT: true,
    });

    return Array.from(safeFragment.childNodes, toReactNode);
  }, [html]);

  return (
    <Content className={className} style={style} $size={size}>
      {children}
    </Content>
  );
};

export default HtmlContent;
