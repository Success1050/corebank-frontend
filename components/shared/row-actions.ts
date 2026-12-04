/** Figma table-row action buttons: View (solid green), Edit (grey), Remove (red text). */
const base =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-sm leading-5 font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50";

export const rowAction = {
  view: `${base} bg-success text-white hover:bg-success/90`,
  edit: `${base} bg-muted text-mid hover:bg-faded-lighter`,
  remove: `${base} px-2 text-danger hover:bg-danger-lighter`,
  link: "rounded-md p-1 text-sm whitespace-nowrap text-danger outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50",
  /** Light-orange "+ Add …" button in card headers. */
  add: `${base} bg-primary-lighter px-2.5 text-primary hover:bg-primary/15`,
};
