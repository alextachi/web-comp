class DemoTabs extends HTMLElement {
  private readonly abortController = new AbortController();

  constructor() {
    super();

    const template = document.querySelector("#demo-tabs-template");

    if (!(template instanceof HTMLTemplateElement)) {
      throw new Error("demo-tabs template is missing");
    }

    const shadowRoot = this.attachShadow({ mode: "open" });
    shadowRoot.append(template.content.cloneNode(true));
  }

  connectedCallback() {
    const tabs = this.getTabs();

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => this.activateTab(index), {
        signal: this.abortController.signal,
      });
    });

    this.activateTab(0);
  }

  disconnectedCallback() {
    this.abortController.abort();
  }

  private getTabs() {
    return Array.from(this.querySelectorAll<HTMLElement>("[slot='tab']"));
  }

  private getPanels() {
    return Array.from(this.querySelectorAll<HTMLElement>("[slot='panel']"));
  }

  private activateTab(activeIndex: number) {
    this.getTabs().forEach((tab, index) => {
      const isActive = index === activeIndex;

      tab.toggleAttribute("data-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.setAttribute("role", "tab");
    });

    this.getPanels().forEach((panel, index) => {
      panel.hidden = index !== activeIndex;
      panel.setAttribute("role", "tabpanel");
    });
  }
}

customElements.define("demo-tabs", DemoTabs);
