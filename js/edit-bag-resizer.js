(function () {
    'use strict';

    var commandWindow = null;
    var editPane = null;
    var bagPane = null;
    var divider = null;
    var dragging = false;
    var activePointerId = null;
    var lastEditRatio = 0.58;
    var resizeFrame = null;

    var clamp = function (value, min, max) {
        if (!isFinite(value)) {
            return min;
        }

        return Math.min(Math.max(value, min), max);
    };

    var getMetrics = function () {
        if (!commandWindow || !divider || !editPane || !bagPane) {
            return null;
        }

        var containerRect = commandWindow.getBoundingClientRect();
        var dividerRect = divider.getBoundingClientRect();
        var containerWidth = containerRect.width;
        var dividerWidth = dividerRect.width || 8;
        var availableWidth = Math.max(0, containerWidth - dividerWidth);

        if (!availableWidth) {
            return null;
        }

        return {
            containerLeft: containerRect.left,
            availableWidth: availableWidth,
            dividerWidth: dividerWidth
        };
    };

    var applyEditWidth = function (requestedWidth) {
        var metrics = getMetrics();
        var minEditWidth = 320;
        var minBagWidth = 300;
        var maxEditWidth;
        var editWidth;

        if (!metrics) {
            return;
        }

        maxEditWidth = Math.max(minEditWidth, metrics.availableWidth - minBagWidth);
        if (maxEditWidth < minEditWidth) {
            minEditWidth = Math.max(240, Math.floor(metrics.availableWidth * 0.45));
            minBagWidth = Math.max(300, metrics.availableWidth - minEditWidth);
            maxEditWidth = Math.max(minEditWidth, metrics.availableWidth - minBagWidth);
        }

        editWidth = clamp(
            typeof requestedWidth === 'number' ? requestedWidth : metrics.availableWidth * lastEditRatio,
            minEditWidth,
            maxEditWidth
        );

        lastEditRatio = editWidth / metrics.availableWidth;
        commandWindow.style.setProperty('--edit-bag-edit-width', Math.round(editWidth) + 'px');
    };

    var syncFromLayout = function () {
        var metrics;
        var editWidth;

        if (!commandWindow || !editPane || !bagPane) {
            return;
        }

        metrics = getMetrics();
        if (!metrics) {
            return;
        }

        editWidth = editPane.getBoundingClientRect().width;
        if (editWidth > 0) {
            lastEditRatio = clamp(editWidth / metrics.availableWidth, 0.2, 0.8);
        }

        applyEditWidth(metrics.availableWidth * lastEditRatio);
    };

    var scheduleSync = function () {
        if (resizeFrame) {
            return;
        }

        resizeFrame = window.requestAnimationFrame(function () {
            resizeFrame = null;
            syncFromLayout();
        });
    };

    var stopDragging = function (event) {
        if (!dragging) {
            return;
        }

        if (event && activePointerId !== null && typeof event.pointerId === 'number' && event.pointerId !== activePointerId) {
            return;
        }

        dragging = false;
        activePointerId = null;
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerup', stopDragging);
        document.removeEventListener('pointercancel', stopDragging);
    };

    var onPointerMove = function (event) {
        var metrics;
        var desiredEditWidth;

        if (!dragging || !event) {
            return;
        }

        if (activePointerId !== null && typeof event.pointerId === 'number' && event.pointerId !== activePointerId) {
            return;
        }

        metrics = getMetrics();
        if (!metrics) {
            return;
        }

        desiredEditWidth = typeof event.clientX === 'number' ? event.clientX - metrics.containerLeft : metrics.availableWidth * lastEditRatio;
        applyEditWidth(desiredEditWidth);
        event.preventDefault();
    };

    var beginDrag = function (event) {
        if (!event || event.button !== 0) {
            return;
        }

        dragging = true;
        activePointerId = typeof event.pointerId === 'number' ? event.pointerId : null;

        if (divider.setPointerCapture && activePointerId !== null) {
            try {
                divider.setPointerCapture(activePointerId);
            } catch (error) {
                console.warn(error);
            }
        }

        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', stopDragging);
        document.addEventListener('pointercancel', stopDragging);
        event.preventDefault();
        event.stopPropagation();
    };

    var init = function () {
        commandWindow = document.querySelector('.command-window');
        editPane = document.querySelector('.edit-window');
        bagPane = document.querySelector('.bag-window');
        divider = document.querySelector('.edit-bag-divider');

        if (!commandWindow || !editPane || !bagPane || !divider) {
            return;
        }

        syncFromLayout();
        divider.addEventListener('pointerdown', beginDrag);
        window.addEventListener('resize', scheduleSync);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
