import type { projects } from "@/projects";

export function renderCard(project?: (typeof projects)[number]) {
  const accent = project?.accent ?? "#1D4ED8";
  return (
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#F4F3EE", color: "#111318", padding: 64, flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 3, borderBottom: "2px solid #111318", paddingBottom: 24 }}>
        <span>{project?.category ?? "SOFTWARE ENGINEER"}</span>
        <span>{project ? "CASE STUDY / " + project.number : "PORTFOLIO"}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", maxWidth: 810, fontSize: 104, letterSpacing: -5, lineHeight: 1, fontWeight: 700 }}>
          {project?.name ?? "Vishal Choudhary"}
        </div>
        <div style={{ display: "flex", width: 200, height: 200, borderRadius: 100, background: accent, alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", width: 94, height: 94, background: "#F4F3EE", transform: "rotate(45deg)" }} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
        <div style={{ display: "flex", width: 60, height: 10, marginRight: 24, background: accent }} />
        {project ? "Vishal Choudhary  /  " + project.tech.slice(0, 2).join(" + ") : "Backend systems  /  AI  /  Interactive applications"}
      </div>
    </div>
  );
}
