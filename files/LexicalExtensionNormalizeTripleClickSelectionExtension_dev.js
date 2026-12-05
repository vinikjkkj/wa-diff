__d(
  "LexicalExtensionNormalizeTripleClickSelectionExtension.dev",
  ["Lexical", "LexicalExtensionNamedSignals", "LexicalExtensionSignals"],
  function $module_LexicalExtensionNormalizeTripleClickSelectionExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var MODIFIER_KEYS = new Set([
      "Alt",
      "AltGraph",
      "CapsLock",
      "Control",
      "Fn",
      "Meta",
      "Shift",
    ]);
    var SKIP_TAGS = new Set([
      require("Lexical").SKIP_SELECTION_FOCUS_TAG,
      require("Lexical").SKIP_SCROLL_INTO_VIEW_TAG,
    ]);
    function $fixFocusOverselection() {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return;
      }
      if (!selection.isCollapsed()) {
        var range = require("Lexical").$getCaretRangeInDirection(
          require("Lexical").$caretRangeFromSelection(selection),
          "next",
        );
        var focusCaret = range.focus;

        if (
          require("Lexical").$isTextPointCaret(focusCaret) &&
          range.anchor.origin !== focusCaret.origin &&
          focusCaret.offset === 0
        ) {
          focusCaret = require("Lexical").$rewindSiblingCaret(
            focusCaret.getSiblingCaret(),
          );
        }

        if (
          require("Lexical").$isSiblingCaret(focusCaret) &&
          range.anchor.origin !== focusCaret.origin &&
          require("Lexical").$isLineBreakNode(focusCaret.origin)
        ) {
          focusCaret = require("Lexical").$rewindSiblingCaret(focusCaret);
        }

        while (
          require("Lexical").$isChildCaret(focusCaret) &&
          range.anchor.origin !== focusCaret.origin
        ) {
          focusCaret = require("Lexical").$rewindSiblingCaret(
            require("Lexical").$getSiblingCaret(focusCaret.origin, "next"),
          );
        }

        if (
          require("Lexical").$isSiblingCaret(focusCaret) &&
          require("Lexical").$isElementNode(focusCaret.origin)
        ) {
          focusCaret = require("Lexical")
            .$normalizeCaret(
              require("Lexical").$getChildCaret(focusCaret.origin, "previous"),
            )
            .getFlipped();
        }
        focusCaret = require("Lexical").$normalizeCaret(focusCaret);
        if (!focusCaret.isSamePointCaret(range.focus)) {
          var sel = require("Lexical").$setSelectionFromCaretRange(
            require("Lexical").$getCaretRange(range.anchor, focusCaret),
          );
          var editor = require("Lexical").$getEditor();
          var rootElement = editor.getRootElement();
          var domSelection =
            rootElement &&
            require("Lexical").getDOMSelection(
              rootElement.ownerDocument.defaultView,
            );
          if (domSelection) {
            require("Lexical").$updateDOMSelection(
              require("Lexical").$getPreviousSelection(),
              sel,
              require("Lexical").$getEditor(),
              domSelection,
              SKIP_TAGS,
              rootElement,
            );
          }
        }
      }
    }

    var NormalizeTripleClickSelectionExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        $fixFocusOverselection: $fixFocusOverselection,

        dateNow: function dateNow() {
          return Date.now();
        },
        disabled: false,
        thresholdMsec: 100,
      },
      name: "@lexical/NormalizeTripleClickSelection",
      register: function register(editor, config, state) {
        return require("LexicalExtensionSignals").effect(function () {
          var stores = state.getOutput();
          if (stores.disabled.value) {
            return;
          }
          return editor.registerRootListener(function (rootElement) {
            if (!rootElement) {
              return;
            }

            var armingEvent = null;

            var domPointsBeforeCode = null;
            var disarm = function disarm() {
              armingEvent = null;
              domPointsBeforeCode = null;
            };
            var readDOMPoints = function readDOMPoints() {
              var domSelection = require("Lexical").getDOMSelection(
                rootElement.ownerDocument.defaultView,
              );
              if (domSelection === null) {
                return {
                  anchorNode: null,
                  anchorOffset: 0,
                  focusNode: null,
                  focusOffset: 0,
                };
              }
              var _Lexical$getDOMSelect =
                  require("Lexical").getDOMSelectionPoints(
                    domSelection,
                    rootElement,
                  ),
                anchorNode = _Lexical$getDOMSelect.anchorNode,
                anchorOffset = _Lexical$getDOMSelect.anchorOffset,
                focusNode = _Lexical$getDOMSelect.focusNode,
                focusOffset = _Lexical$getDOMSelect.focusOffset;
              return {
                anchorNode: anchorNode,
                anchorOffset: anchorOffset,
                focusNode: focusNode,
                focusOffset: focusOffset,
              };
            };
            var isSameDOMPoints = function isSameDOMPoints(a, b) {
              return (
                a.anchorNode === b.anchorNode &&
                a.anchorOffset === b.anchorOffset &&
                a.focusNode === b.focusNode &&
                a.focusOffset === b.focusOffset
              );
            };
            var $isDOMSelection = function $isDOMSelection() {
              var selection = require("Lexical").$getSelection();
              var fromDOM = require("Lexical").$createRangeSelectionFromDom(
                require("Lexical").getDOMSelection(
                  rootElement.ownerDocument.defaultView,
                ),
                editor,
              );
              return (
                require("Lexical").$isRangeSelection(selection) &&
                fromDOM !== null &&
                selection.anchor.is(fromDOM.anchor) &&
                selection.focus.is(fromDOM.focus)
              );
            };
            return require("Lexical").mergeRegister(
              editor.registerCommand(
                require("Lexical").SELECTION_CHANGE_COMMAND,
                function () {
                  if (armingEvent === null) {
                    return false;
                  }
                  if (armingEvent.defaultPrevented) {
                    disarm();
                  } else if ($isDOMSelection()) {
                    disarm();
                    stores.$fixFocusOverselection.peek()();
                  } else if (domPointsBeforeCode === null) {
                    domPointsBeforeCode = readDOMPoints();
                  }
                  return false;
                },
                require("Lexical").COMMAND_PRIORITY_BEFORE_CRITICAL,
              ),
              editor.registerUpdateListener(function () {
                if (armingEvent === null || domPointsBeforeCode === null) {
                  return;
                }
                if (
                  armingEvent.eventPhase === Event.NONE &&
                  !isSameDOMPoints(domPointsBeforeCode, readDOMPoints())
                ) {
                  disarm();
                } else {
                  domPointsBeforeCode = null;
                }
              }),
              require("Lexical").registerEventListeners(
                rootElement.ownerDocument,
                {
                  keydown: function keydown(event) {
                    if (!MODIFIER_KEYS.has(event.key)) {
                      disarm();
                    }
                  },
                  mousedown: function mousedown(event) {
                    disarm();

                    if (
                      event.detail > 2 &&
                      event.composedPath().includes(rootElement)
                    ) {
                      armingEvent = event;
                    }
                  },

                  pointerdown: disarm,
                },
                true,
              ),
            );
          });
        });
      },
    };

    exports.NormalizeTripleClickSelectionExtension =
      NormalizeTripleClickSelectionExtension;
  },
  null,
);
