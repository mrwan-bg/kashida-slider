=== Kashida Slider ===
Contributors: mrwanbg
Tags: slider, carousel, logo gallery, woocommerce, portfolio
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.5.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create responsive sliders, image carousels and logo galleries with flexible layouts and smooth transitions.

== Description ==

Kashida Slider is a WordPress plugin for creating and managing sliders, carousels and logo galleries from one visual editor. Build custom slides, display content from your website, showcase products and projects, or create a logo gallery for clients and partners.

The editor includes a live preview and separate desktop, tablet and mobile settings. Once saved, each slider can be placed on a page or post using its own shortcode.

= Four ways to showcase your content =

**1. Custom Slider**

* Create slides using your own images and content.
* Add a heading, description, primary button and secondary button.
* Set a background image, solid color or gradient.
* Adjust image display, focal position and overlay.
* Use a separate background image for mobile when needed.

**2. Dynamic Content Slider**

* Create slides automatically from published posts and pages.
* Display WooCommerce products when WooCommerce is installed.
* Use available custom post types, including portfolio projects.
* Filter content by available taxonomies and select items manually where supported.
* Choose the number of items and their order.
* Sort content by supported fields, including date, title and product price where available.
* Choose which content details to display, such as image, title, description, date, price and button.
* Set a description length and a fallback image.

**3. Carousel Slider**

* Display multiple cards at the same time.
* Create a carousel from custom images or website content.
* Choose from three carousel layouts.
* Set the number of visible cards for desktop, tablet and mobile.
* Adjust card spacing, image shape, borders, corner radius and content spacing.
* Set how many cards move with each navigation action.
* Support mouse dragging and touch swiping.

**4. Logo Gallery**

* Add multiple logos at once.
* Add an optional link and alternative text for each logo.
* Choose from three display modes: static grid, carousel or continuous strip.
* Set the number of logos per row for different screen sizes.
* Adjust logo height, spacing, alignment, backgrounds, borders and corner radius.
* Choose logo color effects, including grayscale and hover effects.
* Set the continuous strip speed and direction.
* Show or hide the pause control.

= Visual editor and responsive design =

* Edit slider content and appearance in a visual editor.
* Preview changes while editing.
* Preview desktop, tablet and mobile layouts.
* Set independent dimensions, typography, alignment and spacing for each device.
* Manage saved sliders in the Slider Library.
* Search and filter the library.
* Duplicate or delete saved sliders.

= Design and content controls =

* Customize slide backgrounds with images, solid colors or gradients.
* Control image display and focal position.
* Add and customize background overlays.
* Customize headings, descriptions and button styles.
* Adjust font sizes, weights, colors, alignment and spacing.
* Configure primary and secondary buttons.
* Set borders and corner radius.

= Motion and navigation =

* Choose from six slide transitions: fade, slide, zoom in, zoom out, push and wipe.
* Select a motion style and transition duration.
* Add text entrance effects.
* Apply slow image movement and horizontal panning.
* Stagger the entrance of content elements.
* Enable autoplay and configure the interval.
* Enable infinite looping.
* Pause autoplay on hover.
* Show or hide navigation arrows, pagination dots and the pause button.
* Display a time or progress indicator.

= WordPress integration =

* Give every slider its own shortcode.
* Add a slider to any page or post using a Shortcode block.
* Use the shortcode in page-builder elements that process shortcodes, including the WPBakery Text Block.
* Select images through the WordPress Media Library.
* Manage all sliders from the WordPress dashboard.

= Compatibility and accessibility =

* Supports right-to-left (RTL) and left-to-right (LTR) layouts.
* Translation-ready.
* Works with the WordPress block editor through shortcodes.
* WooCommerce is optional and is required only when displaying WooCommerce products.
* Uses WordPress enqueue functions to load plugin scripts and styles.
* Does not require external JavaScript libraries or make requests to external services.
* Includes a built-in Help Center.
* Supports keyboard navigation.
* Respects reduced-motion preferences.

== Installation ==

1. In your WordPress dashboard, go to Plugins > Add New Plugin and search for "Kashida Slider", or upload the plugin ZIP file.
2. Click Install Now, then Activate.
3. Open Kashida > Slider in the dashboard.

No other plugin is required for the core features. WooCommerce is needed only to display products.

== Usage ==

= Create a slider =

1. Open Kashida > Slider and click Create New Slider.
2. Enter a name, choose a slider type and click Create and open editor.
3. Add and configure your content in the relevant editor tabs.
4. Preview the slider on desktop, tablet and mobile.
5. Click Save.

= Display a slider =

1. Copy the shortcode from the editor toolbar or Slider Library.
2. Add a Shortcode block to a page or post.
3. Paste the shortcode and update the page.

Example:

`[kashida_slider id="123"]`

The shortcode can also be used in page-builder elements that process shortcodes, such as the WPBakery Text Block.

== Screenshots ==

