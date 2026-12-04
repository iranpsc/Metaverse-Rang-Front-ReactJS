// برای نمایش محتوای html ک با تگ از سکند دریافت میشود

import styled from "styled-components";
import DOMPurify from "dompurify";
import {
  DOMPURIFY_CONFIG,
  ensureDomPurifyHooks,
} from "../services/Utility";
import { getSize } from "../styles/sizes";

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

  return (
    <Content
      className={className}
      style={style}
      $size={size}
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(
          typeof html === "string" ? html : "",
          DOMPURIFY_CONFIG,
        ),
      }}
    />
  );
};

export default HtmlContent;
