__d(
  "applyRecompositionTabSelections",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      switch (t) {
        case "VERTICAL":
        case "FULLSCREEN_VERTICAL":
          return babelHelpers.extends({}, e, { vertical: n });
        case "SQUARE":
          return babelHelpers.extends({}, e, { square: n });
        case "HORIZONTAL":
          return babelHelpers.extends({}, e, { horizontal: n });
        default:
          return e;
      }
    }
    function s(e, t) {
      switch (t) {
        case "VERTICAL":
        case "FULLSCREEN_VERTICAL":
          return e.vertical;
        case "SQUARE":
          return e.square;
        case "HORIZONTAL":
          return e.horizontal;
        default:
          return null;
      }
    }
    function u(t, n, r, o) {
      var a = t;
      for (var i of Object.keys(n)) {
        var l,
          u = n[i];
        if (
          u === "adjusted" &&
          ((l = r.get(i)) == null ? void 0 : l.status) === "success"
        )
          a = e(a, i, "recomposition_model");
        else if (u === "cropped" && s(a, i) === "recomposition_model") {
          var c,
            d = (c = o[i]) != null ? c : null;
          a = e(a, i, d);
        }
      }
      return a;
    }
    l.default = u;
  },
  98,
);
