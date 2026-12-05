__d(
  "LexicalContentEditable.dev",
  ["Lexical", "LexicalComposerContext", "LexicalText", "react"],
  function $module_LexicalContentEditable_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _excluded = [
        "editor",
        "ariaActiveDescendant",
        "ariaAutoComplete",
        "ariaControls",
        "ariaDescribedBy",
        "ariaErrorMessage",
        "ariaExpanded",
        "ariaInvalid",
        "ariaLabel",
        "ariaLabelledBy",
        "ariaMultiline",
        "ariaOwns",
        "ariaRequired",
        "autoCapitalize",
        "className",
        "id",
        "role",
        "spellCheck",
        "style",
        "tabIndex",
        "data-testid",
      ],
      _excluded2 = ["placeholder"];
    var _require_closure_react;

    var react =
      _require_closure_react || (_require_closure_react = require("react"));

    var jsxRuntime = _require_closure_react;

    function mergeRefs() {
      for (
        var _len = arguments.length, refs = new Array(_len), _key = 0;
        _key < _len;
        _key++
      ) {
        refs[_key] = arguments[_key];
      }
      return function (value) {
        for (var ref of refs) {
          if (typeof ref === "function") {
            ref(value);
          } else if (ref != null) {
            ref.current = value;
          }
        }
      };
    }

    var useLayoutEffectImpl = require("Lexical").CAN_USE_DOM
      ? react.useLayoutEffect
      : react.useEffect;

    function ContentEditableElementImpl(
      _ref,

      ref,
    ) {
      var editor = _ref.editor,
        ariaActiveDescendant = _ref.ariaActiveDescendant,
        ariaAutoComplete = _ref.ariaAutoComplete,
        ariaControls = _ref.ariaControls,
        ariaDescribedBy = _ref.ariaDescribedBy,
        ariaErrorMessage = _ref.ariaErrorMessage,
        ariaExpanded = _ref.ariaExpanded,
        ariaInvalid = _ref.ariaInvalid,
        ariaLabel = _ref.ariaLabel,
        ariaLabelledBy = _ref.ariaLabelledBy,
        ariaMultiline = _ref.ariaMultiline,
        ariaOwns = _ref.ariaOwns,
        ariaRequired = _ref.ariaRequired,
        autoCapitalize = _ref.autoCapitalize,
        className = _ref.className,
        id = _ref.id,
        role = _ref.role,
        _ref$spellCheck = _ref.spellCheck,
        spellCheck = _ref$spellCheck === void 0 ? true : _ref$spellCheck,
        style = _ref.style,
        tabIndex = _ref.tabIndex,
        testid = _ref["data-testid"],
        rest = babelHelpers.objectWithoutPropertiesLoose(_ref, _excluded);
      var _react$useState = react.useState(editor.isEditable()),
        isEditable = _react$useState[0],
        setEditable = _react$useState[1];
      var handleRef = react.useCallback(
        function (rootElement) {
          if (
            rootElement &&
            rootElement.ownerDocument &&
            rootElement.ownerDocument.defaultView
          ) {
            editor.setRootElement(rootElement);
          } else {
            editor.setRootElement(null);
          }
        },
        [editor],
      );
      var mergedRefs = react.useMemo(
        function () {
          return mergeRefs(ref, handleRef);
        },
        [handleRef, ref],
      );
      useLayoutEffectImpl(
        function () {
          setEditable(editor.isEditable());
          return editor.registerEditableListener(function (currentIsEditable) {
            setEditable(currentIsEditable);
          });
        },
        [editor],
      );

      var elementProps = babelHelpers["extends"](
        {
          "aria-activedescendant": isEditable
            ? ariaActiveDescendant
            : undefined,
          "aria-autocomplete": isEditable ? ariaAutoComplete : "none",
          "aria-controls": isEditable ? ariaControls : undefined,
          "aria-describedby": ariaDescribedBy,
        },
        ariaErrorMessage != null
          ? {
              "aria-errormessage": ariaErrorMessage,
            }
          : {},
        {
          "aria-expanded":
            role === "combobox"
              ? ariaExpanded != null
                ? ariaExpanded
                : false
              : undefined,
        },
        ariaInvalid != null
          ? {
              "aria-invalid": ariaInvalid,
            }
          : {},
        {
          "aria-label": ariaLabel,
          "aria-labelledby": ariaLabelledBy,
          "aria-multiline": ariaMultiline,
          "aria-owns": isEditable ? ariaOwns : undefined,
          "aria-readonly": isEditable ? undefined : true,
          "aria-required": ariaRequired,
        },
        rest,
      );

      var hasAccessibleName = [
        elementProps["aria-label"],
        elementProps["aria-labelledby"],
        elementProps.title,
      ].some(function (value) {
        return typeof value === "string" && value.trim() !== "";
      });
      var resolvedRole =
        role === undefined
          ? isEditable || hasAccessibleName
            ? "textbox"
            : undefined
          : role;

      if (resolvedRole == null) {
        elementProps["aria-activedescendant"] = undefined;
        elementProps["aria-autocomplete"] = undefined;
        elementProps["aria-expanded"] = undefined;
        elementProps["aria-multiline"] = undefined;
        elementProps["aria-placeholder"] = undefined;
        elementProps["aria-readonly"] = undefined;
        elementProps["aria-required"] = undefined;
      }
      return jsxRuntime.jsx(
        "div",
        babelHelpers["extends"](
          {
            autoCapitalize: autoCapitalize,
            className: className,
            contentEditable: isEditable,
            "data-testid": testid,
            id: id,
            ref: mergedRefs,
            role: resolvedRole,
            spellCheck: spellCheck,
            style: style,
            tabIndex: tabIndex != null ? tabIndex : isEditable ? undefined : -1,
          },
          elementProps,
        ),
      );
    }

    var ContentEditableElement = react.forwardRef(ContentEditableElementImpl);

    function canShowPlaceholderFromCurrentEditorState(editor) {
      var currentCanShowPlaceholder = editor.read(
        "latest",
        require("LexicalText").$canShowPlaceholderCurry(editor.isComposing()),
      );
      return currentCanShowPlaceholder;
    }
    function useCanShowPlaceholder(editor) {
      var _react$useState2 = react.useState(function () {
          return canShowPlaceholderFromCurrentEditorState(editor);
        }),
        canShowPlaceholder = _react$useState2[0],
        setCanShowPlaceholder = _react$useState2[1];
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

    var ContentEditable = react.forwardRef(ContentEditableImpl);
    function ContentEditableImpl(props, ref) {
      var placeholder = props.placeholder,
        rest = babelHelpers.objectWithoutPropertiesLoose(props, _excluded2);
      var _LexicalComposerConte =
          require("LexicalComposerContext").useLexicalComposerContext(),
        editor = _LexicalComposerConte[0];
      return jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          jsxRuntime.jsx(
            ContentEditableElement,
            babelHelpers["extends"](
              {
                editor: editor,
              },
              rest,
              {
                ref: ref,
              },
            ),
          ),
          placeholder != null &&
            jsxRuntime.jsx(Placeholder, {
              editor: editor,
              content: placeholder,
            }),
        ],
      });
    }
    function Placeholder(_ref2) {
      var content = _ref2.content,
        editor = _ref2.editor;
      var showPlaceholder = useCanShowPlaceholder(editor);
      var _react$useState3 = react.useState(editor.isEditable()),
        isEditable = _react$useState3[0],
        setEditable = _react$useState3[1];
      useLayoutEffectImpl(
        function () {
          setEditable(editor.isEditable());
          return editor.registerEditableListener(function (currentIsEditable) {
            setEditable(currentIsEditable);
          });
        },
        [editor],
      );
      if (!showPlaceholder) {
        return null;
      }
      var placeholder = null;
      if (typeof content === "function") {
        placeholder = content(isEditable);
      } else if (content !== null) {
        placeholder = content;
      }
      if (placeholder === null) {
        return null;
      }
      return jsxRuntime.jsx("div", {
        "aria-hidden": true,
        children: placeholder,
      });
    }

    exports.ContentEditable = ContentEditable;
    exports.ContentEditableElement = ContentEditableElement;
  },
  null,
);
