import { Suspense } from "react";
import { LessonSidebar } from "@/components/lesson-sidebar";

export default function BasicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      <Suspense fallback={<div className="h-24" />}>
        <div className="min-w-0">
          <LessonSidebar />
        </div>
      </Suspense>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
