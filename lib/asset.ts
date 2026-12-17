/** Files in `public/`, with the GitHub Pages base path when there is one. */
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
