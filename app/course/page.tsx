import { buildIndex, getDefaultGuideSlug } from "@/lib/course";
import { redirect } from "next/navigation";

export default function CourseIndex() {
  const index = buildIndex();
  const first = getDefaultGuideSlug(index);
  if (first) redirect(`/course/${first}`);
  redirect(`/`);
}
