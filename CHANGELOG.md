# Change Log

## [Unreleased]

- FIX: A page or post title with HTML in it (such as `<em>` around a book title) no longer shows the tags as text in the breadcrumbs or in the section menu beside pages with top navigation; those two now show the title as plain text
- NEW: By default every page now advertises the site's posts feed and comments feed, so browsers and feed readers can find them
- FIX: Each "Read more" link in archive post lists (category, tag, author and date archives) now has the post title in its screen reader name, so the links can be told apart; nothing changes visually
- FIX: WordPress cron and WP-CLI now see theme updates, not only wp-admin, so auto-updates switched on for the theme install releases by themselves and `wp theme update` works. Sites on 1.0.6 or older need to install the release with this fix from wp-admin; automatic updates work from the release after it
- REMOVE: The inline `ndt4Data` JavaScript global (it only held `navStyle`) that every front-end page printed; nothing in the theme or Conductor's `ndt.js` read it. A child theme or plugin that read `ndt4Data.navStyle` should read the `nav-top--true` / `nav-top--false` body class or call `ndt4_get_navigation_style()` in PHP instead
- REMOVE: `ndt4_posted_by()`, `ndt4_post_thumbnail()`, `ndt4_has_parent()`, `ndt4_get_child_pages()`, `ndt4_sanitize_header_bg()` and `ndt4_sanitize_mark_position()`, deprecated in 1.0.6. A child theme that still calls one will get a fatal error; copy the function from 1.0.6's `inc/deprecated.php` into the child theme, without its `_deprecated_function()` line, before updating

## [1.0.6] 2026-12-21

- FIX: Clicking an in-page link jumps to the target instead of smooth scrolling when the visitor asks for reduced motion
- FIX: Links in page content are underlined again; links outside `<main>` are not
- FIX: Card Grid and Contact Block patterns no longer set a white background, so newly inserted patterns follow the page background in dark mode
- FIX: Hero Banner pattern no longer adds a second `h1` to the page; its heading is an `h2` with Conductor's `.h1` class, which the editor now sizes like an `h1`
- FIX: Newly inserted Contact Block patterns start their headings at `h2` instead of `h3`, so they follow the page title in order; Conductor's `.h3` and `.h4` classes keep their look
- FIX: In-page links (e.g. a table of contents) update the address bar, so the section can be shared and the Back button returns to where you were
- FIX: Image captions are readable in dark mode; they now use Conductor's caption color instead of a fixed gray
- FIX: The Page Lede panel no longer logs a deprecation warning in the block editor; it uses `wp.editor.PluginDocumentSettingPanel` (WordPress 6.6+) instead of `wp.editPost`
- FIX: Share links shown without Conductor's `ndt.js` use the post title as plain text, so X, LinkedIn and email no longer show HTML entities such as `&#8217;` for apostrophes and quotes
- FIX: Page titles with apostrophes, quotes, dashes, `&` or accented letters are no longer drawn smaller than other titles of the same length; the title's `data-length`, which Conductor uses to size it, now counts the characters visitors see instead of the bytes of the title's HTML
- FIX: Site names of 40 characters or fewer that contain `&`, an apostrophe, quotes or accented letters keep the full-size header title; the 40-character check that switches to Conductor's smaller `site-title--long` size now counts the characters visitors see, as Conductor does
- FIX: A page title that is one long word ("Telecommunications", or a long search term) no longer widens the page past a phone's screen; it breaks inside the word when it can't fit
- FIX: With the top navigation, "Skip to navigation" on a narrow screen, where the navigation is hidden behind the menu button, moves focus to the menu button instead of leaving it where it was
- FIX: When comments run over more than one page, the two comment navigation landmarks before and after the list have different names ("Comments, top" and "Comments, bottom"), so screen reader users can tell them apart
- FIX: In post lists and search results, a screen reader no longer reads "Updated: <date>" as part of the post date link's name, and the word "Updated:" can be translated and is separated from the date
- FIX: In the blog and archive post lists, the thumbnail link is hidden from keyboard and screen reader users, so the title is the one link to each post instead of an extra tab stop (and, when the image has no alt text, an unnamed link) beside it; the image still works as a link for mouse and touch users, and a blog-list post with no title keeps its thumbnail link as the only link
- CHANGE: Off-site links no longer open in a new tab
- CHANGE: Share links no longer open in a new tab when Conductor's `ndt.js` doesn't load
- DEPRECATE: `ndt4_posted_by()`, `ndt4_post_thumbnail()`, `ndt4_has_parent()` and `ndt4_get_child_pages()`, which the theme no longer uses, and `ndt4_sanitize_header_bg()` and `ndt4_sanitize_mark_position()`, sanitizers for Customizer settings that were never registered. They still work but log a deprecation notice, and will be removed in a later release
- REMOVE: Unregistered `ndt4_global_nav`, `ndt4_mark_position` and `ndt4_animate` Customizer settings, the empty Header section, and the header and side-nav markup that read them (`header-group--logo`, `animate--header`, the side-nav search form)
- REMOVE: `rel="noopener"` on footer links that don't open a new tab

