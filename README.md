# www-turtlepond-com

WordPress site for Turtle Pond.

- WordPress: 7.2
- Active theme: `turtle-pond` (home page sections are in `components/inc`)

This repository tracks `wp-content`. WordPress core, `wp-config.php`,
uploads and database dumps are not tracked.

## Local setup

1. Install WordPress 7.2.
2. Copy this repository's `wp-content` into the WordPress root.
3. Create a `wp-config.php` with your local database details.
4. Add the licensed font file `Might-Regular.woff2` to
   `wp-content/themes/turtle-pond/fonts/`. Without it, the numerals
   fall back to Vidaloka.
5. Activate the Turtle Pond theme.

## Theme styles

Styles are SCSS files in `wp-content/themes/turtle-pond/sass`. They are written
mobile first, with breakpoints at 768px, 992px and 1200px. From 1200px up,
sizes use `get-vw()`, which turns px from the 1920px design into vw.

Run these in the theme folder after changing a `.scss` file:

    npm install
    npm run build   # or: npm run watch

Commit the `.min.css` files too: the site loads those. Sliders use Owl
Carousel 2.3.4 (`js/libraries.js`) and are set up in `js/scripts.js`.
