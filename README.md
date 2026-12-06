# Youssef & Rania — Wedding Invitation (GitHub Pages)

A static, vintage-romantic trilingual wedding invitation (**English**, **Français**, **العربية**) adapted from the Canva invitation suite, featuring:

- **Scroll-Driven Envelope Choreography**: The dusty-blue wax-sealed envelope unfolds and slides out the invitation card as you scroll from the top, and tucks the card back inside and re-seals with the crimson botanical wax seal as you scroll to the bottom.
- **3 Languages (`EN` · `FR` · `AR`)**: Instant 1-tap toggle via the side medallion button (or share directly via `?lang=ar`, `?lang=fr`, or `?lang=en`), with full RTL support and crisp, easy-to-read *El Messiri* & *Tajawal* Arabic typography (**يوسف و رانية**).
- **Continuous Background Marriage Song**: Warm looping instrumental wedding song (`assets/audio/wedding-song.mp3`) controlled via the discreet hovering side mute button, with immediate auto-shutdown whenever the user leaves, hides, or closes the page.
- **Shared Ceremony Photo Album**: Dedicated Google Drive upload card with guest instructions (`https://drive.google.com/drive/folders/1MW-zY2RX8cYiXQv6IYag6uqyyJB8GSAU?usp=share_link`).
- **Clickable Venue Minimap**: Custom warm-toned street minimap of **Salle des Fêtes Militaire, Ksar Said** that opens the exact Google Maps location link (`https://maps.app.goo.gl/kQB45m8VNh1JELJR9?g_st=ac`).

## Publishing to GitHub Pages

1. Push the contents of this folder (`index.html`, `styles.css`, `app.js`, `.nojekyll`, and `assets/`) to a GitHub repository.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your branch (`main`) and `/ (root)`, and click **Save**.

## Quick Customization

- **Social Media Link Thumbnail (`og:image`)**: A `1200×630` Arabic preview image is included at `assets/images/og-preview.jpg`. For best results on WhatsApp and Messenger after enabling GitHub Pages, update the `og:image` and `twitter:image` URLs in `index.html` to your full live URL (e.g. `https://YOUR_USERNAME.github.io/YOUR_REPO/assets/images/og-preview.jpg`).
- **Wedding Date**: Edit `WEDDING_DATE_ISO` at the top of `app.js`.
- **Custom Song**: Replace `assets/audio/wedding-song.mp3` with any `.mp3` file of the same name.