1. Slider types: custom, dynamic content, carousel and logo gallery.
2. Visual editor with live preview and organized settings.
3. Custom slider content, backgrounds and design controls.
4. Slide transitions, motion effects and navigation settings.
5. Carousel layouts and card display settings.
6. Logo Gallery with grid, carousel and continuous strip layouts.
7. Dynamic content sources and content display options.
8. Responsive previews and device-specific settings.
9. WordPress compatibility, language direction and integration options.
10. Performance and accessibility features.
11. Shortcode display and WordPress page-builder integration.

== Frequently Asked Questions ==

= Nothing appears on my page. What should I check? =

Check that the ID in the shortcode matches the slider ID in the Slider Library and that the slider contains at least one item. Dynamic sliders may not display to visitors when no published content matches their filters.

= Can I change the type of a slider after creating it? =

No. The slider type is fixed when it is created. Create a new slider to use a different type.

= Do I need WooCommerce? =

No. WooCommerce is optional and is needed only if you want to display WooCommerce products.

= Can I use Kashida Slider with WPBakery? =

Yes. Add the slider shortcode to a WPBakery element that processes shortcodes, such as the Text Block.

= Are logos cropped? =

Logos are fitted within the maximum height you choose. Transparent PNG, WebP or SVG images are suitable for logo artwork. WordPress does not allow SVG uploads by default.

= What happens when a visitor prefers reduced motion? =

The continuous logo strip is displayed as a static gallery, and slide transitions are shortened.

= What happens to my sliders if I delete the plugin? =

Slider data is retained in the database by default. To remove it as well, add `define( 'KASHSL_REMOVE_DATA', true );` to wp-config.php before deleting the plugin.

== Changelog ==

= 1.5.0 =
* New: Logo Gallery with three display modes: static grid, carousel and continuous strip.
* New: Option to show or hide the pause button.
* New: Text entrance effects, slow image movement, motion styles and a time indicator.
* New: Carousel movement duration and mouse dragging.
* Improved: Slides follow the finger while swiping.
* Improved: Looping carousels continue in the same direction instead of rewinding.
* Fixed: Navigation arrows and dots are hidden when all carousel cards fit; cards are centered.
* Fixed: Autoplay pauses while a visitor navigates with the keyboard.
* Fixed: Adding multiple images to a new carousel no longer leaves an empty placeholder card.
* Changed: Internal names use a longer unique prefix. Saved sliders are converted automatically and existing shortcodes remain unchanged.
* Changed: Scripts and styles are loaded using WordPress enqueue functions.

= 1.4.16 =
* Improved navigation, image loading and the editor.
* Fixed several dynamic content issues.

== Upgrade Notice ==

= 1.5.0 =
Adds the Logo Gallery and new motion and carousel controls. Saved sliders are converted to a new internal format on the first page load after updating. Back up your database before updating.

== الوصف بالعربية ==

**Kashida Slider** إضافة ووردبريس لإنشاء السلايدرات والكاروسيل ومعارض الشعارات، من خلال محرر مرئي يوفر معاينة مباشرة وتحكماً في التصميم وطريقة العرض على مختلف الأجهزة.

تتيح الإضافة إنشاء عروض مخصصة، وعرض محتوى الموقع تلقائياً، واستعراض المنتجات والمشاريع، وإنشاء معارض لشعارات العملاء والشركاء. ويمكن إدراج كل عرض في صفحات الموقع ومقالاته باستخدام رمز قصير مستقل.

= أنواع العروض =

**1. السلايدر المخصص (Custom Slider)**

* إنشاء شرائح باستخدام الصور والمحتوى الخاص بك.
* إضافة عنوان ووصف وزر رئيسي وزر ثانوي.
* تخصيص خلفية كل شريحة بصورة أو لون ثابت أو تدرج لوني.
* التحكم في طريقة عرض الصورة وموضع التركيز وطبقة التظليل.
* إمكانية استخدام صورة خلفية مستقلة للهواتف.

**2. سلايدر المحتوى الديناميكي (Dynamic Content Slider)**

* جلب المقالات والصفحات المنشورة تلقائياً.
* عرض منتجات WooCommerce عند تثبيت الإضافة.
* دعم أنواع المحتوى المخصصة المتاحة، بما فيها مشاريع الأعمال.
* تصفية المحتوى حسب التصنيفات وأنواع التصنيف المتاحة.
* اختيار العناصر يدوياً حيثما يتوفر ذلك.
* تحديد عدد العناصر وطريقة ترتيبها.
* الترتيب حسب الحقول المدعومة، مثل التاريخ والعنوان وسعر المنتج عند توفره.
* التحكم في إظهار الصور والعناوين والأوصاف والتواريخ والأسعار والأزرار.
* تحديد طول الوصف واستخدام صورة بديلة عند غياب الصورة.

**3. الكاروسيل (Carousel Slider)**

* عرض عدة بطاقات في الوقت نفسه.
* إنشاء الكاروسيل من صور مخصصة أو من محتوى الموقع.
* الاختيار من بين ثلاثة أنماط للعرض.
* تحديد عدد البطاقات الظاهرة لكل جهاز.
* التحكم في المسافات وأشكال الصور والحدود واستدارة الزوايا.
* تحديد عدد البطاقات التي يتم تجاوزها عند التنقل.
* دعم السحب باستخدام الماوس واللمس.

