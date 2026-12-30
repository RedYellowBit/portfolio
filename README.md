# The RedYellowBit Gazette

Bhagya Yelleti's personal portfolio at https://yelleti.vercel.app/. The front page contains an editor's note, an original animated Tired Skully engraving and eight project listings.

## Local preview

Use Node 24 with npm. Run npm ci, npm run build and npm start. Open http://localhost:3000. Use npm run dev for editing. Next.js downloads Playfair Display at build time.

## How the page works

```mermaid
flowchart LR
  Data[Selected projects] --> Page[Next.js static page]
  Page --> List[Editorial listings]
  List -->|Hover or focus| Focus[Desktop photograph]
  List -->|Tap| Inline[Inline phone photograph]
  Page --> Motion[Motion preferences]
  Motion --> Portrait[Layered SVG portrait]
  Motion --> Runner[Pointer-driven running cycle]
```

Edit data/selected.ts to update the listings. The JPGs are screenshots of the public demos and local project interfaces. A missing demo field leaves only the source link. The contact link opens a mail client.

Check the project links at phone and desktop widths. Tab through the headlines and use the arrow controls in the photo column. Pause motion freezes the portrait and photographs and removes the runner. The runner is disabled for touch and reduced motion.

The project listings adapt [Vengeance UI ImageRevealList](https://github.com/Ashutoshx7/VengeanceUI/blob/bef59e3/src/components/ui/image-reveal-list.tsx) and the links adapt [LineHoverLink](https://github.com/Ashutoshx7/VengeanceUI/blob/bef59e3/src/components/ui/line-hover-link.tsx). See the [MIT notice](public/vengeance-license.txt). The portrait and companion are original SVG drawings.