## [1.0.5] 2026-09-23

- NEW: Define `window.NDTConductorHost` before `ndt.js` loads, for Conductor's cookie handling
- NEW: Back to Top button is output in the footer when enabled in **Customize → Content Options** (now off by default)
- NEW: `ndt4_register_layout()` accepts `has_sidebar`, and `ndt4_layout_has_sidebar()` is filterable
- FIX: Button List block now saves its inner Button blocks; previously they were lost on save and nothing rendered on the front end
- FIX: Card block shows the image on the Featured variant to match the editor, skips an empty title, and no longer shows a stray "0" in the Image panel
- FIX: Button block no longer renders with an empty `href`, and can only be inserted inside a Button List
- FIX: Customizer live preview for the site title and tagline; settings whose markup is omitted when empty (tagline toggle, footer, contact, social) now refresh the preview
- FIX: Home icon setting defaults to on, matching what the header already rendered
- FIX: Address is saved as plain text and keeps its line breaks in the footer and JSON-LD
- FIX: Top-nav section subnav no longer nests child pages inside an unclosed `<li>`
- FIX: Duplicate menu and menu item IDs from the global-menu copy of the side nav
- FIX: Posts page menu item is no longer highlighted on search results and 404 pages
- FIX: Single posts and pages no longer render an empty `.page-sidebar`
- FIX: X and Email share buttons pointed to icons that don't exist
- FIX: `ndt4_entry_footer()` left its `<ul>` unclosed
- FIX: Breadcrumbs showed a literal `<span>` on custom post type and custom taxonomy archives
- FIX: Skip-to-navigation link is only output when its target exists
- FIX: Sidebar search form submitted to `/search/` instead of the site root
- FIX: Global-menu dialog has an accessible name; dialog and search form strings are translatable
- FIX: Smooth scroll works with IDs that start with a digit (e.g. footnotes) and is no longer cancelled by focus
- FIX: Full-width blocks no longer cause horizontal scroll when the scrollbar takes up space
- FIX: `NDT4_VERSION` reads the parent theme's version, so assets are cache-busted under a child theme
- FIX: Editor sidebar script no longer loads in the block widgets editor
- FIX: JSON-LD organization name no longer contains HTML entities
- FIX: Top-nav Home item is detected by URL instead of the title "Home"
- FIX: Default widgets no longer overwrite existing widget instances on theme activation
- CHANGE: Requires WordPress 6.6, matching theme.json version 3
- REMOVE: Default Social Share Image Customizer setting, which was never used
- REMOVE: Unused templates and template parts (`sidebar.php`, `template-parts/content/*`, `template-parts/header/*`, `template-parts/footer/*`, `nav-mobile.php`, `nav-global-menu.php`) and `assets/js/navigation.js`, which targeted markup the theme doesn't render

## [1.0.4] 2026-08-07

- FIX: Side navigation now renders in the sidebar on the Posts page, archives, search results, and 404. `do_action()` with no arguments passes an empty string to callbacks, which overrode `ndt4_render_nav_sidebar()`'s `$nav_part` default on templates registering it by name; layout hooks now register with `accepted_args = 0`
- REMOVE: Unused `template-parts/navigation/nav-side.php`, which contained a duplicate `NDT4_Side_Nav_Walker` definition that would fatal if the file were ever loaded

## [1.0.3] 2026-07-14

- FIX: Add .page-image style to theme.css to prevent WordPress base styles from breaking margin on container-sized feature images

## [1.0.2] - 2026-04-14

