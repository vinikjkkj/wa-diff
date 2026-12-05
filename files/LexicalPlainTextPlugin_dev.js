__d(
  "LexicalPlainTextPlugin.dev",
  [
    "Lexical",
    "LexicalComposerContext",
    "LexicalDragon",
    "LexicalExtensionLexicalBuilder",
    "LexicalPlainText",
    "LexicalReactProviderExtension",
    "LexicalText",
    "ReactDOM",
    "react",
    "useLexicalEditable",
  ],
  function $module_LexicalPlainTextPlugin_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_closure_react;

    var react =
      _require_closure_react || (_require_closure_react = require("react"));

    var jsxRuntime = _require_closure_react;

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function useRootElement(editor) {
      var _react$useMemo = react.useMemo(
          function () {
            return [
              editor.registerRootListener.bind(editor),
              editor.getRootElement.bind(editor),
            ];
          },
          [editor],
        ),
        subscribe = _react$useMemo[0],
        getSnapshot = _react$useMemo[1];
      return react.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    }

    function useReactDecorators(editor, ErrorBoundary) {
      var _react$useMemo2 = react.useMemo(
          function () {
            return [
              function (cb) {
                return editor.registerDecoratorListener(cb);
              },
              function () {
                return editor.getDecorators();
              },
            ];
          },
          [editor],
        ),
        subscribe = _react$useMemo2[0],
        getSnapshot = _react$useMemo2[1];
      var decorators = react.useSyncExternalStore(
        subscribe,
        getSnapshot,
        getSnapshot,
      );
      var rootElement = useRootElement(editor);

      return react.useMemo(
        function () {
          var onError = function onError(e) {
            return editor._onError(e);
          };
          var decoratedPortals = [];
          for (var nodeKey in decorators) {
            var element = editor.getElementByKey(nodeKey);
            if (element !== null) {
              var reactDecorator = jsxRuntime.jsx(ErrorBoundary, {
                onError: onError,
                children: jsxRuntime.jsx(react.Suspense, {
                  fallback: null,
                  children: decorators[nodeKey],
                }),
              });
              decoratedPortals.push(
                require("ReactDOM").createPortal(
                  reactDecorator,
                  element,
                  nodeKey,
                ),
              );
            }
          }
          return decoratedPortals;
        },
        [ErrorBoundary, decorators, editor, rootElement],
      );
    }

    function isUsingReactExtension(editor) {
      var builder =
        require("LexicalExtensionLexicalBuilder").LexicalBuilder.maybeFromEditor(
          editor,
        );
      if (
        builder &&
        builder.hasExtensionByName(
          require("LexicalReactProviderExtension").ReactProviderExtension.name,
        )
      ) {
        for (var name of ["LexicalPlainText", "LexicalRichText"]) {
          if (!!builder.hasExtensionByName(name)) {
            formatDevErrorMessage(
              "LexicalBuilder: @lexical/react legacy text plugins conflict with the " +
                name +
                " extension. Remove the legacy <RichTextPlugin/> or <PlainTextPlugin/> component.",
            );
          }
        }
        return true;
      }
      return false;
    }
    function Decorators(_ref) {
      var editor = _ref.editor,
        ErrorBoundary = _ref.ErrorBoundary;
      return useReactDecorators(editor, ErrorBoundary);
    }

    function LegacyDecorators(_ref2) {
      var editor = _ref2.editor,
        ErrorBoundary = _ref2.ErrorBoundary;
      return isUsingReactExtension(editor)
        ? null
        : jsxRuntime.jsx(Decorators, {
            editor: editor,
            ErrorBoundary: ErrorBoundary,
          });
    }

    var useLayoutEffectImpl = require("Lexical").CAN_USE_DOM
      ? react.useLayoutEffect
      : react.useEffect;

    function canShowPlaceholderFromCurrentEditorState(editor) {
      var currentCanShowPlaceholder = editor.read(
        "latest",
        require("LexicalText").$canShowPlaceholderCurry(editor.isComposing()),
      );
      return currentCanShowPlaceholder;
    }
    function useCanShowPlaceholder(editor) {
      var _react$useState = react.useState(function () {
          return canShowPlaceholderFromCurrentEditorState(editor);
        }),
        canShowPlaceholder = _react$useState[0],
        setCanShowPlaceholder = _react$useState[1];
      useLayoutEffectImpl(
        function () {
          function resetCanShowPlaceholder() {
            var currentCanShowPlaceholder =
              canShowPlaceholderFromCurrentEditorState(editor);
            setCanShowPlaceholder(currentCanShowPlaceholder);
          }
          resetCanShowPlaceholder();
          return require("Lexical").mergeRegister(
            editor.registerUpdateListener(function () {
              resetCanShowPlaceholder();
            }),
            editor.registerEditableListener(function () {
              resetCanShowPlaceholder();
            }),
          );
        },
        [editor],
      );
      return canShowPlaceholder;
    }

    function usePlainTextSetup(editor) {
      useLayoutEffectImpl(
        function () {
          return require("Lexical").mergeRegister(
            require("LexicalPlainText").registerPlainText(editor),
            require("LexicalDragon").registerDragonSupport(editor),
          );
        },
        [editor],
      );
    }

    function PlainTextPlugin(_ref3) {
      var contentEditable = _ref3.contentEditable,
        _ref3$placeholder = _ref3.placeholder,
        placeholder = _ref3$placeholder === void 0 ? null : _ref3$placeholder,
        ErrorBoundary = _ref3.ErrorBoundary;
      var _LexicalComposerConte =
          require("LexicalComposerContext").useLexicalComposerContext(),
        editor = _LexicalComposerConte[0];
      usePlainTextSetup(editor);
      return jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          contentEditable,
          jsxRuntime.jsx(Placeholder, {
            content: placeholder,
          }),
          jsxRuntime.jsx(LegacyDecorators, {
            editor: editor,
            ErrorBoundary: ErrorBoundary,
          }),
        ],
      });
    }

    function Placeholder(_ref4) {
      var content = _ref4.content;
      var _LexicalComposerConte2 =
          require("LexicalComposerContext").useLexicalComposerContext(),
        editor = _LexicalComposerConte2[0];
      var showPlaceholder = useCanShowPlaceholder(editor);
      var editable = require("useLexicalEditable").useLexicalEditable();
      if (!showPlaceholder) {
        return null;
      }
      if (typeof content === "function") {
        return content(editable);
      } else {
        return content;
      }
    }

    exports.PlainTextPlugin = PlainTextPlugin;
  },
  null,
);
