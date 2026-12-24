/**
 * Swipe-to-close for Filament notifications (toasts and database notifications).
 *
 * Listeners are delegated from `document`, so notifications added by Livewire and
 * pages opened through SPA navigation need no initialization of their own.
 */
(function () {
    'use strict';

    // Guard against the script being evaluated again during SPA navigation.
    if (window.__swippableNotificationLoaded) return;
    window.__swippableNotificationLoaded = true;

    const NOTIFICATION = '.fi-no-notification, [x-data*="notificationComponent"]';
    const INTERACTIVE = 'button, a, [role="button"], [role="menuitem"], input, textarea, select';
    const CLOSE_BUTTON = '.fi-no-notification-close-btn';

    const CLOSE_THRESHOLD = 80; // Pixels to swipe before the notification closes.
    const DRAG_START = 6; // Pixels to move before a press counts as a swipe.
    const DURATION = 300;

    let swipe = null;
    const resetTimeouts = new WeakMap();

    function onPointerDown(event) {
        if (swipe || !event.isPrimary || event.button !== 0) return;
        if (!(event.target instanceof Element) || event.target.closest(INTERACTIVE)) return;

        const el = event.target.closest(NOTIFICATION);
        if (!el || el.classList.contains('swippable-notification-closing')) return;

        swipe = {
            el,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            x: 0,
            isDragging: false,
        };
    }

    function onPointerMove(event) {
        if (!swipe || event.pointerId !== swipe.pointerId) return;

        // The button was released somewhere we could not see it.
        if (event.buttons === 0) return finish(false);

        const x = event.clientX - swipe.startX;
        const y = event.clientY - swipe.startY;

        if (!swipe.isDragging) {
            if (Math.abs(x) < DRAG_START && Math.abs(y) < DRAG_START) return;

            // A vertical movement is a scroll, not a swipe.
            if (Math.abs(y) > Math.abs(x)) {
                swipe = null;
                return;
            }

            swipe.isDragging = true;
            clearTimeout(resetTimeouts.get(swipe.el));
            swipe.el.classList.add('swippable-notification-dragging');
            // Follow the pointer directly instead of through Filament's transition.
            swipe.el.style.transition = 'none';
        }

        swipe.x = x;
        swipe.el.style.transform = `translateX(${x}px)`;
        swipe.el.style.opacity = `${Math.max(0, 1 - Math.abs(x) / 300)}`;
    }

    function onPointerUp(event) {
        if (!swipe || event.pointerId !== swipe.pointerId) return;
        finish(Math.abs(swipe.x) > CLOSE_THRESHOLD);
    }

    function onPointerCancel(event) {
        if (!swipe || event.pointerId !== swipe.pointerId) return;
        finish(false);
    }

    function finish(shouldClose) {
        const { el, x, isDragging } = swipe;
        swipe = null;

        if (!isDragging) return;

        el.classList.remove('swippable-notification-dragging');
        el.style.transition = `transform ${DURATION}ms ease, opacity ${DURATION}ms ease`;

        if (shouldClose) {
            el.classList.add('swippable-notification-closing');
            el.style.transform = `translateX(${x > 0 ? 120 : -120}%)`;
            el.style.opacity = '0';
            setTimeout(() => close(el), DURATION);
            return;
        }

        el.style.transform = '';
        el.style.opacity = '';
        // Hand the element back to Filament's own transition.
        resetTimeouts.set(el, setTimeout(() => (el.style.transition = ''), DURATION));
    }

    function close(el) {
        // Livewire may have removed the notification in the meantime.
        if (!el.isConnected) return;

        const button = el.querySelector(CLOSE_BUTTON);
        if (button) return button.click();

        const component = window.Alpine?.$data(el);
        if (typeof component?.close === 'function') return component.close();

        el.remove();
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerCancel);
    // A native image or text drag would cancel the pointer in the middle of a swipe.
    document.addEventListener('dragstart', (event) => {
        if (swipe) event.preventDefault();
    });
})();