- NEW: Single post template now emits schema-rich `NewsArticle` markup — outer `<article typeof="NewsArticle">` spans header/primary/footer/sidebar, with `property="headline"`, `datePublished`, author, `image`, `dateModified`, publisher, `mainEntityOfPage`, and a `.page-secondary.article-footer` share block between `.page-primary` and `.page-sidebar`
- NEW: Posts page (`index.php`) listing cards include a `.article-meta` block with `datePublished`, linked author, image, `dateModified`, and publisher schema between the card title and excerpt; `typeof="Article"` on the listing wrapper
- NEW: `ndt4_register_layout()` now accepts `primary_attrs` (associative array) which flows through a new `ndt4_page_primary_attrs` filter rendered by `header.php`; used by single posts to add `property="mainEntityOfPage"` directly to `.page-primary`
- NEW: `.article-page-wrapper { display: contents }` keeps the outer `<article>` semantic without breaking Conductor's grid, which operates on direct children of `.site-content`
- NEW: Post navigation and comment consent label style tweaks
- NEW: Plugin dark-mode opt-out — popular plugins (The Events Calendar, WooCommerce, Contact Form 7, Gravity Forms, WPForms, Ninja Forms, MailChimp, bbPress, BuddyPress, Elementor, LearnDash, EDD, Smash Balloon, Beaver Builder, Jetpack Forms, WP Recipe Maker, TablePress) now render against a white panel with `color-scheme: light` when the site is in dark mode, since most plugins don't honor light/dark themes
- REMOVE: News CPT (`ndt4_news`), News Category taxonomy (`ndt4_news_category`), and all related templates, template parts, customizer setting, pattern, and pattern category. Themes shouldn't define content types — switching themes orphans CPT content. Sites that need a "News" stream should use built-in Posts (rename the menu label if desired) or a companion plugin.
- CHANGE: `ndt4-news-thumb` image size renamed to `ndt4-list-thumb` (now used by generic post lists in `index.php` / `archive.php`)
- CHANGE: 404 page's "Recent News" widget now shows recent Posts
- FIX: CPT singles (e.g. an individual event) now mark the menu item pointing at the CPT archive as `current-menu-ancestor` so the parent nav item highlights correctly
- FIX: Posts page menu item no longer falsely flagged as the active parent on CPT archives, CPT singles, and custom-taxonomy archives
- FIX: Suppress Conductor's auto-detected external-link icon on links that aren't explicitly marked external (`target="_blank"`, `rel="external"`, or `.external-link`); avoids false positives on absolute internal URLs emitted by WordPress and plugins
- NEW: Plugin-agnostic layout shell — `.page-primary` wrapper now lives in `header.php`/`footer.php`; theme templates inject `.page-header`/`.page-sidebar` via `ndt4_before_main_content`/`ndt4_after_main_content` hooks
- NEW: `ndt4_register_layout()` helper for templates to declare header/sidebar callbacks and primary class modifiers in one call
- NEW: Blockquote block — `imageAlt` attribute with editor field; alt text auto-seeds from media library and falls back to author name
- FIX: The Events Calendar (and other plugin) archive/single templates now lay out correctly inside the Conductor grid
- FIX: News archive/single templates no longer emit a nested `<main>` element
- FIX: Single posts had `.page-sidebar` rendered before `.page-header` in source order
- FIX: Archive, search, 404, and Posts page now get `page--full-width` body class and `block-center` automatically when no sidebar is rendered
- FIX: Search query output now properly escaped in `search.php`
- FIX: Side-nav walker now matches the same active-class variants as the top-nav walker
- FIX: Schema.org social URLs validated via `esc_url_raw()`
- FIX: Card block background-color class now validated against an allow-list
- CHANGE: Button block default link is `''` instead of `'#'`; editor shows a "Required" hint
- CHANGE: News archive uses `.page-header`/`.page-title-wrapper` markup matching `page.php`
- REMOVE: Dead `ndt4_animate` enqueue and orphan `assets/css/animate.css`
- REMOVE: Unused `nonce` and `ajaxUrl` from `ndt4Data` localized script
- REMOVE: Dead `$root_aria` variable in `nav-subnav.php`

## [1.0.1] - 2026-02-16

- FIX: Sticky nav hover class
- FIX: Remove functions that were disabling default block styles
- CHANGE: Posted/Updated dates visual styles
- CHANGE: Search results heading styles