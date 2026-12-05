__d(
  "LexicalA11y.dev",
  [
    "Lexical",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionRootElementExtension",
    "LexicalExtensionSignals",
  ],
  function $module_LexicalA11y_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function applyVisuallyHidden(el) {
      var style = el.style;
      style.border = "0";
      style.clip = "rect(0 0 0 0)";
      style.height = "1px";
      style.margin = "-1px";
      style.overflow = "hidden";
      style.padding = "0";
      style.position = "absolute";
      style.whiteSpace = "nowrap";
      style.width = "1px";
    }

    function createLiveRegion(owner) {
      var region = owner.ownerDocument.createElement("div");
      region.setAttribute("aria-atomic", "true");
      region.setAttribute("role", "status");
      applyVisuallyHidden(region);
      owner.appendChild(region);
      return region;
    }

    var FOCUSABLE_SELECTOR = [
      "a[href]",
      "button:not([disabled])",
      'input:not([disabled]):not([type="hidden"])',
      "select:not([disabled])",
      "textarea:not([disabled])",
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable="true"]',
    ].join(",");
    function getFocusableElements(container) {
      return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR));
    }
    function containsComposed(container, target) {
      var current = target;
      while (current !== null) {
        if (current === container) {
          return true;
        }
        if (require("Lexical").isDOMShadowRoot(current)) {
          current = current.host;
        } else {
          current = current.parentNode;
        }
      }
      return false;
    }

    function focusFirstThatTakesFocus(doc, candidates, insideCounts) {
      var before = require("Lexical").getActiveElementDeep(doc);
      for (var candidate of candidates) {
        candidate.focus();
        var after = require("Lexical").getActiveElementDeep(doc);
        if (
          after !== before ||
          (insideCounts && after !== null && containsComposed(candidate, after))
        ) {
          return true;
        }
      }
      return false;
    }

    function registerFocusTrap(container, options) {
      var _options$initialFocus;
      if (options === void 0) {
        options = {};
      }
      var initialFocus =
        (_options$initialFocus = options.initialFocus) != null
          ? _options$initialFocus
          : "firstFocusable";
      var doc = container.ownerDocument;
      var deepActive = require("Lexical").getActiveElementDeep(doc);
      var previouslyFocused = require("Lexical").isHTMLElement(deepActive)
        ? deepActive
        : null;
      if (initialFocus === "container" && container.hasAttribute("tabindex")) {
        container.focus();
      } else if (
        !focusFirstThatTakesFocus(doc, getFocusableElements(container), true) &&
        container.hasAttribute("tabindex")
      ) {
        container.focus();
      }

      var keydownHandler = function keydownHandler(event) {
        if (event.key !== "Tab") {
          return;
        }
        event.preventDefault();
        var currentFocusable = getFocusableElements(container);
        var active = require("Lexical").getActiveElementDeep(doc);
        var activeIndex =
          require("Lexical").isHTMLElement(active) &&
          containsComposed(container, active)
            ? currentFocusable.indexOf(active)
            : -1;

        var others =
          activeIndex === -1
            ? currentFocusable
            : [].concat(
                Array.from(currentFocusable.slice(activeIndex + 1)),
                Array.from(currentFocusable.slice(0, activeIndex)),
              );
        focusFirstThatTakesFocus(
          doc,
          event.shiftKey ? others.reverse() : others,
          false,
        );
      };

      var focusinHandler = function focusinHandler(event) {
        var target = require("Lexical").getComposedEventTarget(event);
        if (
          !require("Lexical").isHTMLElement(target) ||
          containsComposed(container, target)
        ) {
          return;
        }
        if (options.allowOutside != null && options.allowOutside(target)) {
          return;
        }
        if (
          !focusFirstThatTakesFocus(
            doc,
            getFocusableElements(container),
            true,
          ) &&
          container.hasAttribute("tabindex")
        ) {
          container.focus();
        }
      };
      return require("Lexical").mergeRegister(
        function () {
          if (
            previouslyFocused !== null &&
            typeof previouslyFocused.focus === "function" &&
            containsComposed(doc, previouslyFocused)
          ) {
            previouslyFocused.focus();
          }
        },
        require("Lexical").registerEventListener(
          container,
          "keydown",
          keydownHandler,
        ),
        require("Lexical").registerEventListener(
          doc,
          "focusin",
          focusinHandler,
        ),
      );
    }
    var DEFAULT_ROVING_SELECTOR = ":scope > button:not([disabled])";

    function registerRovingTabIndex(container, options) {
      var _options$orientation, _options$itemSelector;
      if (options === void 0) {
        options = {};
      }
      var orientation =
        (_options$orientation = options.orientation) != null
          ? _options$orientation
          : "horizontal";
      var selector =
        (_options$itemSelector = options.itemSelector) != null
          ? _options$itemSelector
          : DEFAULT_ROVING_SELECTOR;
      var getItems = function getItems() {
        return Array.from(container.querySelectorAll(selector));
      };
      var applyTabIndex = function applyTabIndex(items, activeIndex) {
        items.forEach(function (item, i) {
          item.tabIndex = i === activeIndex ? 0 : -1;
        });
      };

      var getActiveItemIndex = function getActiveItemIndex(items) {
        var active = require("Lexical").getActiveElementDeep(
          container.ownerDocument,
        );
        if (!require("Lexical").isHTMLElement(active)) {
          return -1;
        }
        return items.findIndex(function (item) {
          return item === active || containsComposed(item, active);
        });
      };
      var init = function init() {
        var items = getItems();
        if (items.length === 0) {
          return;
        }
        var activeIdx = getActiveItemIndex(items);
        applyTabIndex(items, activeIdx >= 0 ? activeIdx : 0);
      };
      init();
      var handler = function handler(event) {
        var items = getItems();
        if (items.length === 0) {
          return;
        }
        var currentIdx = getActiveItemIndex(items);
        if (currentIdx < 0) {
          if (
            event.key === "ArrowRight" ||
            event.key === "ArrowDown" ||
            event.key === "ArrowLeft" ||
            event.key === "ArrowUp" ||
            event.key === "Home" ||
            event.key === "End"
          ) {
            event.preventDefault();
            applyTabIndex(items, 0);
            items[0].focus();
          }
          return;
        }
        var horizontal = orientation === "horizontal" || orientation === "both";
        var vertical = orientation === "vertical" || orientation === "both";
        var nextIdx = currentIdx;
        switch (event.key) {
          case "ArrowRight":
            if (!horizontal) {
              return;
            }
            nextIdx = currentIdx + 1;
            break;
          case "ArrowLeft":
            if (!horizontal) {
              return;
            }
            nextIdx = currentIdx - 1;
            break;
          case "ArrowDown":
            if (!vertical) {
              return;
            }
            nextIdx = currentIdx + 1;
            break;
          case "ArrowUp":
            if (!vertical) {
              return;
            }
            nextIdx = currentIdx - 1;
            break;
          case "Home":
            nextIdx = 0;
            break;
          case "End":
            nextIdx = items.length - 1;
            break;
          default:
            return;
        }
        event.preventDefault();

        nextIdx = (nextIdx + items.length) % items.length;
        applyTabIndex(items, nextIdx);
        items[nextIdx].focus();
      };
      return require("Lexical").mergeRegister(
        require("Lexical").registerEventListener(container, "keydown", handler),
        function () {
          var items = getItems();
          items.forEach(function (item) {
            item.tabIndex = 0;
          });
        },
      );
    }
    var DEFAULT_TOOLBAR_FOCUSABLE_SELECTOR =
      ':scope > button:not([disabled]), :scope > [tabindex="0"]';

    function registerFocusManager(editor, toolbar, options) {
      var _options$toolbarItemS;
      if (options === void 0) {
        options = {};
      }
      var selector =
        (_options$toolbarItemS = options.toolbarItemSelector) != null
          ? _options$toolbarItemS
          : DEFAULT_TOOLBAR_FOCUSABLE_SELECTOR;
      var handler = function handler(event) {
        if (event.key !== "Escape") {
          return;
        }
        var target = require("Lexical").getComposedEventTarget(event);
        if (require("Lexical").isHTMLElement(target)) {
          var items = toolbar.querySelectorAll(selector);
          var isRovingItem = false;
          for (var item of items) {
            if (item === target || containsComposed(item, target)) {
              isRovingItem = true;
              break;
            }
          }
          if (!isRovingItem) {
            return;
          }
        }
        var rootElement = editor.getRootElement();
        if (rootElement === null) {
          return;
        }
        event.preventDefault();

        event.stopPropagation();

        editor.focus();
        rootElement.focus();
      };
      return require("Lexical").mergeRegister(
        editor.registerCommand(
          require("Lexical").KEY_DOWN_COMMAND,
          function (event) {
            var _toolbar$querySelecto;
            if (!event.altKey || event.key !== "F10") {
              return false;
            }
            var firstItem =
              (_toolbar$querySelecto =
                toolbar.querySelector('[tabindex="0"]')) != null
                ? _toolbar$querySelecto
                : toolbar.querySelector(selector);
            if (firstItem === null) {
              return false;
            }
            event.preventDefault();
            firstItem.focus();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        require("Lexical").registerEventListener(toolbar, "keydown", handler),
      );
    }

    var AriaLiveRegionExtension = {
      build: function build(_editor, config, state) {
        var message = state.getInitResult();
        return babelHelpers["extends"](
          {},
          require("LexicalExtensionNamedSignals").namedSignals(config),
          {
            announce: function announce(text) {
              message.value = text === message.peek() ? text + "\u200B" : text;
            },
          },
        );
      },
      config: {
        owner: null,
        politeness: "polite",
      },
      dependencies: [
        require("LexicalExtensionRootElementExtension").RootElementExtension,
      ],

      init: function init() {
        return require("LexicalExtensionSignals").signal("");
      },
      name: "@lexical/a11y/AriaLiveRegion",
      register: function register(_editor, _config, state) {
        var _require_LexicalExtensionSignals;
        var message = state.getInitResult();
        var _state$getOutput = state.getOutput(),
          owner = _state$getOutput.owner,
          politeness = _state$getOutput.politeness;
        var rootElement = state.getDependency(
          require("LexicalExtensionRootElementExtension").RootElementExtension,
        ).output;
        var region =
          (_require_LexicalExtensionSignals = require("LexicalExtensionSignals")).signal(
            null,
          );
        return require("Lexical").mergeRegister(
          _require_LexicalExtensionSignals.effect(function () {
            var ownerEl = owner.value;
            var root = ownerEl ? null : rootElement.value;
            var host =
              ownerEl != null ? ownerEl : root ? root.ownerDocument.body : null;
            if (!host) {
              return undefined;
            }
            var el = createLiveRegion(host);
            region.value = el;
            return function () {
              el.remove();
              region.value = null;
            };
          }),

          _require_LexicalExtensionSignals.effect(function () {
            var el = region.value;
            if (el) {
              el.setAttribute("aria-live", politeness.value);
            }
          }),

          _require_LexicalExtensionSignals.effect(function () {
            var text = message.value;
            var el = region.peek();
            if (el) {
              el.textContent = text;
            }
          }),
        );
      },
    };

    var HistoryAnnounceExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: false,
        redone: "Redone",
        undone: "Undone",
      },
      dependencies: [AriaLiveRegionExtension],
      name: "@lexical/a11y/HistoryAnnounce",
      register: function register(editor, _config, state) {
        var _state$getOutput2 = state.getOutput(),
          disabled = _state$getOutput2.disabled,
          redone = _state$getOutput2.redone,
          undone = _state$getOutput2.undone;
        var announce = state.getDependency(AriaLiveRegionExtension).output
          .announce;

        return require("LexicalExtensionSignals").effect(function () {
          return disabled.value
            ? undefined
            : require("Lexical").mergeRegister(
                editor.registerCommand(
                  require("Lexical").UNDO_COMMAND,
                  function () {
                    announce(undone.peek());
                    return false;
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
                editor.registerCommand(
                  require("Lexical").REDO_COMMAND,
                  function () {
                    announce(redone.peek());
                    return false;
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
              );
        });
      },
    };

    var EditorModeAnnounceExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: false,
        editable: "Editor is editable",
        readOnly: "Editor is read-only",
      },
      dependencies: [AriaLiveRegionExtension],
      name: "@lexical/a11y/EditorModeAnnounce",
      register: function register(editor, _config, state) {
        var _state$getOutput3 = state.getOutput(),
          disabled = _state$getOutput3.disabled,
          editable = _state$getOutput3.editable,
          readOnly = _state$getOutput3.readOnly;
        var announce = state.getDependency(AriaLiveRegionExtension).output
          .announce;

        return require("LexicalExtensionSignals").effect(function () {
          return disabled.value
            ? undefined
            : editor.registerEditableListener(function (isEditable) {
                announce(isEditable ? editable.peek() : readOnly.peek());
              });
        });
      },
    };

    var FocusTrapExtension = {
      build: function build() {
        return require("Lexical").createRefCountedRegistry(registerFocusTrap);
      },
      name: "@lexical/a11y/FocusTrap",
      register: function register(_editor, _config, state) {
        return function () {
          return state.getOutput().dispose();
        };
      },
    };

    var RovingTabIndexExtension = {
      build: function build() {
        return require("Lexical").createRefCountedRegistry(
          registerRovingTabIndex,
        );
      },
      name: "@lexical/a11y/RovingTabIndex",
      register: function register(_editor, _config, state) {
        return function () {
          return state.getOutput().dispose();
        };
      },
    };

    var FocusManagerExtension = {
      build: function build(editor) {
        return require("Lexical").createRefCountedRegistry(
          function (toolbar, options) {
            return registerFocusManager(editor, toolbar, options);
          },
        );
      },
      name: "@lexical/a11y/FocusManager",
      register: function register(_editor, _config, state) {
        return function () {
          return state.getOutput().dispose();
        };
      },
    };

    exports.AriaLiveRegionExtension = AriaLiveRegionExtension;
    exports.EditorModeAnnounceExtension = EditorModeAnnounceExtension;
    exports.FocusManagerExtension = FocusManagerExtension;
    exports.FocusTrapExtension = FocusTrapExtension;
    exports.HistoryAnnounceExtension = HistoryAnnounceExtension;
    exports.RovingTabIndexExtension = RovingTabIndexExtension;
  },
  null,
);
