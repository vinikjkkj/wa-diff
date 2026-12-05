__d(
  "LexicalTreeView.dev",
  ["Lexical", "LexicalDevtoolsCore", "react"],
  function $module_LexicalTreeView_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_closure_react;

    var React =
      _require_closure_react || (_require_closure_react = require("react"));
    var jsxRuntime = _require_closure_react;

    function _interopNamespaceDefault(e) {
      var n = Object.create(null);
      if (e) {
        for (var k in e) {
          n[k] = e[k];
        }
      }
      n["default"] = e;
      return n;
    }

    var React__namespace = _interopNamespaceDefault(React);

    var useLayoutEffectImpl = require("Lexical").CAN_USE_DOM
      ? React.useLayoutEffect
      : React.useEffect;

    function TreeView(_ref) {
      var treeTypeButtonClassName = _ref.treeTypeButtonClassName,
        timeTravelButtonClassName = _ref.timeTravelButtonClassName,
        timeTravelPanelSliderClassName = _ref.timeTravelPanelSliderClassName,
        timeTravelPanelButtonClassName = _ref.timeTravelPanelButtonClassName,
        timeTravelPanelClassName = _ref.timeTravelPanelClassName,
        viewClassName = _ref.viewClassName,
        editor = _ref.editor,
        customPrintNode = _ref.customPrintNode;
      var treeElementRef = React__namespace.createRef();
      var _React$useState = React.useState(editor.getEditorState()),
        editorCurrentState = _React$useState[0],
        setEditorCurrentState = _React$useState[1];
      var commandsLog = require("LexicalDevtoolsCore").useLexicalCommandsLog(
        editor,
      );

      useLayoutEffectImpl(
        function () {
          setEditorCurrentState(editor.getEditorState());

          return require("Lexical").mergeRegister(
            editor.registerUpdateListener(function (_ref2) {
              var editorState = _ref2.editorState;
              setEditorCurrentState(editorState);
            }),
            editor.registerEditableListener(function () {
              setEditorCurrentState(editor.getEditorState());
            }),
          );
        },
        [editor],
      );
      React.useEffect(
        function () {
          var element = treeElementRef.current;
          if (element !== null) {
            element.__lexicalEditor = editor;
            return function () {
              element.__lexicalEditor = null;
            };
          }
        },
        [editor, treeElementRef],
      );
      var editableBeforeTimeTravel = React.useRef(true);
      var isTimeTraveling = React.useRef(false);
      React.useEffect(
        function () {
          return function () {
            if (isTimeTraveling.current) {
              editor.setEditable(editableBeforeTimeTravel.current);
              isTimeTraveling.current = false;
            }
          };
        },
        [editor],
      );

      var handleEditorReadOnly = function handleEditorReadOnly(isReadonly) {
        if (isReadonly) {
          if (!isTimeTraveling.current) {
            editableBeforeTimeTravel.current = editor.isEditable();
          }
          isTimeTraveling.current = true;
          editor.setEditable(false);
          return;
        }
        isTimeTraveling.current = false;
        editor.setEditable(editableBeforeTimeTravel.current);
      };
      return jsxRuntime.jsx(require("LexicalDevtoolsCore").TreeView, {
        treeTypeButtonClassName: treeTypeButtonClassName,
        timeTravelButtonClassName: timeTravelButtonClassName,
        timeTravelPanelSliderClassName: timeTravelPanelSliderClassName,
        timeTravelPanelButtonClassName: timeTravelPanelButtonClassName,
        viewClassName: viewClassName,
        timeTravelPanelClassName: timeTravelPanelClassName,
        setEditorReadOnly: handleEditorReadOnly,
        editorState: editorCurrentState,
        setEditorState: function setEditorState(state) {
          return editor.setEditorState(state);
        },
        generateContent: async function generateContent(exportDOM) {
          return require("LexicalDevtoolsCore").generateContent(
            editor,
            commandsLog,
            exportDOM,
            customPrintNode,
          );
        },
        ref: treeElementRef,
        commandsLog: commandsLog,
      });
    }

    exports.TreeView = TreeView;
  },
  null,
);
