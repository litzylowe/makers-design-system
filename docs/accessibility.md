# Accessibility

Colour contrast is a build gate. `tokens/contrast.json` lists the pairings that must hold, for example `color.text.on-primary` on `color.background.primary`. The build resolves each pairing in every theme and fails if the ratio is under the minimum.

- Text needs a ratio of at least 4.5 to 1.
- Borders and focus rings that carry meaning need at least 3 to 1.

Run the check on its own with `npm run check`. The results for the current tokens are listed on the [contrast report](contrast.html).

## A real catch

When the dark theme was first drafted, the light theme's strong border measured 2.56 to 1 on the page colour. The check failed the build, and the border moved from grey 400 to grey 600. That is the check working as intended.

## Components

Button and Badge use native or labelled elements, keep a visible focus ring, and size controls to the platform minimum. Colour is never the only signal: a Badge always carries text.
