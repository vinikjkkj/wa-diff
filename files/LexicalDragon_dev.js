__d(
  "LexicalDragon.dev",
  [
    "Lexical",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalExtensionWatchedSignal",
  ],
  function $module_LexicalDragon_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var TEXT_FORMAT_BY_EXEC_COMMAND = {
      bold: "bold",
      italic: "italic",
      strikeThrough: "strikethrough",
      subscript: "subscript",
      superscript: "superscript",
      underline: "underline",
    };
    var WINDOW_STATE_KEY = Symbol["for"]("@lexical/dragon/WindowState");
    function getOrCreateWindowState(targetWindow) {
      var state = targetWindow[WINDOW_STATE_KEY];
      if (state === undefined) {
        state = {
          dispose: function dispose() {},
          editors: new Map(),
          installs: new Set(),
        };
        targetWindow[WINDOW_STATE_KEY] = state;
      }
      return state;
    }
    function defaultWindow() {
      return typeof window !== "undefined" ? window : undefined;
    }

    function installDragonSupport(targetWindow) {
      if (targetWindow === void 0) {
        targetWindow = defaultWindow();
      }
      return targetWindow
        ? addInstall(
            targetWindow,
            Symbol("@lexical/dragon/globalInstall"),
            undefined,
          )
        : function () {};
    }
    function addInstall(targetWindow, installKey, editor) {
      var state = getOrCreateWindowState(targetWindow);
      if (state.installs.size === 0) {
        var boundHandleMessage = handleMessage.bind(targetWindow);
        targetWindow.addEventListener("message", boundHandleMessage, true);
        state.dispose = function () {
          targetWindow.removeEventListener("message", boundHandleMessage, true);
        };
      }
      state.installs.add(installKey);
      if (editor) {
        var installSet = state.editors.get(editor) || new Set();
        installSet.add(installKey);
        state.editors.set(editor, installSet);
      }
      return removeInstall.bind(null, targetWindow, state, installKey, editor);
    }
    function removeInstall(targetWindow, state, installKey, editor) {
      if (editor) {
        var installSet = state.editors.get(editor);
        if (
          installSet &&
          installSet["delete"](installKey) &&
          installSet.size === 0
        ) {
          state.editors["delete"](editor);
        }
      }
      if (state.installs["delete"](installKey) && state.installs.size === 0) {
        state.dispose();
        delete targetWindow[WINDOW_STATE_KEY];
      }
    }
    function getDefaultView(el) {
      return el && el.ownerDocument.defaultView;
    }
    function registerDragonSupport(editor) {
      var windowSignal = require("LexicalExtensionWatchedSignal").watchedSignal(
        function () {
          return getDefaultView(editor.getRootElement());
        },
        function (self) {
          return editor.registerRootListener(function (rootElement) {
            self.value = getDefaultView(rootElement);
          });
        },
      );
      return require("LexicalExtensionSignals").effect(function () {
        var targetWindow = windowSignal.value;
        if (targetWindow) {
          return addInstall(
            targetWindow,
            Symbol("@lexical/dragon/editorInstall"),
            editor,
          );
        }
      });
    }
    function getFocusedEditor(targetWindow) {
      var state = targetWindow[WINDOW_STATE_KEY];
      if (state === undefined) {
        return null;
      }
      var activeEditor = require("Lexical").getEditorPropertyFromDOMNode(
        require("Lexical").getActiveElementDeep(targetWindow.document),
      );
      return require("Lexical").isLexicalEditor(activeEditor) &&
        state.editors.has(activeEditor)
        ? activeEditor
        : null;
    }
    function handleMessage(event) {
      var targetWindow = this;
      if (event.origin !== targetWindow.location.origin) {
        return;
      }
      var editor = getFocusedEditor(targetWindow);
      if (editor === null) {
        return;
      }
      var data = event.data;
      if (typeof data === "string") {
        var parsedData;
        try {
          parsedData = JSON.parse(data);
        } catch (_e) {
          return;
        }
        if (
          parsedData &&
          parsedData.protocol === "nuanria_messaging" &&
          parsedData.type === "request"
        ) {
          var payload = parsedData.payload;
          if (payload && payload.functionId === "makeChanges") {
            var args = payload.args;
            if (Array.isArray(args)) {
              var elementStart = args[0],
                elementLength = args[1],
                text = args[2],
                selStart = args[3],
                selLength = args[4],
                formatCommand = args[5];
              if (
                ![elementStart, elementLength, selStart, selLength].every(
                  Number.isFinite,
                ) ||
                (typeof text !== "string" && text !== -1)
              ) {
                return;
              }
              editor.update(function () {
                var selection = require("Lexical").$getSelection();
                if (require("Lexical").$isRangeSelection(selection)) {
                  var anchor = selection.anchor;
                  var anchorNode = anchor.getNode();
                  var setSelStart = 0;
                  var setSelEnd = 0;
                  if (require("Lexical").$isTextNode(anchorNode)) {
                    if (elementStart >= 0 && elementLength >= 0) {
                      setSelStart = elementStart;
                      setSelEnd = elementStart + elementLength;

                      selection.setTextNodeRange(
                        anchorNode,
                        setSelStart,
                        anchorNode,
                        setSelEnd,
                      );
                    }
                  }

                  if (
                    typeof text === "string" &&
                    (setSelStart !== setSelEnd || text !== "")
                  ) {
                    selection.insertRawText(text);
                    anchorNode = anchor.getNode();
                  }
                  if (require("Lexical").$isTextNode(anchorNode)) {
                    var anchorNodeTextLength = anchorNode.getTextContentSize();

                    setSelStart = Math.min(
                      Math.max(selStart, 0),
                      anchorNodeTextLength,
                    );
                    setSelEnd =
                      selStart < 0 || selLength < 0
                        ? setSelStart
                        : Math.min(selStart + selLength, anchorNodeTextLength);
                    selection.setTextNodeRange(
                      anchorNode,
                      setSelStart,
                      anchorNode,
                      setSelEnd,
                    );
                  }

                  if (
                    typeof formatCommand === "string" &&
                    selLength > 0 &&
                    !selection.isCollapsed()
                  ) {
                    var format = TEXT_FORMAT_BY_EXEC_COMMAND[formatCommand];
                    if (format !== undefined) {
                      selection.formatText(format);
                    }
                  }

                  event.stopImmediatePropagation();
                }
              });
            }
          }
        }
      }
    }

    var DragonExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: typeof window === "undefined",
      },
      name: "LexicalDragon",
      register: function register(editor, config, state) {
        return require("LexicalExtensionSignals").effect(function () {
          return state.getOutput().disabled.value
            ? undefined
            : registerDragonSupport(editor);
        });
      },
    };

    exports.DragonExtension = DragonExtension;
    exports.installDragonSupport = installDragonSupport;
    exports.registerDragonSupport = registerDragonSupport;
  },
  null,
);
