$(document).ready(function () {
    
    'use strict';
    
    var hrefValue = "",
        currentMousePos = {
            x: -1,
            y: -1
        },
        windowHeight = $(window).height(),
        livePreviewTimer = null,
        livePreviewDelay = 300,
        lastValidCommand = "",
        htmlcommandEl = null,
        componentBackpack = null,
        componentBackpackStatusEl = null,
        componentBackpackStatusTimer = null,
        componentBackpackActionsEl = null,
        htmlcommandSelectionStart = null,
        htmlcommandSelectionEnd = null,
        debugLevelPanelEl = null,
        debugLevelSelectEl = null,
        debugAxesOverlayEl = null,
        debugAxesAxisXEl = null,
        debugAxesAxisYEl = null,
        debugAxesCoordinateEl = null,
        debugAxesEnabled = false,
        debugPropertyInspectorEnabled = false,
        insertPaletteCatalog = [],
        insertPaletteCategories = [],
        insertPaletteCategorySelectEl = null,
        insertPaletteGridEl = null,
        insertPaletteDetailEl = null,
        insertPaletteLoadPromise = null,
        insertPaletteSelectedCategory = '',
        insertPaletteSelectedKey = '',
        editWindowEl = null,
        editPanelEl = null,
        bagWindowEl = null,
        editWindowVisible = true,
        lastHoverTarget = null,
        lastHoverPageX = -1,
        lastHoverPageY = -1;

    var isLikelyIncompleteCommand = function (text) {
        var trimmed = $.trim(text);

        if (!trimmed) {
            return true;
        }

        if (trimmed.charAt(0) === '<' && trimmed.indexOf('>') === -1) {
            return true;
        }

        if ((trimmed.match(/</g) || []).length > (trimmed.match(/>/g) || []).length) {
            return true;
        }

        return false;
    };

    var applySandboxCommand = function (text, options) {
        var shouldPlayPickup = !options || options.playPickup !== false;
        var allowSilentFailure = options && options.silent === true;

        if (typeof text !== 'string') {
            return false;
        }

        if (isLikelyIncompleteCommand(text)) {
            return false;
        }

        try {
            if (shouldPlayPickup) {
                document.getElementById('pickup').play();
            }

            $("div#sandbox").html(text);

            if (shouldPlayPickup && $("div#sandbox a").length > 0) {
                hrefValue = $("div#sandbox a").attr('href');
                console.log(hrefValue);
            }

            $('div#sandbox').children("div").addClass("platform obstacle");
            $('div#sandbox').children("a").addClass(""); //portal
            $('div#sandbox').children("p").addClass("platform obstacle move-up-down"); //elevator?
            $('div#sandbox').children("span").addClass("platform-no-bottom obstacle"); //no collider on bottom
            $('div#sandbox').children("img").addClass("");
            $('div#sandbox').children().hide().fadeIn(500);
            Collision.updateObstacles('obstacle');
            lastValidCommand = text;
            return true;
        } catch (error) {
            if (!allowSilentFailure) {
                console.error(error);
            }
            return false;
        }
    };

    var escapeHtml = function (value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[character];
        });
    };

    var getTargetClassName = function (target) {
        return typeof target.className === 'string' ? target.className : '';
    };

    var getTargetSnapshot = function (target) {
        var targetId = target && target.id ? target.id : '';
        var targetClass = target ? getTargetClassName(target) : '';
        var targetTag = target && target.tagName ? target.tagName.toLowerCase() : '';
        var targetCssSelector = targetTag;

        if (targetId) {
            targetCssSelector = '#' + targetId;
        } else if (targetClass) {
            targetCssSelector = '.' + targetClass.split(/\s+/)[0];
        }

        return {
            targetNode: target || null,
            targetId: targetId,
            targetClass: targetClass,
            targetTag: targetTag,
            targetCssSelector: targetCssSelector,
            x: currentMousePos.x,
            y: windowHeight - currentMousePos.y
        };
    };

    var buildTooltipHtml = function (snapshot) {
        return (
            "<div class='mouse-tip-row'><span class='mouse-tip-label'>ID:</span><span class='mouse-tip-value'>" + escapeHtml(snapshot.targetId || "") + "</span></div>" +
            "<div class='mouse-tip-row'><span class='mouse-tip-label'>Class:</span><span class='mouse-tip-value'>" + escapeHtml(snapshot.targetClass || "") + "</span></div>" +
            "<div class='mouse-tip-row'><span class='mouse-tip-label'>Tag:</span><span class='mouse-tip-value'>" + escapeHtml(snapshot.targetTag ? snapshot.targetTag.toUpperCase() : '') + "</span></div>" +
            "<div class='mouse-tip-row'><span class='mouse-tip-label'>Sélecteur CSS:</span><span class='mouse-tip-value'>" + escapeHtml(snapshot.targetCssSelector) + "</span></div>"
        );
    };

    var buildTooltipRowHtml = function (label, value) {
        return "<div class='mouse-tip-row'><span class='mouse-tip-label'>" + escapeHtml(label) + ":</span><span class='mouse-tip-value'>" + escapeHtml(value || '') + "</span></div>";
    };

    var buildSinglePropertyTooltipHtml = function (label, value) {
        if (!value && value !== 0) {
            return '';
        }

        return buildTooltipRowHtml(label, value);
    };

    var buildBackpackTooltipHtml = function () {
        var rows = [];

        if (!componentBackpack) {
            return buildTooltipRowHtml('Sac', 'vide');
        }

        if (componentBackpack.hasCoordinates) {
            if (componentBackpack.xText) {
                rows.push(buildTooltipRowHtml('X', componentBackpack.xText));
            }
            if (componentBackpack.yText) {
                rows.push(buildTooltipRowHtml('Y', componentBackpack.yText));
            }
        }

        if (componentBackpack.hasProperties) {
            if (componentBackpack.targetId) {
                rows.push(buildTooltipRowHtml('ID', componentBackpack.targetId));
            }
            if (componentBackpack.targetClass) {
                rows.push(buildTooltipRowHtml('Class', componentBackpack.targetClass));
            }
            if (componentBackpack.targetTag) {
                rows.push(buildTooltipRowHtml('Tag', componentBackpack.targetTag.toUpperCase()));
            }
            if (componentBackpack.targetCssSelector) {
                rows.push(buildTooltipRowHtml('Sélecteur CSS', componentBackpack.targetCssSelector));
            }
        }

        if (!rows.length) {
            return buildTooltipRowHtml('Sac', 'vide');
        }

        return rows.join('');
    };

    var getBackpackPropertyValue = function (propertyName) {
        if (!componentBackpack || !propertyName) {
            return '';
        }

        switch (propertyName) {
        case 'id':
            return componentBackpack.idText || '';
        case 'class':
            return componentBackpack.classText || '';
        case 'tag':
            return componentBackpack.tagText || '';
        case 'css':
            return componentBackpack.cssText || '';
        case 'x':
            return componentBackpack.xText || '';
        case 'y':
            return componentBackpack.yText || '';
        case 'xy':
            return componentBackpack.xyText || '';
        default:
            return '';
        }
    };

    var getBackpackPropertyLabel = function (propertyName) {
        switch (propertyName) {
        case 'id':
            return 'ID';
        case 'class':
            return 'Class';
        case 'tag':
            return 'Tag';
        case 'css':
            return 'Sélecteur CSS';
        case 'x':
            return 'X';
        case 'y':
            return 'Y';
        case 'xy':
            return 'XY';
        default:
            return '';
        }
    };

    var getTooltipMode = function (target) {
        var targetEl = $(target),
            propertyButton = targetEl.closest('[data-backpack-property]');

        if (propertyButton.length) {
            return {
                type: 'backpack-property',
                property: propertyButton.data('backpackProperty') || propertyButton.attr('data-backpack-property') || '',
                target: propertyButton.get(0)
            };
        }

        if (targetEl.closest('#debug-level-panel, #debug-level-select, #debug-level-load').length) {
            return null;
        }

        if (targetEl.closest('#htmlcommand, .command-window, .backpack-row, .backpack-status, .backpack-help, #backpack-actions').length) {
            return {
                type: 'backpack',
                target: target
            };
        }

        if (isCaptureTarget(target)) {
            return {
                type: 'component',
                target: target
            };
        }

        return null;
    };

    var getCoordinateSnapshot = function (event) {
        var x = Math.max(0, Math.round(event.pageX)),
            y = Math.max(0, Math.round(windowHeight - event.pageY));

        return {
            x: x,
            y: y,
            xText: x + 'px',
            yText: y + 'px',
            xyText: 'left: ' + x + 'px; bottom: ' + y + 'px;'
        };
    };

    var buildBackpackText = function (snapshot) {
        var lines = ['<!-- Composant capturé -->'];

        if (snapshot.hasProperties) {
            lines.push('<!-- Tag: ' + (snapshot.targetTag ? snapshot.targetTag.toUpperCase() : '') + ' -->');
            lines.push('<!-- ID: ' + (snapshot.targetId || '') + ' -->');
            lines.push('<!-- Class: ' + (snapshot.targetClass || '') + ' -->');
            lines.push('<!-- Sélecteur CSS: ' + (snapshot.targetCssSelector || '') + ' -->');
        }

        if (snapshot.hasCoordinates) {
            lines.push('<!-- X: ' + (snapshot.xText || (typeof snapshot.x === 'number' ? snapshot.x + 'px' : '')) + ' -->');
            lines.push('<!-- Y: ' + (snapshot.yText || (typeof snapshot.y === 'number' ? snapshot.y + 'px' : '')) + ' -->');
        }

        return lines.join('\n');
    };

    var buildTagTemplateForTarget = function (target, tagName) {
        var tag = (tagName || '').toLowerCase();
        var el = target || null;

        if (!tag) {
            return '';
        }

        if (tag === 'img') {
            return '<img src="' + escapeHtml((el && el.getAttribute && el.getAttribute('src')) || 'images/eye.png') + '" alt="' + escapeHtml((el && el.getAttribute && el.getAttribute('alt')) || 'Image') + '">';
        }

        if (tag === 'a') {
            return '<a href="' + escapeHtml((el && el.getAttribute && el.getAttribute('href')) || '#') + '"></a>';
        }

        if (tag === 'button') {
            return '<button type="button"></button>';
        }

        return '<' + tag + '></' + tag + '>';
    };

    var getInsertPaletteSafeItems = function () {
        return insertPaletteCatalog.filter(function (entry) {
            return !!(entry && entry.safe_for_beginner);
        });
    };

    var getInsertPaletteVisibleCategoryOrder = function () {
        return [
            'Base HTML',
            'Construction niveau',
            'Animations'
        ];
    };

    var getInsertPaletteVisibleCategoryGroups = function () {
        return {
            'Base HTML': ['Bases HTML', 'Contenu pédagogique'],
            'Construction niveau': ['Construction du niveau', 'Gameplay', 'Décor'],
            'Animations': ['Animation']
        };
    };

    var getInsertPaletteSourceCategoriesForVisibleCategory = function (visibleCategory) {
        var groups = getInsertPaletteVisibleCategoryGroups();

        return groups[visibleCategory] ? groups[visibleCategory].slice() : [];
    };

    var normalizeInsertPaletteEntry = function (entry) {
        if (!entry) {
            return null;
        }

        return {
            name: entry.name || '',
            tags: Array.isArray(entry.tags) ? entry.tags.slice() : [],
            required_classes: Array.isArray(entry.required_classes) ? entry.required_classes.slice() : [],
            optional_classes: Array.isArray(entry.optional_classes) ? entry.optional_classes.slice() : [],
            supported_attributes: Array.isArray(entry.supported_attributes) ? entry.supported_attributes.slice() : [],
            supported_styles: Array.isArray(entry.supported_styles) ? entry.supported_styles.slice() : [],
            gameplay_roles: Array.isArray(entry.gameplay_roles) ? entry.gameplay_roles.slice() : [],
            collision: !!entry.collision,
            animations: Array.isArray(entry.animations) ? entry.animations.slice() : [],
            examples: Array.isArray(entry.examples) ? entry.examples.slice() : [],
            source_files: Array.isArray(entry.source_files) ? entry.source_files.slice() : [],
            status: entry.status || '',
            warnings: Array.isArray(entry.warnings) ? entry.warnings.slice() : [],
            category: entry.category || '',
            label: entry.label || entry.name || '',
            safe_for_beginner: !!entry.safe_for_beginner,
            insert_template: typeof entry.insert_template === 'string' ? entry.insert_template : '',
            summary: entry.summary || ''
        };
    };

    var getInsertPaletteCategories = function (items) {
        var order = getInsertPaletteVisibleCategoryOrder();
        var categoryMap = {};
        var visibleGroups = getInsertPaletteVisibleCategoryGroups();

        items.forEach(function (entry) {
            if (!entry || !entry.category) {
                return;
            }

            Object.keys(visibleGroups).forEach(function (visibleCategory) {
                if (visibleGroups[visibleCategory].indexOf(entry.category) !== -1) {
                    categoryMap[visibleCategory] = true;
                }
            });
        });

        return order.filter(function (category) {
            return !!categoryMap[category];
        });
    };

    var getInsertPaletteEntriesForCategory = function (visibleCategory) {
        var sourceCategories = getInsertPaletteSourceCategoriesForVisibleCategory(visibleCategory);

        return getInsertPaletteSafeItems().filter(function (entry) {
            return sourceCategories.indexOf(entry.category) !== -1;
        });
    };

    var getInsertPaletteEntriesWithKeys = function () {
        var items = getInsertPaletteSafeItems();

        return items.map(function (entry, index) {
            var category = entry.category || '';
            var paletteKey = category + '::' + (entry.name || '') + '::' + index;

            return $.extend({}, entry, {
                palette_key: paletteKey,
                palette_detail: buildInsertPaletteSummary(entry)
            });
        });
    };

    var getInsertPaletteState = function () {
        var items = getInsertPaletteEntriesWithKeys();
        var categories = getInsertPaletteVisibleCategoryOrder().filter(function (category) {
            var sourceCategories = getInsertPaletteSourceCategoriesForVisibleCategory(category);

            return items.some(function (entry) {
                return sourceCategories.indexOf(entry.category) !== -1;
            });
        });
        var itemsByCategory = {};

        categories.forEach(function (category) {
            itemsByCategory[category] = items.filter(function (entry) {
                return getInsertPaletteSourceCategoriesForVisibleCategory(category).indexOf(entry.category) !== -1;
            });
        });

        return {
            categories: categories,
            items: items,
            itemsByCategory: itemsByCategory
        };
    };

    var findInsertPaletteItemByKey = function (paletteKey) {
        if (!paletteKey) {
            return null;
        }

        return getInsertPaletteEntriesWithKeys().find(function (entry) {
            return entry.palette_key === paletteKey;
        }) || null;
    };

    var buildInsertPaletteSummary = function (entry) {
        var parts = [];

        if (!entry) {
            return 'Sélectionnez un composant sûr.';
        }

        if (entry.summary) {
            parts.push(entry.summary);
        } else if (entry.category === 'Animation') {
            parts.push('Classe à appliquer à un objet compatible.');
        } else if (entry.category === 'Bases HTML') {
            parts.push('Modèle HTML de départ.');
        } else if (entry.category === 'Contenu pédagogique') {
            parts.push('Contenu narratif ou textuel.');
        } else if (entry.category === 'Construction du niveau') {
            parts.push('Composant de niveau avec collision.');
        } else if (entry.category === 'Gameplay') {
            parts.push('Composant compris par le moteur.');
        } else if (entry.category === 'Décor') {
            parts.push('Décor visuel du niveau.');
        }

        if (entry.required_classes && entry.required_classes.length) {
            parts.push('Classes requises: ' + entry.required_classes.join(' '));
        }

        if (entry.warnings && entry.warnings.length) {
            parts.push(entry.warnings[0]);
        }

        return parts.join(' ');
    };

    var setInsertPaletteDetail = function (entry) {
        if (!insertPaletteDetailEl || !insertPaletteDetailEl.length) {
            return;
        }

        if (!entry) {
            insertPaletteDetailEl.text('Sélectionnez un composant sûr.');
            return;
        }

        insertPaletteDetailEl.text(entry.label + ' - ' + buildInsertPaletteSummary(entry));
    };

    var syncInsertPaletteCategorySelect = function (categories) {
        var selectEl = insertPaletteCategorySelectEl;

        if (!selectEl || !selectEl.length) {
            return;
        }

        selectEl.empty();

        categories.forEach(function (category) {
            selectEl.append($('<option></option>').attr('value', category).text(category));
        });

        if (!categories.length) {
            selectEl.append($('<option></option>').attr('value', '').text('Aucun composant sûr'));
            selectEl.val('');
            return;
        }

        if (categories.indexOf(insertPaletteSelectedCategory) === -1) {
            insertPaletteSelectedCategory = categories[0];
        }

        selectEl.val(insertPaletteSelectedCategory);
    };

    var renderInsertPaletteGrid = function () {
        var gridEl = insertPaletteGridEl;
        var items;
        var selectedEntry = null;
        var selectedKey = insertPaletteSelectedKey;

        if (!gridEl || !gridEl.length) {
            return;
        }

        items = getInsertPaletteEntriesForCategory(insertPaletteSelectedCategory);
        gridEl.empty();

        if (!items.length) {
            gridEl.append($('<div class="insert-palette-detail"></div>').text('Aucun composant sûr dans cette catégorie.'));
            setInsertPaletteDetail(null);
            insertPaletteSelectedKey = '';
            return;
        }

        if (!selectedKey || !items.some(function (entry, index) {
            return (entry.name + '::' + (entry.category || '') + '::' + index) === selectedKey;
        })) {
            selectedKey = items[0].name + '::' + (items[0].category || '') + '::0';
        }

        items.forEach(function (entry, index) {
            var itemButton = $('<button type="button" class="btn insert-palette-item" role="listitem"></button>');
            var itemKey = entry.name + '::' + (entry.category || '') + '::' + index;

            itemButton
                .attr('data-insert-template', entry.insert_template)
                .attr('data-insert-name', entry.label || entry.name)
                .attr('data-insert-category', entry.category || '')
                .attr('data-insert-key', itemKey)
                .attr('title', buildInsertPaletteSummary(entry))
                .text(entry.label || entry.name);

            if (entry.category === 'Animation') {
                itemButton.addClass('insert-palette-item--class');
            }

            if (itemKey === selectedKey) {
                itemButton.addClass('is-selected');
            }

            itemButton.on('click', function () {
                var template = entry.insert_template || '';

                insertPaletteSelectedKey = itemKey;
                setInsertPaletteDetail(entry);
                gridEl.find('.insert-palette-item').removeClass('is-selected');
                itemButton.addClass('is-selected');

                if (!template) {
                    return;
                }

                insertBackpackText(template);
            });

            gridEl.append(itemButton);
        });

        insertPaletteSelectedKey = selectedKey;
        selectedEntry = items.find(function (entry, index) {
            return (entry.name + '::' + (entry.category || '') + '::' + index) === insertPaletteSelectedKey;
        }) || items[0];
        setInsertPaletteDetail(selectedEntry);
        gridEl.find('.insert-palette-item').removeClass('is-selected').filter(function () {
            return $(this).attr('data-insert-key') === insertPaletteSelectedKey;
        }).addClass('is-selected');
    };

    var renderInsertPalette = function () {
        var safeItems = getInsertPaletteSafeItems();

        insertPaletteCategories = getInsertPaletteCategories(safeItems);
        syncInsertPaletteCategorySelect(insertPaletteCategories);
        renderInsertPaletteGrid();
    };

    var loadInsertPaletteCatalog = function () {
        if (insertPaletteLoadPromise) {
            return insertPaletteLoadPromise;
        }

        insertPaletteLoadPromise = $.getJSON('edit_insertable_objects_catalog.json')
            .done(function (catalog) {
                insertPaletteCatalog = Array.isArray(catalog) ? catalog.map(normalizeInsertPaletteEntry).filter(Boolean) : [];
                renderInsertPalette();
            })
            .fail(function () {
                insertPaletteCatalog = [];
                insertPaletteCategories = [];
                syncInsertPaletteCategorySelect([]);
                if (insertPaletteGridEl && insertPaletteGridEl.length) {
                    insertPaletteGridEl.empty().append($('<div class="insert-palette-detail"></div>').text('Catalogue indisponible.'));
                }
            });

        return insertPaletteLoadPromise;
    };

    var setBackpackFieldState = function (selector, isVisible, isEnabled) {
        var fieldEl = $(selector);

        fieldEl.toggleClass('is-visible', !!isVisible);
        fieldEl.toggleClass('is-disabled', !isVisible || !isEnabled);
        fieldEl.prop('disabled', !isVisible || !isEnabled);
        if (!isVisible || !isEnabled) {
            fieldEl.attr('disabled', 'disabled');
        } else {
            fieldEl.removeAttr('disabled');
        }
        fieldEl.attr('aria-disabled', (!isVisible || !isEnabled) ? 'true' : 'false');
    };

    var updateBackpackActions = function () {
        if (!componentBackpackActionsEl) {
            return;
        }

        if (!componentBackpack) {
            componentBackpackActionsEl.removeClass('is-visible').attr('aria-hidden', 'true');
            setBackpackFieldState('#backpack-copy-id', false, false);
            setBackpackFieldState('#backpack-copy-class', false, false);
            setBackpackFieldState('#backpack-copy-tag', false, false);
            setBackpackFieldState('#backpack-copy-css', false, false);
            setBackpackFieldState('#backpack-copy-x', false, false);
            setBackpackFieldState('#backpack-copy-y', false, false);
            setBackpackFieldState('#backpack-copy-xy', false, false);
            return;
        }

        componentBackpackActionsEl.addClass('is-visible').attr('aria-hidden', 'false');
        setBackpackFieldState('#backpack-copy-id', true, componentBackpack.hasProperties && !!componentBackpack.targetId);
        setBackpackFieldState('#backpack-copy-class', true, componentBackpack.hasProperties && !!componentBackpack.targetClass);
        setBackpackFieldState('#backpack-copy-tag', true, componentBackpack.hasProperties && !!componentBackpack.targetTag);
        setBackpackFieldState('#backpack-copy-css', true, componentBackpack.hasProperties && !!componentBackpack.targetCssSelector);
        setBackpackFieldState('#backpack-copy-x', true, componentBackpack.hasCoordinates && !!componentBackpack.xText);
        setBackpackFieldState('#backpack-copy-y', true, componentBackpack.hasCoordinates && !!componentBackpack.yText);
        setBackpackFieldState('#backpack-copy-xy', true, componentBackpack.hasCoordinates && !!componentBackpack.xyText);
    };

    var updateBackpackStatus = function () {
        if (componentBackpackStatusTimer) {
            clearTimeout(componentBackpackStatusTimer);
            componentBackpackStatusTimer = null;
        }

        if (!componentBackpackStatusEl) {
            return;
        }

        componentBackpackStatusEl.removeClass('backpack-status--notice');

        if (!componentBackpack) {
            componentBackpackStatusEl.text('Sac : vide');
            updateBackpackActions();
            return;
        }

        componentBackpackStatusEl.text('Sac : ' + (componentBackpack.displayLabel || componentBackpack.targetCssSelector || componentBackpack.targetId || componentBackpack.targetClass || componentBackpack.targetTag));
        updateBackpackActions();
    };

    var flashBackpackEmptyFeedback = function () {
        if (!componentBackpackStatusEl) {
            return;
        }

        if (componentBackpackStatusTimer) {
            clearTimeout(componentBackpackStatusTimer);
        }

        componentBackpackStatusEl.addClass('backpack-status--notice');
        componentBackpackStatusEl.text('Clique d’abord un élément à capturer.');

        componentBackpackStatusTimer = setTimeout(function () {
            componentBackpackStatusTimer = null;
            updateBackpackStatus();
        }, 1600);
    };

    var setBackpack = function (snapshot) {
        componentBackpack = snapshot ? {
            hasCoordinates: !!snapshot.hasCoordinates,
            hasProperties: !!snapshot.hasProperties,
            targetId: snapshot.targetId || '',
            targetClass: snapshot.targetClass || '',
            targetTag: snapshot.targetTag || '',
            targetCssSelector: snapshot.targetCssSelector || '',
            targetNode: snapshot.targetNode || null,
            displayLabel: snapshot.displayLabel || '',
            x: typeof snapshot.x === 'number' ? snapshot.x : 0,
            y: typeof snapshot.y === 'number' ? snapshot.y : 0,
            xText: snapshot.xText || '',
            yText: snapshot.yText || '',
            xyText: snapshot.xyText || '',
            idText: snapshot.targetId || '',
            classText: snapshot.targetClass || '',
            tagText: buildTagTemplateForTarget(snapshot.targetNode || null, snapshot.targetTag || ''),
            cssText: snapshot.targetCssSelector || '',
            rawText: snapshot.rawText || buildBackpackText(snapshot)
        } : null;

        updateBackpackStatus();
    };

    var isInterfaceTarget = function (target) {
        return $(target).closest(
            '.command-window, .tooltip, .debug-axes-overlay, #debug-axes-overlay, .debug-axes-axis, .debug-axes-axis-line, .debug-axes-coordinate-label, .debug-axes-coordinate-x, .debug-axes-coordinate-y, #story, #endstory, #speech-bubble, #restart-button, #htmlcommand, #update, #backpack-actions, #backpack-copy-id, #backpack-copy-class, #backpack-copy-tag, #backpack-copy-css, #backpack-copy-x, #backpack-copy-y, #backpack-copy-xy, #debug-level-panel, #debug-level-select, #debug-level-load'
        ).length > 0;
    };

    var isCaptureTarget = function (target) {
        if ($(target).is('body, html, #sandbox, .game-window, .game-border, .levels')) {
            return false;
        }

        return $(target).closest('.obstacle, .platform, .platform-no-bottom, .levelplatform, .wall, .wallleft, .wallright, .water, .lava, .deathfield, .goal, .friend, p, div, span, img, button, h1, ul, li, section, article, a').length > 0;
    };

    var renderTooltipContent = function (tooltipHtml, pageX, pageY) {
        var tooltip = $('.tooltip').appendTo(document.body),
            tooltipMargin = 10,
            tooltipWidth,
            tooltipHeight,
            left,
            top,
            viewportWidth,
            viewportHeight;

        if (!debugPropertyInspectorEnabled) {
            tooltip.hide();
            return;
        }

        if (!tooltipHtml) {
            tooltip.hide();
            return;
        }

        tooltip.html(tooltipHtml);

        tooltipWidth = tooltip.outerWidth();
        tooltipHeight = tooltip.outerHeight();
        left = pageX + tooltipMargin;
        top = pageY + tooltipMargin;
        viewportWidth = $(window).width();
        viewportHeight = $(window).height();

        if (left + tooltipWidth > viewportWidth) {
            left = pageX - tooltipWidth - tooltipMargin;
        }
        if (left < 0) {
            left = 0;
        }

        if (top + tooltipHeight > viewportHeight) {
            top = pageY - tooltipHeight - tooltipMargin;
        }
        if (top < 0) {
            top = 0;
        }

        tooltip.css('left', left).css('top', top).css('display', 'block');

        if (debugAxesEnabled) {
            updateDebugAxesOverlay();
            moveDebugAxesCoordinateAwayFromTooltip(tooltip);
        }
    };

    var renderComponentTooltip = function (target, pageX, pageY) {
        var snapshot;

        if (!target) {
            renderTooltipContent('', pageX, pageY);
            return;
        }

        snapshot = getTargetSnapshot(target);
        renderTooltipContent(buildTooltipHtml(snapshot), pageX, pageY);
    };

    var renderBackpackTooltip = function (pageX, pageY) {
        renderTooltipContent(buildBackpackTooltipHtml(), pageX, pageY);
    };

    var renderBackpackPropertyTooltip = function (propertyName, pageX, pageY) {
        var label = getBackpackPropertyLabel(propertyName),
            value = getBackpackPropertyValue(propertyName);

        if (!label || !value) {
            $('.tooltip').hide();
            return;
        }

        renderTooltipContent(buildSinglePropertyTooltipHtml(label, value), pageX, pageY);
    };

    var renderTooltipForHover = function (target, pageX, pageY) {
        var tooltipMode = getTooltipMode(target);

        if (!tooltipMode) {
            $('.tooltip').hide();
            return;
        }

        if (tooltipMode.type === 'backpack-property') {
            renderBackpackPropertyTooltip(tooltipMode.property, pageX, pageY);
            return;
        }

        if (tooltipMode.type === 'backpack') {
            renderBackpackTooltip(pageX, pageY);
            return;
        }

        renderComponentTooltip(tooltipMode.target, pageX, pageY);
    };

    var refreshPropertyTooltip = function () {
        if (!debugPropertyInspectorEnabled) {
            $('.tooltip').hide();
            return;
        }

        if (lastHoverPageX >= 0 && lastHoverPageY >= 0 && document.elementFromPoint) {
            renderTooltipForHover(
                document.elementFromPoint(
                    Math.max(0, lastHoverPageX),
                    Math.max(0, lastHoverPageY)
                ),
                lastHoverPageX,
                lastHoverPageY
            );
            return;
        }

        $('.tooltip').hide();
    };

    var buildBackpackSnapshot = function (target, event) {
        var hasCoordinates = debugAxesEnabled,
            hasProperties = debugPropertyInspectorEnabled && isCaptureTarget(target),
            propertySnapshot = hasProperties ? getTargetSnapshot(target) : null,
            coordinateSnapshot = hasCoordinates ? getCoordinateSnapshot(event) : null,
            snapshot = null,
            propsLabel = '';

        if (!hasCoordinates && !hasProperties) {
            return null;
        }

        snapshot = {
            hasCoordinates: hasCoordinates,
            hasProperties: hasProperties
        };

        if (propertySnapshot) {
            snapshot.targetNode = propertySnapshot.targetNode || null;
            snapshot.targetId = propertySnapshot.targetId;
            snapshot.targetClass = propertySnapshot.targetClass;
            snapshot.targetTag = propertySnapshot.targetTag;
            snapshot.targetCssSelector = propertySnapshot.targetCssSelector;
            snapshot.x = propertySnapshot.x;
            snapshot.y = propertySnapshot.y;
            snapshot.idText = propertySnapshot.targetId;
            snapshot.classText = propertySnapshot.targetClass;
            snapshot.tagText = buildTagTemplateForTarget(propertySnapshot.targetNode || null, propertySnapshot.targetTag || '');
            snapshot.cssText = propertySnapshot.targetCssSelector;
            propsLabel = snapshot.targetCssSelector || snapshot.targetId || (snapshot.targetClass ? snapshot.targetClass.split(/\s+/)[0] : '') || snapshot.tagText;
        }

        if (coordinateSnapshot) {
            snapshot.x = coordinateSnapshot.x;
            snapshot.y = coordinateSnapshot.y;
            snapshot.xText = coordinateSnapshot.xText;
            snapshot.yText = coordinateSnapshot.yText;
            snapshot.xyText = coordinateSnapshot.xyText;
            if (!snapshot.rawText) {
                snapshot.rawText = [
                    '<!-- Composant capturé -->',
                    '<!-- X: ' + coordinateSnapshot.x + 'px -->',
                    '<!-- Y: ' + coordinateSnapshot.y + 'px -->'
                ].join('\n');
            }
        }

        if (hasCoordinates && hasProperties) {
            snapshot.displayLabel = (propsLabel || 'Composant') + ' + X,Y';
        } else if (hasCoordinates) {
            snapshot.displayLabel = 'X,Y';
        } else {
            snapshot.displayLabel = propsLabel;
        }

        snapshot.rawText = buildBackpackText(snapshot);

        return snapshot;
    };

    var insertBackpackText = function (text) {
        var trimmedText = typeof text === 'string' ? $.trim(text) : '';
        var isTeacherHtmlInsert = window.__SMW_TEACHER_MODE__ && typeof window.__SMW_teacherInsertTemplate === 'function' && /^<\s*[a-z]/i.test(trimmedText);

        if (isTeacherHtmlInsert) {
            return window.__SMW_teacherInsertTemplate(trimmedText);
        }

        if (!htmlcommandEl || !text) {
            return false;
        }

        var start = typeof htmlcommandSelectionStart === 'number' ? htmlcommandSelectionStart : (typeof htmlcommandEl.selectionStart === 'number' ? htmlcommandEl.selectionStart : htmlcommandEl.value.length);
        var end = typeof htmlcommandSelectionEnd === 'number' ? htmlcommandSelectionEnd : (typeof htmlcommandEl.selectionEnd === 'number' ? htmlcommandEl.selectionEnd : htmlcommandEl.value.length);
        var before = htmlcommandEl.value.slice(0, start);
        var after = htmlcommandEl.value.slice(end);
        var separatorBefore = before && !/\n$/.test(before) ? '\n' : '';
        var separatorAfter = after && !/^\n/.test(after) ? '\n' : '';
        var nextValue = before + separatorBefore + text + separatorAfter + after;
        var cursorPosition = (before + separatorBefore + text).length;

        htmlcommandEl.value = nextValue;
        htmlcommandEl.focus();
        if (typeof htmlcommandEl.setSelectionRange === 'function') {
            htmlcommandEl.setSelectionRange(cursorPosition, cursorPosition);
        }
        htmlcommandSelectionStart = cursorPosition;
        htmlcommandSelectionEnd = cursorPosition;
        if (typeof Event === 'function') {
            htmlcommandEl.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
            var inputEvent = document.createEvent('Event');
            inputEvent.initEvent('input', true, true);
            htmlcommandEl.dispatchEvent(inputEvent);
        }
        return true;
    };

    if ( localStorage.getItem('music') == 0 ) {
            $('#music').prop('volume', 0);
            $('#music').attr('volume', 0);
            $('#music-button').css('opacity', 0.5);
    }

    componentBackpackStatusEl = $('#component-backpack-status');
    componentBackpackActionsEl = $('#backpack-actions');
    insertPaletteCategorySelectEl = $('#insert-category-select');
    insertPaletteGridEl = $('#insert-palette-grid');
    insertPaletteDetailEl = $('#insert-palette-detail');
    editPanelEl = $('.edit-window');
    bagWindowEl = $('.bag-window');
    $('.command-hint').first().text('Edit');
    updateBackpackStatus();

    $("#backpack-copy-id").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.idText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.idText);
    });

    $("#backpack-copy-class").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.classText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.classText);
    });

    $("#backpack-copy-tag").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.tagText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.tagText);
    });

    $("#backpack-copy-css").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.cssText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.cssText);
    });

    $("#backpack-copy-x").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.xText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.xText);
    });

    $("#backpack-copy-y").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.yText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.yText);
    });

    $("#backpack-copy-xy").click(function () {
        if (this.disabled || !componentBackpack || !componentBackpack.xyText) {
            flashBackpackEmptyFeedback();
            return;
        }

        insertBackpackText(componentBackpack.xyText);
    });

    if (insertPaletteCategorySelectEl && insertPaletteCategorySelectEl.length) {
        insertPaletteCategorySelectEl.on('change', function () {
            insertPaletteSelectedCategory = $(this).val() || '';
            insertPaletteSelectedKey = '';
            renderInsertPaletteGrid();
        });
    }

    loadInsertPaletteCatalog();

    debugLevelPanelEl = $('#debug-level-panel');
    debugLevelSelectEl = $('#debug-level-select');
    var debugLevelMessageEl = $('#debug-level-message');
    debugAxesOverlayEl = $('#debug-axes-overlay');
    debugAxesAxisXEl = $('.debug-axes-axis-x');
    debugAxesAxisYEl = $('.debug-axes-axis-y');
    debugAxesCoordinateEl = $('.debug-axes-coordinate-label');

    var isTeacherModeActive = function () {
        return window.__SMW_TEACHER_MODE__ === true || localStorage.getItem('teacherMode') === '1';
    };

    var setDebugLevelMessage = function (message) {
        if (!debugLevelMessageEl || !debugLevelMessageEl.length) {
            return;
        }

        debugLevelMessageEl.text(message || '');
    };

    var getDebugLevelEntries = function () {
        var entries = [];
        var i;

        for (i = 0; i <= 9; i += 1) {
            entries.push({
                value: i,
                label: String(i)
            });
        }

        if (isTeacherModeActive()) {
            entries.push({
                value: 20,
                label: '20 - Niveau secret 20 — Copie du niveau 0'
            });
        }

        return entries;
    };

    var renderDebugLevelOptions = function () {
        var currentValue = debugLevelSelectEl && debugLevelSelectEl.length ? debugLevelSelectEl.val() : '0';

        if (!debugLevelSelectEl || !debugLevelSelectEl.length) {
            return;
        }

        debugLevelSelectEl.empty();
        getDebugLevelEntries().forEach(function (entry) {
            debugLevelSelectEl.append($('<option></option>').attr('value', String(entry.value)).text(entry.label));
        });

        debugLevelSelectEl.val(currentValue);
    };

    var syncDebugLevelSelect = function () {
        if (!debugLevelSelectEl.length) {
            return;
        }

        renderDebugLevelOptions();
        var currentLevel = stats.level;

        if (currentLevel === null || currentLevel === undefined) {
            currentLevel = localStorage.getItem('level') || 0;
        }

        debugLevelSelectEl.val(String(parseInt(currentLevel, 10)));
    };

    var toggleDebugPanel = function () {
        if (!debugLevelPanelEl.length) {
            return;
        }

        debugLevelPanelEl.toggleClass('is-visible');

        if (debugLevelPanelEl.hasClass('is-visible')) {
            syncDebugLevelSelect();
            setDebugLevelMessage('');
            if (typeof window.__SMW_teacherRefreshModePanel === 'function') {
                window.__SMW_teacherRefreshModePanel();
            }
            debugLevelSelectEl.focus();
        }
    };

    var loadDebugLevel = function () {
        var selectedLevel = parseInt(debugLevelSelectEl.val(), 10);

        if (isNaN(selectedLevel) || typeof window.debugLoadLevel !== 'function') {
            return;
        }

        if (window.debugLoadLevel(selectedLevel) === false) {
            setDebugLevelMessage('Le niveau 20 est réservé au mode professeur.');
        } else {
            setDebugLevelMessage('');
        }
    };

    var updateDebugAxesOverlay = function () {
        var viewportWidth,
            viewportHeight,
            x,
            yAxis,
            yLabel,
            labelLeft,
            labelTop,
            labelWidth,
            labelHeight,
            maxLeft,
            maxTop;

        if (!debugAxesEnabled || !debugAxesOverlayEl || !debugAxesOverlayEl.length) {
            return;
        }

        viewportWidth = $(window).width();
        viewportHeight = $(window).height();
        x = Math.max(0, Math.round(currentMousePos.x));
        yAxis = Math.max(0, Math.round(currentMousePos.y));
        yLabel = Math.max(0, Math.round(windowHeight - currentMousePos.y));

        debugAxesAxisXEl.css('top', yAxis + 'px');
        debugAxesAxisYEl.css('left', x + 'px');

        if (debugAxesCoordinateEl && debugAxesCoordinateEl.length) {
            debugAxesCoordinateEl.html(
                '<span class="debug-axes-coordinate-x">X: ' + x + '</span>, ' +
                '<span class="debug-axes-coordinate-y">Y: ' + yLabel + '</span>'
            );

            viewportWidth = $(window).width();
            viewportHeight = $(window).height();
            labelWidth = debugAxesCoordinateEl.outerWidth();
            labelHeight = debugAxesCoordinateEl.outerHeight();
            maxLeft = Math.max(4, viewportWidth - labelWidth - 4);
            maxTop = Math.max(4, viewportHeight - labelHeight - 4);
            labelLeft = x + 12;
            labelTop = yAxis + 12;

            if (labelLeft > maxLeft) {
                labelLeft = Math.max(4, x - labelWidth - 12);
            }

            if (labelTop > maxTop) {
                labelTop = Math.max(4, yAxis - labelHeight - 12);
            }

            debugAxesCoordinateEl.css({
                left: labelLeft + 'px',
                top: labelTop + 'px'
            });
        }
    };

    var overlapsRect = function (rectA, rectB) {
        return !(
            rectA.right <= rectB.left ||
            rectA.left >= rectB.right ||
            rectA.bottom <= rectB.top ||
            rectA.top >= rectB.bottom
        );
    };

    var moveDebugAxesCoordinateAwayFromTooltip = function (tooltipEl) {
        var coordinateRect,
            tooltipRect,
            viewportWidth,
            viewportHeight,
            labelWidth,
            labelHeight,
            x,
            y,
            margin = 12,
            candidates,
            i,
            candidate,
            candidateLeft,
            candidateTop,
            candidateRect,
            labelEl = debugAxesCoordinateEl && debugAxesCoordinateEl.length ? debugAxesCoordinateEl : null;

        if (!labelEl || !tooltipEl || !tooltipEl.length || !debugAxesEnabled) {
            return;
        }

        tooltipRect = tooltipEl[0].getBoundingClientRect();
        coordinateRect = labelEl[0].getBoundingClientRect();

        if (!tooltipRect.width && !tooltipRect.height) {
            return;
        }

        if (!overlapsRect(tooltipRect, coordinateRect)) {
            return;
        }

        viewportWidth = $(window).width();
        viewportHeight = $(window).height();
        labelWidth = coordinateRect.width;
        labelHeight = coordinateRect.height;
        x = Math.max(0, Math.round(currentMousePos.x));
        y = Math.max(0, Math.round(currentMousePos.y));

        candidates = [
            { left: x + margin, top: y + margin },                             // droite-bas
            { left: x + margin, top: y - labelHeight - margin },               // droite-haut
            { left: x - labelWidth - margin, top: y + margin },                // gauche-bas
            { left: x - labelWidth - margin, top: y - labelHeight - margin },  // gauche-haut
            { left: x + margin, top: y - labelHeight - margin * 2 },           // au-dessus
            { left: x + margin, top: y + margin * 2 }                          // en dessous
        ];

        for (i = 0; i < candidates.length; i += 1) {
            candidate = candidates[i];
            candidateLeft = Math.min(Math.max(4, candidate.left), Math.max(4, viewportWidth - labelWidth - 4));
            candidateTop = Math.min(Math.max(4, candidate.top), Math.max(4, viewportHeight - labelHeight - 4));
            candidateRect = {
                left: candidateLeft,
                top: candidateTop,
                right: candidateLeft + labelWidth,
                bottom: candidateTop + labelHeight
            };

            if (!overlapsRect(tooltipRect, candidateRect)) {
                labelEl.css({
                    left: candidateLeft + 'px',
                    top: candidateTop + 'px'
                });
                return;
            }
        }

        // If no candidate is perfect, keep a nearby readable position rather than forcing the label to a corner.
        labelEl.css({
            left: Math.min(Math.max(4, x + margin), Math.max(4, viewportWidth - labelWidth - 4)) + 'px',
            top: Math.min(Math.max(4, y + margin), Math.max(4, viewportHeight - labelHeight - 4)) + 'px'
        });
    };

    var setDebugAxesVisible = function (enabled) {
        debugAxesEnabled = enabled;

        if (!debugAxesOverlayEl || !debugAxesOverlayEl.length) {
            return;
        }

        debugAxesOverlayEl.toggleClass('is-visible', enabled);

        if (enabled) {
            updateDebugAxesOverlay();
        }
    };

    var toggleDebugAxes = function () {
        setDebugAxesVisible(!debugAxesEnabled);
    };

    var setPropertyInspectorVisible = function (enabled) {
        debugPropertyInspectorEnabled = enabled;

        if (!debugPropertyInspectorEnabled) {
            $('.tooltip').hide();
            return;
        }

        refreshPropertyTooltip();
    };

    var togglePropertyInspector = function () {
        setPropertyInspectorVisible(!debugPropertyInspectorEnabled);
    };

    var setEditWindowVisible = function (enabled) {
        editWindowVisible = enabled;

        if (editWindowEl && editWindowEl.length) {
            if (!editWindowVisible && htmlcommandEl) {
                try {
                    htmlcommandEl.blur();
                } catch (error) {
                    console.warn(error);
                }
            }

            editWindowEl.toggleClass('is-edit-hidden', !editWindowVisible);
        }

        $('body').toggleClass('edit-hidden', !editWindowVisible);
    };

    var toggleEditWindowVisible = function () {
        setEditWindowVisible(!editWindowVisible);
    };

    window.__SMW_setEditWindowVisible = setEditWindowVisible;
    window.__SMW_toggleEditWindowVisible = toggleEditWindowVisible;
    window.__SMW_isEditWindowVisible = function () {
        return editWindowVisible;
    };
    window.__SMW_setDebugLevelMessage = setDebugLevelMessage;

    htmlcommandEl = document.getElementById('htmlcommand');

    var updateHtmlCommandSelection = function () {
        if (!htmlcommandEl) {
            return;
        }

        if (typeof htmlcommandEl.selectionStart === 'number' && typeof htmlcommandEl.selectionEnd === 'number') {
            htmlcommandSelectionStart = htmlcommandEl.selectionStart;
            htmlcommandSelectionEnd = htmlcommandEl.selectionEnd;
        }
    };

    var scheduleLivePreview = function () {
        if (livePreviewTimer) {
            clearTimeout(livePreviewTimer);
        }

        livePreviewTimer = setTimeout(function () {
            var text = htmlcommandEl.value;

            if (window.__SMW_TEACHER_MODE__ && typeof window.__SMW_teacherLoadSourceText === 'function') {
                window.__SMW_teacherLoadSourceText(text);
                return;
            }

            if (text === lastValidCommand) {
                return;
            }

            if (isLikelyIncompleteCommand(text)) {
                return;
            }

            applySandboxCommand(text, { playPickup: false, silent: true });
        }, livePreviewDelay);
    };

    htmlcommandEl.addEventListener('input', scheduleLivePreview);
    htmlcommandEl.addEventListener('keyup', scheduleLivePreview);
    htmlcommandEl.addEventListener('paste', scheduleLivePreview);
    htmlcommandEl.addEventListener('change', scheduleLivePreview);
    htmlcommandEl.addEventListener('click', updateHtmlCommandSelection);
    htmlcommandEl.addEventListener('keyup', updateHtmlCommandSelection);
    htmlcommandEl.addEventListener('input', updateHtmlCommandSelection);
    htmlcommandEl.addEventListener('select', updateHtmlCommandSelection);
    htmlcommandEl.addEventListener('focus', updateHtmlCommandSelection);
    htmlcommandEl.addEventListener('mouseup', updateHtmlCommandSelection);
    updateHtmlCommandSelection();

    editWindowEl = $('.command-window');
    editPanelEl = $('.edit-window');
    bagWindowEl = $('.bag-window');
    setEditWindowVisible(true);

    $("#debug-level-load").click(function () {
        loadDebugLevel();
    });

    $(document).on('keydown', function (event) {
        if (event.key === 'F12' || event.keyCode === 123) {
            if (!window.__SMW_TEACHER_MODE__) {
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            if (typeof event.stopImmediatePropagation === 'function') {
                event.stopImmediatePropagation();
            }

            toggleEditWindowVisible();
            return;
        }

        if (event.key === 'F9' || event.keyCode === 120) {
            event.preventDefault();
            toggleDebugPanel();
        } else if (event.key === 'F10' || event.keyCode === 121) {
            event.preventDefault();
            toggleDebugAxes();
        } else if (event.key === 'F11' || event.keyCode === 122) {
            event.preventDefault();
            togglePropertyInspector();
        }
    });

	$('#restart-button').click(function(){
		window.persistLevelProgress(0);
		location.reload();		
	});

    /* Code for toggle Music */
    $('#music-button').click(function () {
        var volume = $('#music').attr('volume');
        if (volume === "1") {
            $('#music').prop('volume', 0);
            $('#music').attr('volume', 0);
            $('#music-button').css('opacity', 0.5);
	    localStorage.setItem('music', 0);
        }
        if (volume === "0") {
            $('#music').prop('volume', 1);
            $('#music').attr('volume', 1);
            $('#music-button').css('opacity', 1);
	    localStorage.setItem('music', 1);
        }
    });

  /* Code for mouse position tooltip */
  $(document).mousemove(function(event) {
    var clientX = typeof event.clientX === 'number' ? event.clientX : event.pageX;
    var clientY = typeof event.clientY === 'number' ? event.clientY : event.pageY;

    currentMousePos.x = clientX;
    currentMousePos.y = clientY;
    windowHeight = $(window).height();
    lastHoverPageX = clientX;
    lastHoverPageY = clientY;

    if (debugAxesEnabled) {
        updateDebugAxesOverlay();
    }

    if (debugPropertyInspectorEnabled) {
        renderTooltipForHover(event.target, clientX, clientY);
    } else {
        $('.tooltip').hide();
    }
  });

  $(window).on('resize', function () {
    windowHeight = $(window).height();

    if (debugAxesEnabled) {
        updateDebugAxesOverlay();
    }
  });

  $(document).on('click', function (event) {
    if (isInterfaceTarget(event.target)) {
        return;
    }

    var captureSnapshot = buildBackpackSnapshot(event.target, event);

    if (!captureSnapshot) {
        return;
    }

    setBackpack(captureSnapshot);
  });
});
