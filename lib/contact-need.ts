// Lets another section open the contact form with a "need" already chosen.
// Dispatch on window; the contact section listens and jumps to its last step.
export const CONTACT_NEED_EVENT = 'kx:contact-need';

// Spanish label of the sponsorship chip: the one the server action receives.
// Requests with this need skip the budget question and are not counted as an
// ad conversion (they are not clients).
export const SPONSOR_NEED_ES = 'Patrocinar mi evento';

export function openContactWithNeed(needEs: string): void {
  window.dispatchEvent(new CustomEvent<string>(CONTACT_NEED_EVENT, { detail: needEs }));
}
