import type { ComponentType } from "react";
import { useDownload } from "../content";
import { useCourseId } from "../lib/hooks";

type VisualsModule = { visuals: Record<string, ComponentType> };

// Each course's visuals are a separate file, downloaded the first time one is shown.
const loaders = import.meta.glob<VisualsModule>("../courses/*/visuals.tsx");

/** An interactive diagram, looked up by name in the current course. */
export function CourseVisual({ name }: { name: string }) {
  const courseId = useCourseId();
  const state = useDownload(courseId, () => {
    const load = loaders[`../courses/${courseId}/visuals.tsx`];
    return load ? load() : Promise.reject(new Error(`No visuals for ${courseId}`));
  });
  if (state.status === "loading") return <p className="muted" role="status">Loading the diagram…</p>;
  if (state.status === "error") {
    return (
      <p className="muted" role="alert">
        Couldn't download this diagram. Check your connection.
      </p>
    );
  }
  const V = state.value.visuals[name];
  return V ? <V /> : <p className="muted">Missing visual: {name}</p>;
}
