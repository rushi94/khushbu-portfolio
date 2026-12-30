# Case-study content

Case-study text, photos, videos, and captions should be edited in `src/pages/PortfolioPage.tsx` or moved into a dedicated project data file.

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

## Styling text

Use short content fields for the existing layout. For custom headings or paragraphs, use `CaseStudyContentBlock` and map its `emphasis` value to your preferred text style.
