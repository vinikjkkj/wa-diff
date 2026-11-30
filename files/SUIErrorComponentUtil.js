__d(
  "SUIErrorComponentUtil",
  ["cx", "PositionEnum", "Tooltip", "joinClasses", "prop-types", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        errorMessage: r("prop-types").node,
        warningMessage: r("prop-types").node,
        errorTooltipPosition: r("PositionEnum").propType,
      },
      d = { errorTooltipPosition: "above" };
    function m(e) {
      return e.errorMessage ? "error" : e.warningMessage ? "warning" : "none";
    }
    function p(e) {
      return m(e) !== "none";
    }
    function _(e) {
      var t;
      return p(e)
        ? babelHelpers.extends(
            {},
            r("Tooltip").propsFor(
              (t = e.errorMessage) != null ? t : e.warningMessage,
              e.errorTooltipPosition,
            ),
            { "data-tooltip-alignh": "right" },
          )
        : Object.freeze({});
    }
    function f(e, t) {
      var n = m(e);
      if (n === "none") return null;
      var r = t.SUIError;
      return n === "error" ? r.error.borderColor : r.warning.borderColor;
    }
    function g(e, t, n) {
      var o = m(e);
      if (o === "none") return null;
      var a = t.SUIError,
        i = o === "error" ? a.error.icon : a.warning.icon;
      return u.cloneElement(i, { className: r("joinClasses")("_1vvf", n) });
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.propTypes = c),
      (l.defaultProps = d),
      (l.getErrorLevel = m),
      (l.hasError = p),
      (l.getErrorTooltipProps = _),
      (l.getErrorBorderColor = f),
      (l.getErrorIcon = g));
  },
  98,
);
