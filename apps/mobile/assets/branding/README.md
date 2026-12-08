# KANORA branding asset handoff

`kanora-logo-auth.png` is a crop of the approved KANORA lockup from the supplied visual reference sheet. It is used on the login and registration screens without altering the logo artwork.

The standalone source logo, app icon, and splash artwork have not been supplied as separate assets. Do not use the Expo starter marks in their place.

When the approved source files are available, place and configure them as follows:

- `kanora-logo.png` or `kanora-logo.svg`: approved logo for app surfaces.
- `app-icon.png` (1024 × 1024 PNG): approved launcher icon; configure the platform icon fields in `apps/mobile/app.json`.
- `splash.png`: approved splash artwork; configure the Expo splash plugin in `apps/mobile/app.json`.
- `illustrations/`: approved Sakura and Japanese-learning illustrations.
- `achievements/`: approved achievement icon artwork.

Until then, `BrandPlaceholder` renders a temporary typeset KANORA wordmark and labels it as a placeholder. It does not recreate the approved mark. Native splash uses only the Sakura palette background, with no logo image.
