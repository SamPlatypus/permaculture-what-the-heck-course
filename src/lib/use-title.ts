import { useEffect } from "react";
import { COURSE_TITLE } from "@/content";

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${COURSE_TITLE}` : COURSE_TITLE;
  }, [title]);
}
