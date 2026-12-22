/** Names of icons in InlineIcon */
export type NavIcon = "books" | "star-fill";

export class NavModel {
  href: string;
  title: string;
  /** Shown before the title */
  icon?: NavIcon;

  constructor({
    href,
    title,
    icon,
  }: {
    href: string;
    title: string;
    icon?: NavIcon;
  }) {
    this.href = href;
    this.title = title;
    this.icon = icon;
  }
}
