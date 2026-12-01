import { Suspense } from "react";
import CmsPageView from "./cms-page";

export default function CmsPage() {
  return (
    <Suspense fallback={null}>
      <CmsPageView />
    </Suspense>
  );
}
