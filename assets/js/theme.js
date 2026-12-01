/**
 * NDT4 Theme JavaScript
 *
 * @package NDT4
 * @since 4.0.0
 */

(function() {
	'use strict';

	/**
	 * Initialize theme functionality
	 */
	function init() {
		initBackToTop();
		initInPageLinks();
	}

	/**
	 * Back to top button functionality
	 */
	function initBackToTop() {
		const backToTop = document.querySelector('.back-to-top');

		if (!backToTop) {
			return;
		}

		// Show/hide based on scroll position
		function toggleBackToTop() {
			if (window.scrollY > 300) {
				backToTop.classList.add('is-visible');
			} else {
				backToTop.classList.remove('is-visible');
			}
		}

		// Throttle scroll event
		let ticking = false;
		window.addEventListener('scroll', function() {
			if (!ticking) {
				window.requestAnimationFrame(function() {
					toggleBackToTop();
					ticking = false;
				});
				ticking = true;
			}
		});

		// Initial check
		toggleBackToTop();
	}

	/**
	 * Move focus to the target of in-page links
	 *
	 * The browser follows the link: it updates the URL hash and history, and
	 * scrolls (smoothly via Conductor's CSS, or instantly under reduced motion
	 * via theme.css).
	 *
	 * When a skip link's target is not displayed (the top navigation on a narrow
	 * screen, where Conductor hides it and the menu lives behind the menu
	 * button), focus goes to the visible menu button instead.
	 */
	function initInPageLinks() {
		document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
			anchor.addEventListener('click', function(event) {
				const targetId = this.getAttribute('href');
				const target = document.getElementById(decodeURIComponent(targetId.slice(1)));

				if (target && this.closest('.skip-links') && target.getClientRects().length === 0) {
					const menuButton = Array.prototype.find.call(
						document.querySelectorAll('.global-menu-toggle'),
						function(button) {
							return button.getClientRects().length > 0;
						}
					);

					if (menuButton) {
						event.preventDefault();
						menuButton.focus();
					}
				} else if (target) {
					if (!target.hasAttribute('tabindex')) {
						target.setAttribute('tabindex', '-1');
					}
					target.focus({ preventScroll: true });
				}
			});
		});
	}

	// Initialize when DOM is ready
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
