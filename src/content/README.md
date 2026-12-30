# Case-study content

Case-study text and gallery definitions are maintained in `src/data/projects.tsx`. The project list is checked against the shared `Project` and `CaseStudyContent` TypeScript types.

## Supported gallery media

Use a gallery item like:

```ts
{
  label: 'Checkout prototype',
  bg: 'from-[#F4F4F5] to-[#E5E7EB]',
  media: {
    type: 'image',
    src: '/case-studies/digital-kiosk/checkout-prototype.jpg',
    alt: 'Checkout prototype showing large touch targets',
    caption: 'Final checkout prototype',
  },
}
```

For a video:

```ts
{
  type: 'video',
  src: '/case-studies/digital-kiosk/prototype.mp4',
  poster: '/case-studies/digital-kiosk/prototype-cover.jpg',
  alt: 'Digital kiosk prototype demonstration',
  caption: 'Interactive prototype walkthrough',
}
```

Place media under `public/case-studies/<project-id>/`.

The case-study layout currently uses the objective, challenge, solution, outcome, and learnings fields. Gallery media can be supplied explicitly with the `media` object; otherwise the gallery tries the documented numbered filenames automatically.
