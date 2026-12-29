__d(
  "createBrandGradientSelector",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.styles.color.brandGradientStyles;
      return function (n) {
        var e = n.context,
          r = n.gradient;
        return e === "container"
          ? t[r + "Container"]
          : e === "control" || e === "rounded"
            ? t[r + "Control"]
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
      };
    }
    i.createBrandGradientSelector = e;
  },
  66,
);