**4. معرض الشعارات (Logo Gallery)**

* إضافة عدة شعارات دفعة واحدة.
* إضافة رابط اختياري ونص بديل لكل شعار.
* ثلاثة أنماط للعرض: شبكة ثابتة، كاروسيل، وشريط متحرك مستمر.
* تحديد عدد الشعارات في الصف لكل جهاز.
* التحكم في ارتفاع الشعارات والمسافات والمحاذاة والخلفيات والحدود.
* تخصيص تأثيرات الألوان، بما فيها Grayscale وتأثير Hover.
* التحكم في سرعة الشريط المتحرك واتجاهه.
* إمكانية إظهار أو إخفاء زر الإيقاف المؤقت.

= محرر التصميم والمعاينة =

* محرر مرئي لتعديل المحتوى والتصميم.
* معاينة مباشرة أثناء التعديل.
* معاينة مستقلة للكمبيوتر والتابلت والهاتف.
* إعدادات مستقلة للأبعاد والخطوط والمحاذاة والمسافات لكل جهاز.
* مكتبة مركزية لإدارة السلايدرات المحفوظة.
* البحث والتصفية داخل المكتبة.
* نسخ السلايدرات وحذفها.

= تخصيص التصميم =

* تخصيص الخلفيات بالصور والألوان والتدرجات اللونية.
* التحكم في طريقة عرض الصور وموضع التركيز.
* إضافة طبقات تظليل وتخصيصها.
* تخصيص العناوين والأوصاف والأزرار.
* التحكم في أحجام الخطوط وأوزانها وألوانها ومحاذاتها.
* تخصيص الزر الرئيسي والزر الثانوي.
* التحكم في الحدود واستدارة الزوايا والمسافات.

= الحركات والمؤثرات =

* ستة أنواع من انتقالات الشرائح: Fade وSlide وZoom In وZoom Out وPush وWipe.
* اختيار نمط الحركة ومدة الانتقال.
* إضافة تأثيرات دخول النصوص.
* تطبيق حركة بطيئة للصور والتكبير والتصغير والتحريك الأفقي.
* ظهور متدرج لعناصر المحتوى.
* التشغيل التلقائي وتحديد الفاصل الزمني.
* التكرار المستمر للشرائح.
* إيقاف التشغيل عند مرور المؤشر.
* إظهار أو إخفاء أسهم التنقل ونقاط الترقيم وزر الإيقاف المؤقت.
* عرض مؤشر زمني أو مؤشر تقدم.

= التوافق وسهولة الاستخدام =

* دعم اتجاه الكتابة من اليمين إلى اليسار (RTL) ومن اليسار إلى اليمين (LTR).
* جاهزية الترجمة ودعم المواقع متعددة اللغات.
* إمكانية إدراج العروض في محرر WordPress باستخدام Shortcode Block.
* التوافق مع WPBakery عبر العناصر التي تنفذ الرموز القصيرة.
* استخدام مكتبة وسائط WordPress لاختيار الصور.
* لا تتطلب الوظائف الأساسية تثبيت إضافات أخرى.
* WooCommerce اختياري، ويلزم فقط لعرض المنتجات.
* لا تعتمد على مكتبات JavaScript خارجية أو خدمات خارجية.
* مركز مساعدة مدمج داخل الإضافة.

= الأداء وإمكانية الوصول =

* تحميل الصور عند الحاجة (Lazy Loading).
* تحسين تحميل الصور وفك ترميزها.
* تخزين مؤقت للمحتوى الديناميكي.
* تحميل ملفات CSS وJavaScript باستخدام وظائف WordPress المعتمدة.
* دعم التنقل باستخدام لوحة المفاتيح.
* مراعاة إعدادات تقليل الحركة (Reduced Motion).
* استخدام عناصر HTML دلالية لتحسين بنية المحتوى.

= طريقة الاستخدام =

1. افتح Kashida > Slider من لوحة تحكم WordPress.
2. اختر إنشاء سلايدر جديد.
3. أدخل الاسم وحدد نوع العرض.
4. أضف المحتوى واضبط التصميم من المحرر.
5. راجع المعاينة على الكمبيوتر والتابلت والهاتف، ثم احفظ.

لإظهار السلايدر، انسخ الرمز القصير الخاص به وأضفه إلى صفحة أو مقالة باستخدام عنصر Shortcode.

مثال:

`[kashida_slider id="123"]`

يمكن أيضاً استخدام الرمز القصير داخل عناصر بناء الصفحات التي تدعم تنفيذ Shortcodes، مثل WPBakery Text Block.

= المتطلبات =

* WordPress 6.0 أو أحدث.
* PHP 7.4 أو أحدث.
* WooCommerce اختياري، ويُستخدم فقط عند عرض المنتجات.

== روابط ==

الموقع: https://kashida.ly/
