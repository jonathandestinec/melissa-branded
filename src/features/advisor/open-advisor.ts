/** Any button on the page can open the full-screen package advisor with this. */
export const OPEN_ADVISOR = "advisor:open";

export function openAdvisor() {
  window.dispatchEvent(new Event(OPEN_ADVISOR));
}
