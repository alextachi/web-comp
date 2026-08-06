import "./style.css";
import "./components/demo-card";
import "./components/demo-tabs";
import "./components/status-badge";

const badge = document.querySelector("status-badge");
const statusButton = document.querySelector<HTMLButtonElement>("[data-next-status]");
const statuses = ["success", "warning", "error"] as const;

statusButton?.addEventListener("click", () => {
  if (!badge) {
    return;
  }

  const currentIndex = statuses.indexOf(badge.status);
  const nextStatus = statuses[(currentIndex + 1) % statuses.length];

  badge.status = nextStatus;
  badge.setAttribute("label", nextStatus);
});
