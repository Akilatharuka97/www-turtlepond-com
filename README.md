# www-turtlepond-com

WordPress site for Turtle Pond.

- WordPress: 7.2
- Active theme: `turtle-pond` (home page sections are in `template-parts/home`)

This repository tracks `wp-content`. WordPress core, `wp-config.php`,
uploads and database dumps are not tracked.

## Local setup

1. Install WordPress 7.2.
2. Copy this repository's `wp-content` into the WordPress root.
3. Create a `wp-config.php` with your local database details.
4. Add the licensed font file `Might-Regular.woff2` to
   `wp-content/themes/turtle-pond/assets/fonts/`. Without it, the numerals
   fall back to Vidaloka.
5. Activate the Turtle Pond theme.
