class DemoCard extends HTMLElement {
  static observedAttributes = ["title", "tag", "tone"];

  private readonly titleElement: HTMLElement | null;
  private readonly tagElement: HTMLElement | null;

  constructor() {
    super();

    const template = document.querySelector("#demo-card-template");

    if (!(template instanceof HTMLTemplateElement)) {
      throw new Error("demo-card template is missing");
    }

    const shadowRoot = this.attachShadow({ mode: "open" });
    shadowRoot.append(template.content.cloneNode(true));
    this.titleElement = shadowRoot.querySelector("[data-title]");
    this.tagElement = shadowRoot.querySelector("[data-tag]");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    if (!this.titleElement) {
      return;
    }

    this.titleElement.textContent = this.getAttribute("title") ?? "Untitled";
    if (this.tagElement) {
      this.tagElement.textContent = this.getAttribute("tag") ?? "Demo";
    }
    this.dataset.tone = this.getAttribute("tone") ?? "blue";
  }
}

customElements.define("demo-card", DemoCard);
