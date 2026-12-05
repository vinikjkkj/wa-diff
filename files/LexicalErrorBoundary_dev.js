__d(
  "LexicalErrorBoundary.dev",
  ["react"],
  function $module_LexicalErrorBoundary_dev(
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
    var _ErrorBoundary = (function (_react$Component) {
      function ErrorBoundary() {
        var _this;
        for (
          var _len = arguments.length, args = new Array(_len), _key = 0;
          _key < _len;
          _key++
        ) {
          args[_key] = arguments[_key];
        }
        return (
          ((_this =
            _react$Component.call.apply(
              _react$Component,
              [this].concat(args),
            ) || this),
          (_this.state = {
            hasError: false,
          }),
          babelHelpers.assertThisInitialized(_this)) ||
          babelHelpers.assertThisInitialized(_this)
        );
      }
      babelHelpers.inheritsLoose(ErrorBoundary, _react$Component);
      ErrorBoundary.getDerivedStateFromError =
        function getDerivedStateFromError() {
          return {
            hasError: true,
          };
        };
      var _proto = ErrorBoundary.prototype;
      _proto.componentDidCatch = function componentDidCatch(error, info) {
        this.props.onError(
          error instanceof Error
            ? error
            : new Error(String(error), {
                cause: error,
              }),
          info,
        );
      };
      _proto.render = function render() {
        return this.state.hasError ? this.props.fallback : this.props.children;
      };
      return ErrorBoundary;
    })(react.Component);

    function LexicalErrorBoundary(_ref) {
      var children = _ref.children,
        fallback = _ref.fallback,
        onError = _ref.onError;
      return jsxRuntime.jsx(_ErrorBoundary, {
        fallback:
          fallback === undefined
            ? jsxRuntime.jsx("div", {
                style: {
                  border: "1px solid #f00",
                  color: "#f00",
                  padding: "8px",
                },
                children: "An error was thrown.",
              })
            : fallback,
        onError: onError,
        children: children,
      });
    }

    exports.LexicalErrorBoundary = LexicalErrorBoundary;
  },
  null,
);
