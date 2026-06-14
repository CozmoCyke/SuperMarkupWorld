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

        $(document).on('click', '#level-end-restart', function (event) {
            event.preventDefault();
            window.restartFromEndScreen();
        });
    });
});
