__d(
  "MAIBAVariantPath",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e === "unknown"
        ? !0
        : e === "edit" ||
            e === "variant_from_recommended" ||
            e === "variant_from_web" ||
            e === "standalone"
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function l(t, n) {
      return n === "transport_failure" || e(t);
    }
    ((i.isMAIBAVariantTerminalClientOwned = e),
      (i.shouldLogClientVariantTerminal = l));
  },
  66,
);
