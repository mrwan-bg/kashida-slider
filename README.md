![Kashida Slider cover](kashida-slider-screens/Kashida%20Slider_cover.png)

# Kashida Slider

**A lightweight WordPress slider, carousel and logo gallery builder, with full right-to-left support.**

Build responsive sliders from your own images, blog posts, selected pages, WooCommerce products or portfolio projects, and place them anywhere with a shortcode.

[![Release](https://img.shields.io/github/v/release/mrwan-bg/kashida-slider?label=Release&color=2ea44f)](https://github.com/mrwan-bg/kashida-slider/releases/latest)
[![WordPress](https://img.shields.io/badge/WordPress-6.0%2B-21759B?logo=wordpress&logoColor=white)](https://wordpress.org/)
[![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![License](https://img.shields.io/badge/License-GPL--2.0--or--later-blue)](LICENSE)

<p>
  <a href="https://github.com/mrwan-bg/kashida-slider/releases/latest"><img src="https://img.shields.io/badge/Download-Plugin%20ZIP-2ea44f?style=for-the-badge&logo=github&logoColor=white" alt="Download the plugin ZIP"></a>
  <a href="https://kashida.ly/wp-plugins/kashida-slider-demo/"><img src="https://img.shields.io/badge/Live-Demo-0969da?style=for-the-badge" alt="Live demo"></a>
  <a href="https://kashida.ly/wp-plugins/kashida-slider/"><img src="https://img.shields.io/badge/Kashida-Plugin%20Page-ff6a00?style=for-the-badge" alt="Kashida plugin page"></a>
</p>

[Slider types](#slider-types) · [Features](#features) · [Installation](#installation) · [What is new](#what-is-new-in-150) · [Updating](#updating-from-1416-or-earlier) · [Support](#support)

## Slider types

| Type | Use it for |
|---|---|
| **Custom slider** | Slides you design one by one, with your own images, text and buttons |
| **Dynamic content slider** | Slides created automatically from posts, selected pages, WooCommerce products or portfolio projects |
| **Carousel slider** | Several cards side by side, from your own images or dynamic content |
| **Logo gallery** | Client or partner logos only, with no visible text, as a static grid, a carousel or a continuous strip |

![Kashida Slider feature overview](kashida-slider-screens/Kashida%20Slider%20Feature%20Showcase.png)

## Features

### Dynamic content

Show blog posts, WooCommerce products or portfolio projects, or pick individual pages and display them in their parent and child order.

![Dynamic content slider](kashida-slider-screens/Dynamic%20Content%20Slider%20Feature%20Banner.png)

### Carousels and logo galleries

- Set how many items are visible on desktop, tablet and mobile.
- Looping carousels keep moving in one direction without rewinding.
- Use arrows, dots, autoplay, swiping or mouse dragging.
- Logos keep their proportions and are never cropped.

![Carousel slider features](kashida-slider-screens/Carousel%20Slider%20Feature%20Showcase.png)

### Animation

- Six transitions: fade, slide, zoom in, zoom out, push and wipe.
- Text entrance: the heading, description and buttons appear one after the other.
- Slow image movement: zoom in, zoom out or sideways.
- A choice of motion styles, and a time indicator for autoplay.

### Design controls

Choose layout presets, fonts, colors, overlays, image shapes, spacing and borders, and preview the result for desktop, tablet and mobile inside the editor.

![Main slider features](kashida-slider-screens/Main%20Slider%20Feature%20Showcase.png)

### Accessible and lightweight

- Keyboard navigation, and an optional pause button for moving content.
- Animation is reduced for visitors who ask their device to reduce motion.
- No external front-end libraries.

![Responsive slider showcase](kashida-slider-screens/Modern%20Responsive%20Slider%20Plugin%20Showcase.png)

## Installation

1. Download `kashida-slider-1.5.0.zip` from the [latest release](https://github.com/mrwan-bg/kashida-slider/releases/latest). Do not use the "Source code" files.
2. In WordPress, go to **Plugins → Add New Plugin → Upload Plugin**.
3. Upload the ZIP file and activate **Kashida Slider**.
4. Open the **Kashida** menu, create a slider and save it.
5. Copy its shortcode into a page, a post or a page builder text block:

```text
[kashida_slider id="123"]
```

Replace `123` with the ID of your slider.

## What is new in 1.5.0

- New logo gallery type: static grid, carousel or continuous strip.
- New animation options: text entrance, slow image movement, motion styles and a time indicator.
- Mouse dragging, and slides that follow the finger while swiping.
- Adjustable carousel movement duration, and an option to hide the pause button.
- Continuous looping, and centered carousels when there are only a few items.
- Autoplay pauses during keyboard navigation.

See the [release notes](https://github.com/mrwan-bg/kashida-slider/releases) for every version.

## Updating from 1.4.16 or earlier

> [!IMPORTANT]
> Back up your database first. Saved sliders are converted automatically to a new internal format, and version 1.4.16 cannot read them afterwards.

Your shortcodes stay the same. If you use custom code, the prefix changed from `ks_` to `kashsl_`:

| Before | Now |
|---|---|
| `ks_capability` | `kashsl_capability` |
| `ks_excluded_post_types` | `kashsl_excluded_post_types` |
| `ks_preload_first_image` | `kashsl_preload_first_image` |
| `KS_REMOVE_DATA` | `KASHSL_REMOVE_DATA` |

## Requirements

- WordPress 6.0 or later
- PHP 7.4 or later
- WooCommerce, only if you want to display products

## Languages

The release ZIP includes English and Arabic. The plugin is ready for translation with the `kashida-slider` text domain.

## Support

- [Report a bug or request a feature](https://github.com/mrwan-bg/kashida-slider/issues)
- [Plugin page](https://kashida.ly/wp-plugins/kashida-slider/)
- [Live demo](https://kashida.ly/wp-plugins/kashida-slider-demo/)

## License

Kashida Slider is distributed under the [GPL-2.0-or-later](LICENSE) license.

Copyright (C) Kashida Media Services.

Developed by [Kashida Media Services](https://kashida.ly/).
