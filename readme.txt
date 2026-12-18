=== Kashida Slider ===
Contributors: mrwanbg
Tags: slider, carousel, logo, woocommerce, portfolio
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.5.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create sliders, carousels and logo galleries from images, posts, WooCommerce products and portfolio projects.

== Description ==

Kashida Slider adds a visual editor for sliders, carousels and logo galleries. You design with a live preview and place the result on any page with a shortcode.

= What you can create =

* **Custom slider**: full-width slides with your own image, heading, text and buttons.
* **Dynamic content slider**: slides made automatically from blog posts, pages, WooCommerce products or portfolio projects.
* **Carousel slider**: several cards side by side, from your own images or from site content.
* **Logo gallery**: client or partner logos without text, as a static grid, a carousel or a continuous strip.

= Features =

* Live preview for desktop, tablet and mobile.
* Separate sizes, spacing and number of columns for each screen size.
* Arrows, dots, touch swipe and autoplay with a pause button.
* Six slide transitions: fade, slide, zoom in, zoom out, push and wipe, with a choice of motion style.
* Text entrance effects, slow image movement and a time indicator.
* Slides follow the finger or the mouse while dragging.
* Slider Library with search, filters, duplicate and delete.
* Right-to-left language support.
* Built-in Help Center.
* No external libraries and no requests to external services.

== Installation ==

1. In your WordPress dashboard, open Plugins > Add New Plugin and search for "Kashida Slider", or upload the plugin ZIP file.
2. Click Install Now, then Activate.
3. A Kashida menu appears in the dashboard, with a Slider item inside it.

No other plugin is required. WooCommerce is needed only to show products.

== Usage ==

= Create a slider =

1. Open Kashida > Slider and click Create New Slider.
2. Type a name, choose a type and click "Create and open editor".
3. Add your content:
   * Custom slider: edit the first slide in the Content and Background tabs, then click Add slide for more.
   * Dynamic content slider: choose the content source and the number of items in the Source tab.
   * Carousel slider: add several images at once, or choose a content source, in the Source tab.
   * Logo gallery: click "Add multiple logos" in the Logos tab, then choose the display in the Layout tab.
4. Check the Desktop, Tablet and Mobile previews and click Save.

= Show it on your site =

1. Copy the shortcode from the editor toolbar or from the Slider Library. It looks like this: `[kashida_slider id="123"]`
2. Edit a page, add a Shortcode block, paste the shortcode and update the page.

The shortcode also works in page builder elements that process shortcodes, such as the WPBakery Text Block.

== Frequently Asked Questions ==

= Nothing appears on my page. What should I check? =

Check that the number in the shortcode matches the slider ID in the Slider Library, and that the slider has at least one item. Dynamic sliders stay hidden from visitors when no published content matches their filters.

= Can I change the type of a slider later? =

No. The type is fixed when the slider is created. Create a new slider with the other type.

= Are logos cropped? =

No. Each logo is fitted inside the maximum height you choose. Transparent PNG, WebP or SVG images give the best result. WordPress does not accept SVG uploads by default.

= What happens for visitors who prefer reduced motion? =

The continuous logo strip is shown as a static gallery, and slide transitions are shortened.

= What happens to my sliders if I delete the plugin? =

They are kept in the database. To remove them too, add `define( 'KASHSL_REMOVE_DATA', true );` to wp-config.php before deleting the plugin.

== Changelog ==

= 1.5.0 =

* New: Logo gallery with three displays: static grid, carousel and continuous strip.
* New: option to show or hide the pause button.
* New: text entrance, slow image movement, motion styles, time indicator, carousel movement duration and mouse dragging.
* Improved: slides follow the finger while swiping.
* New: looping carousels keep moving in the same direction instead of rewinding.
* Fixed: arrows and dots no longer appear when all carousel cards already fit, and the cards are centered.
* Fixed: autoplay pauses while a visitor navigates with the keyboard.
* Fixed: adding several images to a new carousel no longer leaves an empty placeholder card.
* Changed: internal names use a longer unique prefix. Saved sliders are converted automatically and shortcodes do not change.
* Changed: all scripts and styles are loaded with the WordPress enqueue functions.

= 1.4.16 =

* Improved navigation, image loading and the editor, and fixed several dynamic content issues.

== Upgrade Notice ==

= 1.5.0 =

Adds logo galleries. Saved sliders are converted to a new internal format on the first page load, so back up your database before updating.
