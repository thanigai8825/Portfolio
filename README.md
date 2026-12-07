# Thanigai’s design library

Serve this directory with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open localhost on port 8000. The site uses static HTML, CSS, JavaScript and local font files. The email link opens the visitor’s email application.

## Layout

The page follows the Figma designs (Descktop1, iPad 2, phone 3) in the "My work" file. Desktop (1100px and wider) has a sticky profile rail on the left and the work library on the right. Tablet (600–1099px) and phone (under 600px) stack the profile on top; the About / Work / Services / Reviews tabs open from the Menu button. Colour and type tokens live at the top of `style.css`.

## Add work

Edit `library.js`. Each category has `slots`; each slot takes `title`, `brief`, `image` (a path in `assets/`), `alt`, and `h: [desktop, tablet, phone]`, the frame heights in pixels from the design. Heights scale with the column width, so they match the design exactly at 1920, 744 and 390 pixels wide. Leave `image` empty for a grey placeholder. `imageOnly: true` hides the title and brief. The Branding category also has a full-width `feature` image.
