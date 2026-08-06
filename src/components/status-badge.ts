type BadgeStatus = "success" | "warning" | "error";

class StatusBadge extends HTMLElement {
  static observedAttributes = ["status", "label"];

  private readonly labelElement: HTMLElement | null;

  constructor() {
    super();

    const template = document.querySelector("#status-badge-template");

    if (!(template instanceof HTMLTemplateElement)) {
      throw new Error("status-badge template is missing");
    }

    const shadowRoot = this.attachShadow({ mode: "open" });
    shadowRoot.append(template.content.cloneNode(true));
    this.labelElement = shadowRoot.querySelector("[data-label]");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get status(): BadgeStatus {
    const status = this.getAttribute("status");

    if (status === "warning" || status === "error") {
      return status;
    }

    return "success";
  }

  set status(nextStatus: BadgeStatus) {
    this.setAttribute("status", nextStatus);
  }

  private render() {
    if (!this.labelElement) {
      return;
    }

    this.labelElement.textContent = this.getAttribute("label") ?? this.status;
  }
}

customElements.define("status-badge", StatusBadge);

declare global {
  interface HTMLElementTagNameMap {
    "status-badge": StatusBadge;
  }
}
