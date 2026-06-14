window.addEventListener('WebComponentsReady', function(e) {

    // Functionality related to game logic, e.g., loading levels, points.
$(function () {

        'use strict';

        var storyPointsTimer,
            storyPoint = 0,
            suppressNextLevelRender = false,
            NORMAL_LEVEL_COUNT = 9,
            LAST_NORMAL_LEVEL = NORMAL_LEVEL_COUNT - 1,
            EXPERIMENTAL_LEVEL = NORMAL_LEVEL_COUNT,
            END_SCREEN_IMPORT_INDEX = NORMAL_LEVEL_COUNT + 1,
            levelIndicatorEl = null,
            getQueryParam = function (name) {
                var search = window.location.search || '';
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

        window.storyPointsTimer = null;
        window.__SMW_DEBUG_PREVIEW__ = getQueryParam('debugPreview') === '1' ||
            getQueryParam('preview') === '1' ||
            getQueryParam('runtimePreview') === '1';
        window.persistLevelProgress = function (levelValue) {
            if (window.__SMW_DEBUG_PREVIEW__) {
                return;
            }

            localStorage.setItem('level', levelValue);
        };
        window.__SMW_LEVEL_EDITOR_POC_KEY__ = 'level-editor-poc:selected-component-html';
        window.__SMW_LEVEL_EDITOR_POC_COMPONENTS_KEY__ = 'level-editor-poc:runtime-components';
        window.__SMW_LEVEL_EDITOR_POC_PREVIEW_DRAFT_KEY__ = 'level-editor-poc:preview-drafts';
        window.__SMW_publishLevelEditorComponents = function (components) {
            if (!window.__SMW_DEBUG_PREVIEW__ || !window.parent) {
                return;
            }

            try {
                localStorage.setItem(window.__SMW_LEVEL_EDITOR_POC_COMPONENTS_KEY__, JSON.stringify(components || []));
                window.parent.postMessage({
                    type: 'smw-level-editor-components',
                    level: stats.level,
                    components: components || []
                }, '*');
            } catch (error) {
                if (window.console && console.warn) {
                    console.warn(error);
                }
            }
        };
        var parseLevelEditorPreviewDrafts = function (raw) {
            if (!raw) {
                return [];
            }

            try {
                var parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed : [];
            } catch (error) {
                return [];
            }
        };
        var findLevelEditorPreviewTarget = function (root, record) {
            if (!root || !record) {
                return null;
            }

            var selector = record.selector || '';
            var matches = [];

            if (selector) {
                try {
                    matches = Array.prototype.slice.call(root.querySelectorAll(selector) || []);
                } catch (error) {
                    matches = [];
                }
            }

            if (!matches.length && root.children && root.children.length) {
                var orderIndex = Math.max(0, (record.order || 1) - 1);
                return root.children[Math.min(orderIndex, root.children.length - 1)] || null;
            }

            if (!matches.length) {
                return null;
            }

            var originalHtml = typeof record.originalHtml === 'string' ? record.originalHtml.trim() : '';
            if (originalHtml) {
                for (var index = 0; index < matches.length; index += 1) {
                    if ((matches[index].outerHTML || '').trim() === originalHtml) {
                        return matches[index];
                    }
                }
            }

            var preferredIndex = Math.max(0, (record.order || 1) - 1);
            return matches[Math.min(preferredIndex, matches.length - 1)] || null;
        };
        var publishLevelEditorComponentsFromGameWindow = function () {
            if (!window.__SMW_DEBUG_PREVIEW__) {
                return [];
            }

            var levelWindow = $('.game-window');
            var runtimeComponents = [];
            var componentScanSelectors = [
                '.obstacle',
                '.platform',
                '.platform-no-bottom',
                '.levelplatform',
                '.wall',
                '.water',
                '.deathfield',
                '.lava-pillar-left',
                '.lava-pillar-right',
                '#goal',
                '.hint',
                '#friend'
            ];

            if (levelWindow && levelWindow.length) {
                var levelRoot = levelWindow[0];
                if (levelRoot && levelRoot.children) {
                    [].slice.call(levelRoot.children).forEach(function (element, index) {
                        var matchesAllowedSelector = componentScanSelectors.some(function (selector) {
                            try {
                                return element.matches(selector);
                            } catch (error) {
                                return false;
                            }
                        });
                        var hasUsefulIdentity = !!(element.id || (element.classList && element.classList.length));

                        if (!matchesAllowedSelector && !hasUsefulIdentity) {
                            return;
                        }

                        runtimeComponents.push({
                            order: index + 1,
                            tag: element.tagName ? element.tagName.toLowerCase() : '',
                            id: element.id || '',
                            classes: element.classList ? [].slice.call(element.classList) : [],
                            inlineStyle: element.getAttribute('style') || '',
                            selector: (function () {
                                var tag = element.tagName ? element.tagName.toLowerCase() : '';
                                var id = element.id ? '#' + element.id : '';
                                var classes = element.classList && element.classList.length ? '.' + [].slice.call(element.classList).join('.') : '';
                                return tag + id + classes;
                            }()),
                            outerHtml: element.outerHTML || '',
                            description: (function () {
                                if (element.id === 'goal') {
                                    return 'Objectif du niveau';
                                }

                                if (element.classList && element.classList.contains('hint')) {
                                    return 'Bulle de hint';
                                }

                                if (element.classList && element.classList.contains('wall')) {
                                    return 'Mur';
                                }

                                if (element.classList && element.classList.contains('water')) {
                                    return 'Eau / zone létale';
                                }

                                if (element.classList && element.classList.contains('deathfield')) {
                                    return 'Zone létale';
                                }

                                if (element.classList && (element.classList.contains('platform') || element.classList.contains('levelplatform'))) {
                                    return 'Plateforme';
                                }

                                return 'Composant du niveau';
                            }())
                        });
                    });
                }
            }

            window.__SMW_publishLevelEditorComponents(runtimeComponents);
            return runtimeComponents;
        };
        window.__SMW_applyLevelEditorPreviewDrafts = function (raw) {
            if (!window.__SMW_DEBUG_PREVIEW__) {
                return false;
            }

            var records = parseLevelEditorPreviewDrafts(typeof raw === 'string' ? raw : localStorage.getItem(window.__SMW_LEVEL_EDITOR_POC_PREVIEW_DRAFT_KEY__));
            var levelWindow = $('.game-window');
            var applied = false;

            if (!levelWindow || !levelWindow.length) {
                return false;
            }

            if (!records.length) {
                return false;
            }

            records.forEach(function (record) {
                if (!record || !record.currentHtml || record.currentHtml === record.originalHtml) {
                    return;
                }

                var target = findLevelEditorPreviewTarget(levelWindow[0], record);
                if (!target || !target.parentNode) {
                    return;
                }

                var parser = new DOMParser();
                var doc = parser.parseFromString('<div id="level-editor-poc-preview-edit-root">' + String(record.currentHtml || '').trim() + '</div>', 'text/html');
                var root = doc.body ? doc.body.firstElementChild : null;
                var replacement = root ? root.firstElementChild : null;
                if (!replacement) {
                    return;
                }

                target.parentNode.replaceChild(replacement, target);
                applied = true;
            });

            if (applied) {
                Collision.updateObstacles('obstacle');
                publishLevelEditorComponentsFromGameWindow();
            }

            window.__SMW_applyLevelEditorPreviewHtml(localStorage.getItem(window.__SMW_LEVEL_EDITOR_POC_KEY__) || '');
            return applied;
        };
        window.__SMW_applyLevelEditorPreviewHtml = function (html) {
            if (!window.__SMW_DEBUG_PREVIEW__) {
                return;
            }

            var commandHint = document.querySelector('.command-hint');
            var editor = document.getElementById('htmlcommand');

            if (commandHint) {
                commandHint.textContent = 'Edit';
            }

            if (!editor) {
                return;
            }

            var nextHtml = typeof html === 'string' ? html : '';
            editor.value = nextHtml;
            editor.setAttribute('value', nextHtml);
        };
        window.addEventListener('storage', function (event) {
            if (!window.__SMW_DEBUG_PREVIEW__ || !event) {
                return;
            }

            if (event.key === window.__SMW_LEVEL_EDITOR_POC_KEY__) {
                window.__SMW_applyLevelEditorPreviewHtml(event.newValue || '');
                return;
            }

            if (event.key === window.__SMW_LEVEL_EDITOR_POC_PREVIEW_DRAFT_KEY__) {
                if (!event.newValue) {
                    renderPlayableLevel(stats.level, { debug: true });
                    return;
                }

                window.__SMW_applyLevelEditorPreviewDrafts(event.newValue);
            }
        });

        var stopStoryTimer = function () {
            if (window.storyPointsTimer) {
                clearInterval(window.storyPointsTimer);
                window.storyPointsTimer = null;
            }
        };

        var updateLevelIndicator = function (label) {
            if (levelIndicatorEl && levelIndicatorEl.length) {
                levelIndicatorEl.text(label);
            }
        };

        var hideStoryLayers = function () {
            $('div#story').css('display', 'none');
            $('div#endstory').css('display', 'none');
        };

        var hideSpeechBubble = function () {
            $('span#speech-bubble-close').off('click');
            $('span#speech-bubble-prev').off('click');
            $('span#speech-bubble-next').off('click');
            $('span#speech-bubble-close').addClass('faded');
            $('span#speech-bubble-prev').addClass('faded');
            $('span#speech-bubble-next').addClass('faded');
            $('div#speech-bubble').hide();
        };

        var renderPlayableLevel = function (levelNumber, options) {
            var hints,
                speechBubbleIndex = 0,
                level = $('link[rel="import"]')[levelNumber].import,
                onBubbleClose = function () {
                    if (speechBubbleIndex === hints.length - 1) {
                        playable = true;
                        $('span#speech-bubble-close').off('click', onBubbleClose);
                        $('span#speech-bubble-prev').off('click', onBubblePrev);
                        $('span#speech-bubble-next').off('click', onBubbleNext);
                        $('span#speech-bubble-close').addClass('faded');
                        $('div#speech-bubble').fadeOut(250);
                    }
                },
                onBubbleNext = function () {
                    if (speechBubbleIndex < hints.length - 1) {

                        $('div#speech-bubble-text').html($(hints[++speechBubbleIndex]).html());

                        $('span#speech-bubble-prev').removeClass('faded');

                        if (speechBubbleIndex == hints.length - 1) {
                            $('span#speech-bubble-next').addClass('faded');
                            $('span#speech-bubble-close').removeClass('faded');
                        } else {
                            $('span#speech-bubble-next').removeClass('faded');
                        }
                    }
                },
                onBubblePrev = function () {
                    if (speechBubbleIndex > 0) {

                        $('div#speech-bubble-text').html($(hints[--speechBubbleIndex]).html());

                        $('span#speech-bubble-next').removeClass('faded');

                        if (speechBubbleIndex === 0) {
                            $('span#speech-bubble-prev').addClass('faded');
                        } else {
                            $('span#speech-bubble-prev').removeClass('faded');
                            $('span#speech-bubble-close').addClass('faded');
                        }
                    }
                };


            // Select and display our level.
            $('.game-window').html(level.querySelector('#level' + levelNumber).innerHTML);

            Collision.updateObstacles('obstacle');

            // Kick off any speech bubbles.
            hints = $('.game-window .hint');
            if (window.__SMW_DEBUG_PREVIEW__) {
                var levelRoot = $('.game-window')[0];
                var componentScanSelectors = [
                    '.obstacle',
                    '.platform',
                    '.platform-no-bottom',
                    '.levelplatform',
                    '.wall',
                    '.water',
                    '.deathfield',
                    '.lava-pillar-left',
                    '.lava-pillar-right',
                    '#goal',
                    '.hint',
                    '#friend'
                ];
                var runtimeComponents = [];

                if (levelRoot && levelRoot.children) {
                    [].slice.call(levelRoot.children).forEach(function (element, index) {
                        var matchesAllowedSelector = componentScanSelectors.some(function (selector) {
                            try {
                                return element.matches(selector);
                            } catch (error) {
                                return false;
                            }
                        });
                        var hasUsefulIdentity = !!(element.id || (element.classList && element.classList.length));

                        if (!matchesAllowedSelector && !hasUsefulIdentity) {
                            return;
                        }

                        runtimeComponents.push({
                            order: index + 1,
                            tag: element.tagName ? element.tagName.toLowerCase() : '',
                            id: element.id || '',
                            classes: element.classList ? [].slice.call(element.classList) : [],
                            inlineStyle: element.getAttribute('style') || '',
                            selector: (function () {
                                var tag = element.tagName ? element.tagName.toLowerCase() : '';
                                var id = element.id ? '#' + element.id : '';
                                var classes = element.classList && element.classList.length ? '.' + [].slice.call(element.classList).join('.') : '';
                                return tag + id + classes;
                            }()),
                            outerHtml: element.outerHTML || '',
                            description: (function () {
                                if (element.id === 'goal') {
                                    return 'Objectif du niveau';
                                }

                                if (element.classList && element.classList.contains('hint')) {
                                    return 'Bulle de hint';
                                }

                                if (element.classList && element.classList.contains('wall')) {
                                    return 'Mur';
                                }

                                if (element.classList && element.classList.contains('water')) {
                                    return 'Eau / zone létale';
                                }

                                if (element.classList && element.classList.contains('deathfield')) {
                                    return 'Zone létale';
                                }

                                if (element.classList && (element.classList.contains('platform') || element.classList.contains('levelplatform'))) {
                                    return 'Plateforme';
                                }

                                return 'Composant du niveau';
                            }())
                        });
                    });
                }

                window.__SMW_publishLevelEditorComponents(runtimeComponents);
                window.__SMW_applyLevelEditorPreviewDrafts(localStorage.getItem(window.__SMW_LEVEL_EDITOR_POC_PREVIEW_DRAFT_KEY__) || '');
                window.__SMW_applyLevelEditorPreviewHtml(localStorage.getItem(window.__SMW_LEVEL_EDITOR_POC_KEY__) || '');
            }
            updateLevelIndicator(options && options.debug ? 'Edit Niveau expérimental (local)' : 'Edit Niveau ' + parseInt(levelNumber, 10) + '/' + NORMAL_LEVEL_COUNT);

            if (hints.length > 0) {
                playable = false;
                $('div#speech-bubble').fadeIn(250);

                if (hints.length === 1) {
                    $('span#speech-bubble-close').removeClass('faded');
                    $('span#speech-bubble-prev').addClass('faded');
                    $('span#speech-bubble-next').addClass('faded');
                } else {
                    $('span#speech-bubble-prev').addClass('faded');
                    $('span#speech-bubble-next').removeClass('faded');
                }

                $('div#speech-bubble-text').html($(hints[0]).html());

                $('span#speech-bubble-close').on('click', onBubbleClose);
                $('span#speech-bubble-prev').on('click', onBubblePrev);
                $('span#speech-bubble-next').on('click', onBubbleNext);

            } else {
                playable = true;
                $('div#speech-bubble').css('display', 'none');
            }

            if (options && options.debug) {
                hideStoryLayers();
            }
        };

        var renderEndScreen = function () {
            var level = $('link[rel="import"]')[END_SCREEN_IMPORT_INDEX].import;

            stopStoryTimer();
            hideStoryLayers();
            hideSpeechBubble();
            $('.game-window').html(level.querySelector('#level_end').innerHTML);
            updateLevelIndicator('Fin');
            playable = false;
        };

        window.restartFromEndScreen = function () {
            if (typeof window.debugLoadLevel === 'function') {
                window.debugLoadLevel(0);
            }

            return false;
        };

        var renderLevel = function (levelNumber, options) {
            if (levelNumber > LAST_NORMAL_LEVEL && !(options && options.debug && levelNumber === EXPERIMENTAL_LEVEL)) {
                renderEndScreen();
                return;
            }

            renderPlayableLevel(levelNumber, options);
        };

        window.debugLoadLevel = function (levelNumber) {
            var parsedLevel = parseInt(levelNumber, 10);

            if (isNaN(parsedLevel)) {
                return;
            }

            suppressNextLevelRender = true;
            stats.level = parsedLevel;
            renderPlayableLevel(parsedLevel, { debug: true });

            stopStoryTimer();

            suppressNextLevelRender = false;
        };

        // When stats object changes, run callback.
        watch (stats, function () {
            if (suppressNextLevelRender) {
                return;
            }

            renderLevel(stats.level);
        });

        levelIndicatorEl = $('#level-indicator');

        // Load level from save game or start at 0.
        if (window.__SMW_DEBUG_PREVIEW__) {
            var debugLevel = parseInt(getQueryParam('level'), 10);

            if (!isNaN(debugLevel) && debugLevel >= 0 && debugLevel <= LAST_NORMAL_LEVEL) {
                stats.level = debugLevel;
            } else {
                stats.level = localStorage.getItem('level') || 0;
            }
        } else {
            stats.level = localStorage.getItem('level') || 0;
        }

        // Only show the intro screen on the first level.
        if (parseInt(stats.level) === 0) {

                $('div#story').css('display', 'block');

                storyPointsTimer = setInterval(function () {
                    $('div#storyText').append('<p>' + story[storyPoint] + '</p>');

                if (storyPoint++ > 3) {

                    $('div#story > button').css('display', 'block');
                    $('div#story > button').click(function () {
                        $('div#story').css('display', 'none');
                    });

                    clearInterval(storyPointsTimer);
                }
            }, 100);

            window.storyPointsTimer = storyPointsTimer;
        }

        if (window.__SMW_DEBUG_PREVIEW__) {
            window.__SMW_applyLevelEditorPreviewHtml(localStorage.getItem(window.__SMW_LEVEL_EDITOR_POC_KEY__) || '');
        }

        $(document).on('click', '#level-end-restart', function (event) {
            event.preventDefault();
            window.restartFromEndScreen();
        });
    });
});
