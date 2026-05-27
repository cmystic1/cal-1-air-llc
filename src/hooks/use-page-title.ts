import { useEffect } from "react";

const SITE_NAME = "Cal 1 Air LLC";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
  }, [title]);
}
