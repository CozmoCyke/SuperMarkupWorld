(function () {
    'use strict';

    var teacherModeEnabled = false,
        teacherTestingMode = false,
        currentDraft = null,
        currentDraftHtml = '',
        currentDraftLevelNumber = null,
        selectedObjectId = '',
        historyStack = [],
        historyIndex = -1,
        draftDirty = false,
        sourceSyncInProgress = false,
        objectCounter = 0,
        $window = null,
        $body = null,
        ui = {};

    var STORAGE_KEY = 'smw.teacherDraft';
    var MODE_KEY = 'teacherMode';
    var DEFAULT_WIDTH = 900;
    var DEFAULT_HEIGHT = 600;
    var ALLOWED_TAGS = {
        div: true,
        span: true,
        p: true,
        a: true,
        img: true,
        button: true,
        h1: true,
        ul: true,
        li: true,
        section: true,
        article: true
    };

    var toInt = function (value, fallback) {
        var parsed = parseInt(value, 10);

        return isNaN(parsed) ? fallback : parsed;
    };

    var clone = function (value) {
        return JSON.parse(JSON.stringify(value));
    };

    var escapeHtml = function (value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[character];
        });
    };

    var escapeAttr = function (value) {
        return escapeHtml(value).replace(/`/g, '&#96;');
    };

    var normalizeId = function (value, fallback) {
        var text = String(value == null ? '' : value).replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

        return text || fallback;
    };

    var isTeacherModeRequested = function () {
        var search = window.location.search || '';
        var getParam = function (name) {
            var match = new RegExp('[?&]' + name + '=([^&#]*)').exec(search);

            if (!match) {
                return '';
            }

            try {
                return decodeURIComponent(match[1].replace(/\+/g, ' '));
            } catch (error) {
                return match[1];
            }
        };

        return getParam('teacher') === '1' ||
            getParam('teacherMode') === '1' ||
            getParam('builder') === '1' ||
            localStorage.getItem(MODE_KEY) === '1';
    };

    var setTeacherTestingMode = function (enabled) {
        teacherTestingMode = !!enabled;

        if (!$body || !$body.length) {
            return;
        }

        $body.toggleClass('teacher-testing', teacherTestingMode);
        $body.toggleClass('teacher-editing', teacherModeEnabled && !teacherTestingMode);
    };

    var refreshModePanel = function () {
        if (ui.validationStatus && ui.validationStatus.length) {
            ui.validationStatus.text(teacherModeEnabled ? 'Mode professeur actif' : 'Mode joueur');
        }
        if (ui.debugModeStatus && ui.debugModeStatus.length) {
            ui.debugModeStatus.text('Mode actuel : ' + (teacherModeEnabled ? 'Professeur' : 'Joueur'));
        }
        if (ui.teacherToggle && ui.teacherToggle.length) {
            ui.teacherToggle.text(teacherModeEnabled ? 'Quitter le mode professeur' : 'Activer le mode professeur');
        }

        if (teacherModeEnabled && ui.levelIndicator && ui.levelIndicator.length && currentDraft) {
            ui.levelIndicator.text('Mode professeur - ' + (currentDraft.metadata.title || currentDraft.metadata.id || 'Brouillon'));
        }

        if ($('.command-hint').first().length) {
            $('.command-hint').first().text(teacherModeEnabled ? 'Professeur' : 'Edit');
        }
    };

    var setDraftDirty = function (enabled) {
        draftDirty = !!enabled;

        if ($body && $body.length) {
            $body.toggleClass('teacher-dirty', draftDirty);
        }

        refreshModePanel();
    };

    var setTeacherModeEnabled = function (enabled) {
        teacherModeEnabled = !!enabled;
        if (teacherModeEnabled) {
            localStorage.setItem(MODE_KEY, '1');
        } else {
            localStorage.removeItem(MODE_KEY);
        }

        if (!$body || !$body.length) {
            return;
        }

        $body.toggleClass('teacher-editing', teacherModeEnabled && !teacherTestingMode);
        $body.toggleClass('teacher-testing', teacherTestingMode);
        refreshModePanel();
    };

    var parseStyleString = function (styleText) {
        var style = {};

        if (!styleText) {
            return style;
        }

        styleText.split(';').forEach(function (chunk) {
            var separatorIndex = chunk.indexOf(':');
            var key;
            var value;

            if (separatorIndex === -1) {
                return;
            }

            key = $.trim(chunk.slice(0, separatorIndex));
            value = $.trim(chunk.slice(separatorIndex + 1));

            if (!key) {
                return;
            }

            style[key] = value;
        });

        return style;
    };

    var styleObjectToString = function (styleObject) {
        var keys = [];
        var parts = [];

        if (!styleObject) {
            return '';
        }

        Object.keys(styleObject).forEach(function (key) {
            if (styleObject[key] === null || styleObject[key] === undefined || styleObject[key] === '') {
                return;
            }

            keys.push(key);
        });

        keys.sort();
        keys.forEach(function (key) {
            parts.push(key + ':' + String(styleObject[key]));
        });

        return parts.join(';');
    };

    var sanitizeFragmentHtml = function (html) {
        var container = document.createElement('div');
        var walker;
        var node;
        var i;

        container.innerHTML = html || '';

        walker = document.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, null, false);
        node = walker.currentNode;

        while (node) {
            if (/^(script|style|iframe|object|embed|link|meta)$/i.test(node.tagName)) {
                node.parentNode.removeChild(node);
                node = walker.nextNode();
                continue;
            }

            for (i = node.attributes.length - 1; i >= 0; i -= 1) {
                if (/^on/i.test(node.attributes[i].name)) {
                    node.removeAttribute(node.attributes[i].name);
                }
            }

            if (node.tagName && node.tagName.toLowerCase() === 'a') {
                node.removeAttribute('target');
                node.removeAttribute('rel');
            }

            node = walker.nextNode();
        }

        return container.innerHTML;
    };

    var getSafeStyleObject = function (styleObject) {
        var safe = {};
        var allowed = {
            left: true,
            right: true,
            top: true,
            bottom: true,
            width: true,
            height: true,
            position: true,
            'z-index': true,
            background: true,
            'background-image': true,
            color: true,
            border: true,
            'border-radius': true,
            opacity: true,
            display: true,
            visibility: true,
            overflow: true,
            transform: true
        };

        Object.keys(styleObject || {}).forEach(function (key) {
            if (allowed[key]) {
                safe[key] = styleObject[key];
            }
        });

        return safe;
    };

    var getAllowedAttributes = function (attrs) {
        var safe = {};
        var allowed = {
            id: true,
            href: true,
            src: true,
            alt: true,
            title: true,
            type: true,
            role: true,
            'aria-label': true,
            'aria-hidden': true,
            'data-role': true,
            'data-target': true,
            'data-state': true,
            'data-speaker': true,
            target: true,
            rel: true
        };

        Object.keys(attrs || {}).forEach(function (key) {
            if (allowed[key] || key.indexOf('data-') === 0 || key.indexOf('aria-') === 0) {
                safe[key] = attrs[key];
            }
        });

        return safe;
    };

    var getObjectType = function (element) {
        var className = ' ' + (element.className || '') + ' ';
        var tagName = (element.tagName || '').toLowerCase();

        if (className.indexOf(' goal ') !== -1) {
            return 'goal';
        }
        if (className.indexOf(' friend ') !== -1) {
            return 'friend';
        }
        if (className.indexOf(' deathfield ') !== -1 || className.indexOf(' water ') !== -1 || className.indexOf(' lava ') !== -1) {
            return 'hazard';
        }
        if (className.indexOf(' hint ') !== -1) {
            return 'hint';
        }
        if (className.indexOf(' levelplatform ') !== -1) {
            return 'levelplatform';
        }
        if (className.indexOf(' platform-no-bottom ') !== -1) {
            return 'platform-no-bottom';
        }
        if (className.indexOf(' platform ') !== -1) {
            return 'platform';
        }
        if (className.indexOf(' wall ') !== -1) {
            return 'wall';
        }
        if (className.indexOf(' npc ') !== -1) {
            return 'npc';
        }
        if (tagName === 'img') {
            return 'image';
        }
        if (tagName === 'a') {
            return 'link';
        }

        return tagName || 'object';
    };

    var getElementAttributes = function (element) {
        var attrs = {};
        var i;
        var attr;

        for (i = 0; i < element.attributes.length; i += 1) {
            attr = element.attributes[i];

            if (!attr || !attr.name) {
                continue;
            }

            if (attr.name === 'class' || attr.name === 'style' || attr.name === 'id') {
                continue;
            }

            if (/^on/i.test(attr.name)) {
                continue;
            }

            attrs[attr.name] = attr.value;
        }

        return getAllowedAttributes(attrs);
    };

    var createLevelObject = function (element, index) {
        var id = element.getAttribute('id') || normalizeId(getObjectType(element) + '-' + (index + 1), 'object-' + (index + 1));
        var style = parseStyleString(element.getAttribute('style') || '');
        var classes = $.grep((element.getAttribute('class') || '').split(/\s+/), function (item) {
            return !!item;
        });

        if (!style.position) {
            style.position = 'absolute';
        }

        return {
            id: id,
            type: getObjectType(element),
            tag: element.tagName.toLowerCase(),
            classes: classes,
            attributes: getElementAttributes(element),
            style: getSafeStyleObject(style),
            content: sanitizeFragmentHtml(element.innerHTML || ''),
            text: $.trim($(element).text() || ''),
            runtimeRole: classes.indexOf('goal') !== -1 ? 'goal' : (classes.indexOf('friend') !== -1 ? 'friend' : (classes.indexOf('obstacle') !== -1 ? 'obstacle' : 'decor')),
            teacherEditable: true
        };
    };

    var getCanvasSize = function () {
        return {
            width: DEFAULT_WIDTH,
            height: DEFAULT_HEIGHT
        };
    };

    var createEmptyDraft = function (levelId, title) {
        var canvas = getCanvasSize();

        return {
            metadata: {
                id: normalizeId(levelId || 'level10', 'level10'),
                title: title || 'Mon nouveau niveau',
                author: '',
                version: '0.1',
                language: 'fr',
                status: 'draft',
                targetMode: 'teacher-builder'
            },
            canvas: {
                width: canvas.width,
                height: canvas.height,
                unit: 'px',
                grid: {
                    enabled: false,
                    step: 20
                },
                snapping: {
                    enabled: false,
                    step: 10
                }
            },
            objects: [],
            objectives: [],
            validation: [],
            dialogues: [],
            sourceHtml: '',
            source: 'teacher-builder'
        };
    };

    var generateObjectId = function (type) {
        objectCounter += 1;
        return normalizeId((type || 'object') + '-' + objectCounter, 'object-' + objectCounter);
    };

    var ensureDraft = function () {
        if (!currentDraft) {
            currentDraft = createEmptyDraft();
        }

        if (!currentDraft.metadata) {
            currentDraft.metadata = {};
        }
        if (!currentDraft.canvas) {
            currentDraft.canvas = getCanvasSize();
        }
        if (!Array.isArray(currentDraft.objects)) {
            currentDraft.objects = [];
        }
        if (!Array.isArray(currentDraft.objectives)) {
            currentDraft.objectives = [];
        }
        if (!Array.isArray(currentDraft.validation)) {
            currentDraft.validation = [];
        }
        if (!Array.isArray(currentDraft.dialogues)) {
            currentDraft.dialogues = [];
        }

        if (!currentDraft.metadata.id) {
            currentDraft.metadata.id = 'level10';
        }
        if (!currentDraft.metadata.title) {
            currentDraft.metadata.title = 'Mon nouveau niveau';
        }
        if (!currentDraft.canvas.width) {
            currentDraft.canvas.width = DEFAULT_WIDTH;
        }
        if (!currentDraft.canvas.height) {
            currentDraft.canvas.height = DEFAULT_HEIGHT;
        }

        return currentDraft;
    };

    var normalizeObject = function (object, index) {
        var normalized = object || {};
        var tag = (normalized.tag || 'div').toLowerCase();
        var classes = Array.isArray(normalized.classes) ? normalized.classes.slice() : [];
        var style = getSafeStyleObject(normalized.style || {});

        if (!ALLOWED_TAGS[tag]) {
            tag = 'div';
        }

        if (!normalized.id) {
            normalized.id = generateObjectId(normalized.type || tag);
        }

        if (!style.position) {
            style.position = 'absolute';
        }

        if (classes.indexOf('obstacle') === -1 && (normalized.type === 'platform' || normalized.type === 'wall' || normalized.type === 'goal' || normalized.type === 'friend' || normalized.type === 'hazard' || normalized.type === 'levelplatform' || normalized.type === 'platform-no-bottom')) {
            classes.unshift('obstacle');
        }

        if (normalized.type === 'platform' && classes.indexOf('platform') === -1) {
            classes.push('platform');
        }

        return {
            id: normalized.id,
            type: normalized.type || getObjectType({ className: classes.join(' '), tagName: tag }),
            tag: tag,
            classes: $.grep(classes, function (item, classIndex) {
                return !!item && classes.indexOf(item) === classIndex;
            }),
            attributes: getAllowedAttributes(normalized.attributes || {}),
            style: style,
            content: sanitizeFragmentHtml(normalized.content || normalized.html || ''),
            text: normalized.text || '',
            runtimeRole: normalized.runtimeRole || (classes.indexOf('goal') !== -1 ? 'goal' : (classes.indexOf('friend') !== -1 ? 'friend' : 'obstacle')),
            teacherEditable: normalized.teacherEditable !== false,
            sourceTemplate: normalized.sourceTemplate || '',
            warnings: Array.isArray(normalized.warnings) ? normalized.warnings.slice() : []
        };
    };

    var normalizeDraft = function (draft) {
        var normalized = draft || createEmptyDraft();
        var levelId;

        normalized.metadata = normalized.metadata || {};
        normalized.canvas = normalized.canvas || getCanvasSize();
        normalized.objects = Array.isArray(normalized.objects) ? normalized.objects.map(function (object, index) {
            return normalizeObject(object, index);
        }) : [];
        normalized.objectives = Array.isArray(normalized.objectives) ? normalized.objectives.slice() : [];
        normalized.validation = Array.isArray(normalized.validation) ? normalized.validation.slice() : [];
        normalized.dialogues = Array.isArray(normalized.dialogues) ? normalized.dialogues.slice() : [];
        normalized.sourceHtml = typeof normalized.sourceHtml === 'string' ? normalized.sourceHtml : '';

        levelId = normalized.metadata.id || 'level10';
        normalized.metadata.id = normalizeId(levelId, 'level10');
        normalized.metadata.title = normalized.metadata.title || 'Mon nouveau niveau';
        normalized.canvas.width = toInt(normalized.canvas.width, DEFAULT_WIDTH);
        normalized.canvas.height = toInt(normalized.canvas.height, DEFAULT_HEIGHT);

        normalized.objects.forEach(function (object) {
            if (!object.style.position) {
                object.style.position = 'absolute';
            }
        });

        return normalized;
    };

    var getObjectClassString = function (object) {
        return $.grep(object.classes || [], function (item) {
            return !!item;
        }).join(' ');
    };

    var buildStyleAttribute = function (styleObject) {
        var style = styleObjectToString(styleObject);

        return style ? ' style="' + escapeAttr(style) + '"' : '';
    };

    var buildAttributesString = function (attributes) {
        var parts = [];
        var value;

        Object.keys(attributes || {}).forEach(function (key) {
            value = attributes[key];

            if (value === undefined || value === null || value === '') {
                return;
            }

            if (key === 'href' && /^javascript:/i.test(String(value))) {
                value = '#';
            }
            if (key === 'src' && /^javascript:/i.test(String(value))) {
                value = '';
            }
            if (value === '') {
                return;
            }

            parts.push(' ' + key + '="' + escapeAttr(value) + '"');
        });

        return parts.join('');
    };

    var buildElementHtml = function (object) {
        var tag = ALLOWED_TAGS[object.tag] ? object.tag : 'div';
        var classes = getObjectClassString(object);
        var attrs = buildAttributesString(object.attributes);
        var idAttr = object.id ? ' id="' + escapeAttr(object.id) + '"' : '';
        var classAttr = classes ? ' class="' + escapeAttr(classes) + '"' : '';
        var styleAttr = buildStyleAttribute(object.style);
        var dataAttr = ' data-teacher-object-id="' + escapeAttr(object.id) + '" data-teacher-object-type="' + escapeAttr(object.type || tag) + '"';
        var content = sanitizeFragmentHtml(object.content || '');

        if (tag === 'img') {
            if (!object.attributes || !object.attributes.src || !object.attributes.alt) {
                content = '';
            }
            return '<img' + idAttr + classAttr + attrs + styleAttr + dataAttr + '>';
        }

        if (tag === 'button') {
            var buttonAttrs = $.extend({}, object.attributes || {});
            var buttonAttrString;

            if (!buttonAttrs.type) {
                buttonAttrs.type = 'button';
            }

            buttonAttrString = buildAttributesString(buttonAttrs);
            return '<button' + idAttr + classAttr + buttonAttrString + styleAttr + dataAttr + '>' + content + '</button>';
        }

        return '<' + tag + idAttr + classAttr + attrs + styleAttr + dataAttr + '>' + content + '</' + tag + '>';
    };

    var buildLevelHtml = function (draft) {
        var normalized = normalizeDraft(draft);
        var html = [];
        var rootId = normalized.metadata.id || 'level10';

        html.push('<meta http-equiv="Content-Type" content="text/html; charset=utf-8">');
        html.push('<div class="levels" id="' + escapeAttr(rootId) + '">');
        normalized.objects.forEach(function (object) {
            html.push('    ' + buildElementHtml(object));
        });
        html.push('</div>');

        return html.join('\n');
    };

    var stripTeacherExportMarkers = function (htmlText) {
        return String(htmlText || '').replace(/\sdata-teacher-object-id="[^"]*"\sdata-teacher-object-type="[^"]*"/g, '');
    };

    var buildExportHtml = function (draft) {
        var normalized = normalizeDraft(draft);

        if (!draftDirty && normalized.sourceHtml && /<div\s+class=['"]levels['"][^>]*id=['"]level\d+['"]/.test(normalized.sourceHtml)) {
            return normalized.sourceHtml;
        }

        return stripTeacherExportMarkers(buildLevelHtml(normalized));
    };

    var setCurrentDraft = function (draft, options) {
        var shouldPushHistory = !(options && options.skipHistory);
        var isClean = !!(options && options.clean);

        currentDraft = normalizeDraft(draft);
        currentDraftHtml = buildLevelHtml(currentDraft);
        if (shouldPushHistory) {
            pushHistory(currentDraft);
        }
        setDraftDirty(!isClean);
        syncSourceEditor();
        syncMetadataFields();
        syncSelectedObjectEditor();
        updateValidationStatus();
        saveDraftToStorage();
        requestRender();
    };

    var pushHistory = function (draft) {
        var snapshot = clone(normalizeDraft(draft));

        historyStack = historyStack.slice(0, historyIndex + 1);
        historyStack.push(snapshot);
        historyIndex = historyStack.length - 1;
    };

    var canUndo = function () {
        return historyIndex > 0;
    };

    var canRedo = function () {
        return historyIndex >= 0 && historyIndex < historyStack.length - 1;
    };

    var restoreHistory = function (index) {
        if (index < 0 || index >= historyStack.length) {
            return;
        }

        historyIndex = index;
        currentDraft = clone(historyStack[historyIndex]);
        currentDraftHtml = buildLevelHtml(currentDraft);
        setDraftDirty(true);
        syncSourceEditor();
        syncMetadataFields();
        syncSelectedObjectEditor();
        updateValidationStatus();
        saveDraftToStorage();
        requestRender();
    };

    var undoDraft = function () {
        if (!canUndo()) {
            return;
        }

        restoreHistory(historyIndex - 1);
    };

    var redoDraft = function () {
        if (!canRedo()) {
            return;
        }

        restoreHistory(historyIndex + 1);
    };

    var saveDraftToStorage = function () {
        if (!currentDraft) {
            return;
        }

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDraft));
        } catch (error) {
            console.warn(error);
        }
    };

    var loadDraftFromStorage = function () {
        var stored;

        try {
            stored = localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            stored = '';
        }

        if (!stored) {
            return null;
        }

        try {
            return normalizeDraft(JSON.parse(stored));
        } catch (error) {
            return null;
        }
    };

    var getSelectedObjectIndex = function () {
        if (!selectedObjectId || !currentDraft || !Array.isArray(currentDraft.objects)) {
            return -1;
        }

        for (var i = 0; i < currentDraft.objects.length; i += 1) {
            if (currentDraft.objects[i].id === selectedObjectId) {
                return i;
            }
        }

        return -1;
    };

    var getSelectedObject = function () {
        var index = getSelectedObjectIndex();

        return index === -1 ? null : currentDraft.objects[index];
    };

    var selectObject = function (objectId) {
        selectedObjectId = objectId || '';
        syncSelectedObjectEditor();
        highlightSelection();
    };

    var highlightSelection = function () {
        if (!$('.game-window').length) {
            return;
        }

        $('.game-window [data-teacher-object-id]').removeClass('is-selected');
        if (selectedObjectId) {
            $('.game-window [data-teacher-object-id="' + selectedObjectId.replace(/"/g, '\\"') + '"]').addClass('is-selected');
        }
    };

    var syncSourceEditor = function () {
        if (!ui.sourceEditor || !ui.sourceEditor.length || !currentDraft) {
            return;
        }

        sourceSyncInProgress = true;
        ui.sourceEditor.val(JSON.stringify(currentDraft, null, 2));
        sourceSyncInProgress = false;
    };

    var syncMetadataFields = function () {
        if (!currentDraft) {
            return;
        }

        if (ui.levelId && ui.levelId.length) {
            ui.levelId.val(currentDraft.metadata.id || '');
        }
        if (ui.levelTitle && ui.levelTitle.length) {
            ui.levelTitle.val(currentDraft.metadata.title || '');
        }
        if (ui.levelWidth && ui.levelWidth.length) {
            ui.levelWidth.val(currentDraft.canvas.width || DEFAULT_WIDTH);
        }
        if (ui.levelHeight && ui.levelHeight.length) {
            ui.levelHeight.val(currentDraft.canvas.height || DEFAULT_HEIGHT);
        }
        if (ui.levelIndicator && ui.levelIndicator.length && teacherModeEnabled) {
            ui.levelIndicator.text('Mode professeur - ' + (currentDraft.metadata.title || currentDraft.metadata.id || 'Brouillon'));
        }
    };

    var syncSelectedObjectEditor = function () {
        var object = getSelectedObject();
        var summary;

        if (!ui.selectedSummary || !ui.selectedSummary.length) {
            return;
        }

        if (!object) {
            ui.selectedSummary.text('Aucun objet sélectionné');
            if (ui.selectedId && ui.selectedId.length) {
                ui.selectedId.val('');
            }
            if (ui.selectedTag && ui.selectedTag.length) {
                ui.selectedTag.val('');
            }
            if (ui.selectedClasses && ui.selectedClasses.length) {
                ui.selectedClasses.val('');
            }
            if (ui.selectedLeft && ui.selectedLeft.length) {
                ui.selectedLeft.val('');
            }
            if (ui.selectedBottom && ui.selectedBottom.length) {
                ui.selectedBottom.val('');
            }
            if (ui.selectedWidth && ui.selectedWidth.length) {
                ui.selectedWidth.val('');
            }
            if (ui.selectedHeight && ui.selectedHeight.length) {
                ui.selectedHeight.val('');
            }
            highlightSelection();
            return;
        }

        summary = object.type + ' · ' + object.tag + ' · ' + object.id;
        ui.selectedSummary.text(summary);
        if (ui.selectedId && ui.selectedId.length) {
            ui.selectedId.val(object.id || '');
        }
        if (ui.selectedTag && ui.selectedTag.length) {
            ui.selectedTag.val(object.tag || '');
        }
        if (ui.selectedClasses && ui.selectedClasses.length) {
            ui.selectedClasses.val(getObjectClassString(object));
        }
        if (ui.selectedLeft && ui.selectedLeft.length) {
            ui.selectedLeft.val(object.style.left ? parseInt(object.style.left, 10) : '');
        }
        if (ui.selectedBottom && ui.selectedBottom.length) {
            ui.selectedBottom.val(object.style.bottom ? parseInt(object.style.bottom, 10) : '');
        }
        if (ui.selectedWidth && ui.selectedWidth.length) {
            ui.selectedWidth.val(object.style.width ? parseInt(object.style.width, 10) : '');
        }
        if (ui.selectedHeight && ui.selectedHeight.length) {
            ui.selectedHeight.val(object.style.height ? parseInt(object.style.height, 10) : '');
        }
        highlightSelection();
    };

    var isObjectInsideCanvas = function (object, canvas) {
        var left = toInt(object.style.left, 0);
        var bottom = toInt(object.style.bottom, 0);
        var width = toInt(object.style.width, 0);
        var height = toInt(object.style.height, 0);

        if (width <= 0 || height <= 0) {
            return false;
        }

        return left >= 0 && bottom >= 0 && left + width <= canvas.width && bottom + height <= canvas.height;
    };

    var validateDraft = function () {
        var errors = [];
        var ids = {};
        var canvas;

        if (!currentDraft) {
            errors.push('aucun brouillon n\'est chargé');
            return errors;
        }

        canvas = currentDraft.canvas || getCanvasSize();

        if (!currentDraft.objectives || !currentDraft.objectives.length) {
            errors.push('aucun objectif n\'est défini');
        }
        if (!(currentDraft.objects || []).some(function (object) {
            var classes = object.classes || [];

            return object.type === 'goal' || classes.indexOf('goal') !== -1 || object.id === 'goal';
        })) {
            errors.push('aucun goal n\'est défini');
        }

        (currentDraft.objects || []).forEach(function (object, index) {
            var objectId = object.id || ('object-' + index);
            var classes = object.classes || [];
            var allowedTags = ALLOWED_TAGS;

            if (ids[objectId]) {
                errors.push('l\'identifiant "' + objectId + '" est dupliqué');
            }
            ids[objectId] = true;

            if (!allowedTags[object.tag]) {
                errors.push('l\'objet ' + objectId + ' utilise une balise interdite: ' + object.tag);
            }

            if (!isObjectInsideCanvas(object, canvas)) {
                errors.push('l\'objet ' + objectId + ' est hors des limites ou sans dimensions');
            }

            if ((classes.indexOf('goal') !== -1 || object.type === 'goal') && !object.id) {
                errors.push('l\'objectif ' + objectId + ' n\'a pas d\'identifiant');
            }

            if (classes.indexOf('platform') !== -1 || classes.indexOf('levelplatform') !== -1 || object.type === 'platform' || object.type === 'levelplatform') {
                if (!toInt(object.style.width, 0) || !toInt(object.style.height, 0)) {
                    errors.push('l\'objet ' + objectId + ' n\'a pas de largeur ou de hauteur');
                }
            }

            if ((classes.indexOf('water') !== -1 || classes.indexOf('lava') !== -1 || object.type === 'hazard') && classes.indexOf('deathfield') === -1) {
                errors.push('l\'objet ' + objectId + ' est un danger décoratif sans deathfield');
            }

            if (classes.some(function (item) {
                return /^move-/.test(item) && object.type === 'goal';
            })) {
                errors.push('l\'animation de ' + objectId + ' est incompatible avec cet objet');
            }

            if (object.content && /<script\b|on[a-z]+\s*=|javascript:/i.test(object.content)) {
                errors.push('l\'objet ' + objectId + ' contient du HTML actif interdit');
            }

            if (object.tag === 'img' && (!object.attributes || !object.attributes.src || !object.attributes.alt)) {
                errors.push('l\'image ' + objectId + ' doit avoir src et alt');
            }

            if (object.tag === 'a' && (!object.attributes || !object.attributes.href)) {
                errors.push('le lien ' + objectId + ' doit avoir href');
            }
        });

        return errors;
    };

    var updateValidationStatus = function () {
        var errors = validateDraft();
        var text;

        if (!ui.validationStatus || !ui.validationStatus.length) {
            return errors;
        }

        if (!teacherModeEnabled) {
            ui.validationStatus.removeClass('is-valid is-invalid').text('Mode joueur');
            return errors;
        }

        if (!errors.length) {
            text = 'Niveau valide - prêt à enregistrer';
            ui.validationStatus.removeClass('is-invalid').addClass('is-valid').text(text);
        } else {
            text = errors.length + ' erreur' + (errors.length > 1 ? 's' : '') + ' :\n- ' + errors.slice(0, 4).join('\n- ');
            ui.validationStatus.removeClass('is-valid').addClass('is-invalid').text(text);
        }

        return errors;
    };

    var requestRender = function () {
        if (typeof window.__SMW_requestGameRender === 'function') {
            window.__SMW_requestGameRender();
        }
    };

    var applyDraftFromSourceText = function (text) {
        var parsed;

        if (sourceSyncInProgress) {
            return;
        }

        try {
            parsed = JSON.parse(text);
        } catch (error) {
            if (ui.validationStatus && ui.validationStatus.length) {
                ui.validationStatus.removeClass('is-valid').addClass('is-invalid').text('JSON invalide: ' + error.message);
            }
            return;
        }

        setCurrentDraft(parsed, { skipHistory: false });
    };

    var setSourceDraftText = function (text) {
        if (!ui.sourceEditor || !ui.sourceEditor.length) {
            return;
        }

        ui.sourceEditor.val(text);
        applyDraftFromSourceText(text);
    };

    var updateMetadataFromUI = function () {
        var draft = ensureDraft();

        draft.metadata.id = normalizeId(ui.levelId.val() || draft.metadata.id, draft.metadata.id);
        draft.metadata.title = ui.levelTitle.val() || draft.metadata.title;
        draft.canvas.width = Math.max(1, toInt(ui.levelWidth.val(), draft.canvas.width || DEFAULT_WIDTH));
        draft.canvas.height = Math.max(1, toInt(ui.levelHeight.val(), draft.canvas.height || DEFAULT_HEIGHT));
        setCurrentDraft(draft, { skipHistory: false });
    };

    var updateSelectedFromUI = function () {
        var object = getSelectedObject();
        var index;

        if (!object) {
            return;
        }

        index = getSelectedObjectIndex();
        if (index === -1) {
            return;
        }

        currentDraft.objects[index].id = normalizeId(ui.selectedId.val() || currentDraft.objects[index].id, currentDraft.objects[index].id);
        currentDraft.objects[index].tag = (ui.selectedTag.val() || currentDraft.objects[index].tag || 'div').toLowerCase();
        currentDraft.objects[index].classes = $.grep((ui.selectedClasses.val() || '').split(/\s+/), function (item) {
            return !!item;
        });
        currentDraft.objects[index].style.left = toInt(ui.selectedLeft.val(), 0) + 'px';
        currentDraft.objects[index].style.bottom = toInt(ui.selectedBottom.val(), 0) + 'px';
        currentDraft.objects[index].style.width = Math.max(0, toInt(ui.selectedWidth.val(), 0)) + 'px';
        currentDraft.objects[index].style.height = Math.max(0, toInt(ui.selectedHeight.val(), 0)) + 'px';
        currentDraft.objects[index].style.position = currentDraft.objects[index].style.position || 'absolute';
        setCurrentDraft(currentDraft, { skipHistory: false });
        selectObject(currentDraft.objects[index].id);
    };

    var duplicateSelectedObject = function () {
        var object = getSelectedObject();
        var copy;

        if (!object) {
            return;
        }

        copy = clone(object);
        copy.id = generateObjectId(copy.type);
        copy.style = copy.style || {};
        copy.style.left = (toInt(copy.style.left, 0) + 20) + 'px';
        copy.style.bottom = (toInt(copy.style.bottom, 0) + 20) + 'px';
        currentDraft.objects.push(normalizeObject(copy, currentDraft.objects.length));
        setCurrentDraft(currentDraft, { skipHistory: false });
        selectObject(copy.id);
    };

    var deleteSelectedObject = function () {
        var index = getSelectedObjectIndex();

        if (index === -1) {
            return;
        }

        currentDraft.objects.splice(index, 1);
        selectedObjectId = '';
        setCurrentDraft(currentDraft, { skipHistory: false });
    };

    var addObjectFromTemplate = function (templateHtml) {
        var container = document.createElement('div');
        var element;
        var object;

        if (!templateHtml) {
            return;
        }

        container.innerHTML = sanitizeFragmentHtml(templateHtml);
        element = container.firstElementChild;
        if (!element) {
            return;
        }

        object = createLevelObject(element, currentDraft.objects.length);
        if (!object.id) {
            object.id = generateObjectId(object.type);
        }
        if (!object.style.left) {
            object.style.left = '120px';
        }
        if (!object.style.bottom) {
            object.style.bottom = '120px';
        }
        if (!object.style.width) {
            object.style.width = '120px';
        }
        if (!object.style.height) {
            object.style.height = '40px';
        }

        currentDraft.objects.push(normalizeObject(object, currentDraft.objects.length));
        setCurrentDraft(currentDraft, { skipHistory: false });
        selectObject(object.id);
    };

    var exportCurrentDraft = function (mode) {
        var normalized = normalizeDraft(currentDraft);
        var baseName = normalized.metadata.id || 'level10';
        var htmlText = buildExportHtml(normalized);
        var jsonText = JSON.stringify(normalized, null, 2);

        if (mode === 'json') {
            downloadText(baseName + '.level.json', jsonText, 'application/json');
            return;
        }
        if (mode === 'html') {
            downloadText(baseName + '.html', htmlText, 'text/html');
            return;
        }

        downloadText(baseName + '.level.json', jsonText, 'application/json');
        downloadText(baseName + '.html', htmlText, 'text/html');
        setDraftDirty(false);
    };

    var downloadText = function (filename, content, mimeType) {
        var blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
        var url = window.URL.createObjectURL(blob);
        var link = document.createElement('a');

        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        setTimeout(function () {
            window.URL.revokeObjectURL(url);
            if (link.parentNode) {
                link.parentNode.removeChild(link);
            }
        }, 0);
    };

    var loadFromHtmlFragment = function (htmlText, levelNumber) {
        var container = document.createElement('div');
        var root;
        var draft;
        var objects = [];
        var i;
        var child;

        container.innerHTML = htmlText || '';
        root = container;
        if (container.firstElementChild && container.firstElementChild.className && /\blevels\b/.test(container.firstElementChild.className)) {
            root = container.firstElementChild;
        }

        for (i = 0; i < root.childNodes.length; i += 1) {
            child = root.childNodes[i];
            if (child.nodeType !== 1) {
                continue;
            }
            objects.push(createLevelObject(child, objects.length));
        }

        draft = createEmptyDraft('level' + (levelNumber == null ? 10 : levelNumber), 'Niveau ' + (levelNumber == null ? 10 : levelNumber));
        draft.objects = objects;
        draft.sourceHtml = htmlText || '';
        return draft;
    };

    var captureInitialDraft = function (levelNumber, htmlText) {
        var storedDraft = loadDraftFromStorage();
        var expectedId = 'level' + (levelNumber == null ? 10 : levelNumber);

        if (storedDraft && storedDraft.metadata && storedDraft.metadata.id === expectedId) {
            currentDraft = storedDraft;
        } else {
            currentDraft = loadFromHtmlFragment(htmlText, levelNumber);
        }

        if (!currentDraft.sourceHtml && htmlText) {
            currentDraft.sourceHtml = htmlText;
        }

        currentDraftLevelNumber = levelNumber;
        objectCounter = currentDraft.objects.length;
        currentDraftHtml = buildLevelHtml(currentDraft);
        historyStack = [clone(currentDraft)];
        historyIndex = 0;
        setDraftDirty(false);
        syncSourceEditor();
        syncMetadataFields();
        syncSelectedObjectEditor();
        updateValidationStatus();
    };

    var hookRenderedLevel = function (levelNumber, renderedHtml, options) {
        var isTeacherPreview = teacherModeEnabled;

        if (!isTeacherPreview) {
            return renderedHtml;
        }

        if (!currentDraft || currentDraftLevelNumber !== levelNumber) {
            selectedObjectId = '';
            captureInitialDraft(levelNumber, renderedHtml);
        }

        currentDraftHtml = buildLevelHtml(currentDraft);
        syncSourceEditor();
        syncMetadataFields();
        syncSelectedObjectEditor();
        updateValidationStatus();
        highlightSelection();
        return currentDraftHtml;
    };

    var setTeacherEditingClasses = function () {
        setTeacherModeEnabled(teacherModeEnabled);
        setTeacherTestingMode(teacherTestingMode);
    };

    var bindUi = function () {
        ui.sourceEditor = $('#htmlcommand');
        ui.validationStatus = $('#teacher-validation-status');
        ui.levelId = $('#teacher-level-id');
        ui.levelTitle = $('#teacher-level-title');
        ui.levelWidth = $('#teacher-level-width');
        ui.levelHeight = $('#teacher-level-height');
        ui.levelIndicator = $('#level-indicator');
        ui.debugModeStatus = $('#debug-level-mode');
        ui.teacherToggle = $('#debug-teacher-toggle');
        ui.selectedSummary = $('#teacher-selected-summary');
        ui.selectedId = $('#teacher-selected-id');
        ui.selectedTag = $('#teacher-selected-tag');
        ui.selectedClasses = $('#teacher-selected-classes');
        ui.selectedLeft = $('#teacher-selected-left');
        ui.selectedBottom = $('#teacher-selected-bottom');
        ui.selectedWidth = $('#teacher-selected-width');
        ui.selectedHeight = $('#teacher-selected-height');

        $('#teacher-new-level').on('click', function () {
            selectedObjectId = '';
            setCurrentDraft(createEmptyDraft(), { skipHistory: false, clean: true });
        });

        $('#teacher-open-level').on('click', function () {
            $('#teacher-open-file').trigger('click');
        });

        $('#teacher-open-file').on('change', function (event) {
            var file = event.target.files && event.target.files[0];
            var reader;

            if (!file) {
                return;
            }

            reader = new FileReader();
            reader.onload = function () {
                var text = String(reader.result || '');

                if (/\.html?$/i.test(file.name)) {
                    setCurrentDraft(loadFromHtmlFragment(text, currentDraftLevelNumber || 10), { skipHistory: false, clean: true });
                } else {
                    setSourceDraftText(text);
                }
            };
            reader.readAsText(file);
        });

        $('#teacher-save-level').on('click', function () {
            exportCurrentDraft('both');
        });

        $('#teacher-save-as-level').on('click', function () {
            exportCurrentDraft('both');
        });

        $('#teacher-undo-level').on('click', function () {
            undoDraft();
        });

        $('#teacher-redo-level').on('click', function () {
            redoDraft();
        });

        $('#teacher-test-level').on('click', function () {
            teacherTestingMode = true;
            setTeacherTestingMode(true);
            if (typeof window.__SMW_setEditWindowVisible === 'function') {
                window.__SMW_setEditWindowVisible(false);
            }
            requestRender();
        });

        $('#teacher-return-edit').on('click', function () {
            teacherTestingMode = false;
            setTeacherTestingMode(false);
            if (typeof window.__SMW_setEditWindowVisible === 'function') {
                window.__SMW_setEditWindowVisible(true);
            }
            requestRender();
        });

        if (ui.teacherToggle && ui.teacherToggle.length) {
            ui.teacherToggle.on('click', function () {
                if (teacherModeEnabled) {
                    if (draftDirty && !window.confirm('Le niveau contient des modifications non sauvegardées.\nQuitter le mode professeur et les perdre ?')) {
                        return;
                    }

                    localStorage.removeItem(MODE_KEY);
                } else {
                    localStorage.setItem(MODE_KEY, '1');
                }

                window.location.reload();
            });
        }

        ui.sourceEditor.on('input', function () {
            if (teacherModeEnabled) {
                applyDraftFromSourceText(ui.sourceEditor.val());
            }
        });

        ui.levelId.on('change input', updateMetadataFromUI);
        ui.levelTitle.on('change input', updateMetadataFromUI);
        ui.levelWidth.on('change input', updateMetadataFromUI);
        ui.levelHeight.on('change input', updateMetadataFromUI);

        ui.selectedId.on('change input', updateSelectedFromUI);
        ui.selectedTag.on('change input', updateSelectedFromUI);
        ui.selectedClasses.on('change input', updateSelectedFromUI);
        ui.selectedLeft.on('change input', updateSelectedFromUI);
        ui.selectedBottom.on('change input', updateSelectedFromUI);
        ui.selectedWidth.on('change input', updateSelectedFromUI);
        ui.selectedHeight.on('change input', updateSelectedFromUI);

        $('#teacher-selected-apply').on('click', updateSelectedFromUI);
        $('#teacher-selected-duplicate').on('click', duplicateSelectedObject);
        $('#teacher-selected-delete').on('click', deleteSelectedObject);

        $('.game-window').on('click.teacherBuilder', '[data-teacher-object-id]', function (event) {
            var objectId = $(this).attr('data-teacher-object-id') || '';

            if (!teacherModeEnabled || teacherTestingMode) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();
            selectObject(objectId);
        });

        $('.game-window').on('click.teacherBuilder', function (event) {
            if (!teacherModeEnabled || teacherTestingMode) {
                return;
            }

            if ($(event.target).closest('[data-teacher-object-id]').length) {
                return;
            }
            selectObject('');
        });

        setTeacherEditingClasses();
    };

    var init = function () {
        $window = $(window);
        $body = $('body');
        teacherModeEnabled = isTeacherModeRequested();

        setTeacherModeEnabled(teacherModeEnabled);
        setTeacherTestingMode(false);
        bindUi();

        window.__SMW_TEACHER_MODE__ = teacherModeEnabled;
        window.__SMW_getTeacherRenderHtml = hookRenderedLevel;
        window.__SMW_onGameLevelRendered = function (levelNumber, renderedHtml) {
            if (!teacherModeEnabled) {
                return;
            }

            currentDraftLevelNumber = levelNumber;
            currentDraftHtml = renderDraftHtml();
            highlightSelection();
        };
        window.__SMW_teacherInsertTemplate = function (templateHtml) {
            if (!teacherModeEnabled) {
                return false;
            }

            ensureDraft();
            addObjectFromTemplate(templateHtml);
            return true;
        };
        window.__SMW_teacherLoadSourceText = function (text) {
            if (!teacherModeEnabled) {
                return false;
            }

            setSourceDraftText(text);
            return true;
        };
        window.__SMW_teacherSelectObject = function (objectId) {
            selectObject(objectId);
        };
        window.__SMW_teacherToggleTesting = function (enabled) {
            teacherTestingMode = !!enabled;
            setTeacherTestingMode(teacherTestingMode);
        };
        window.__SMW_teacherNewLevel = function () {
            selectedObjectId = '';
            setCurrentDraft(createEmptyDraft(), { skipHistory: false });
        };
        window.__SMW_teacherExport = function () {
            exportCurrentDraft('both');
        };
        window.__SMW_teacherValidate = function () {
            return validateDraft().slice();
        };
        window.__SMW_teacherGetDraft = function () {
            return clone(ensureDraft());
        };
        window.__SMW_teacherIsDirty = function () {
            return draftDirty;
        };
        window.__SMW_teacherHasUnsavedChanges = function () {
            return draftDirty;
        };
        window.__SMW_teacherSetDirty = setDraftDirty;
        window.__SMW_teacherRefreshModePanel = refreshModePanel;
        window.__SMW_teacherSetDraft = function (draft) {
            setCurrentDraft(draft, { skipHistory: false });
        };
        window.__SMW_teacherUndo = undoDraft;
        window.__SMW_teacherRedo = redoDraft;
        window.__SMW_teacherRequestRender = requestRender;
        window.__SMW_teacherSetTestingMode = setTeacherTestingMode;
    };

    var renderDraftHtml = function () {
        if (!currentDraft) {
            return currentDraftHtml;
        }

        return buildLevelHtml(currentDraft);
    };

    $(init);
}());
