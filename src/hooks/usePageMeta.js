import { useEffect } from "react";

export const usePageMeta = (title, favicon) => {
  useEffect(() => {
    document.title = title;

    const faviconLink =
      document.querySelector("link[rel='icon']") ||
      document.createElement("link");

    faviconLink.rel = "icon";
    faviconLink.href = favicon;

    document.head.appendChild(faviconLink);

    return () => {
      document.title = "";
    };
  }, [title, favicon]);
};