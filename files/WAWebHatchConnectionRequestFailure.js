__d(
  "WAWebHatchConnectionRequestFailure",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.kind === "refused" &&
        e.outcome === "invalid"
        ? "invalid"
        : "failed";
    }
    function u(e) {
      return e === "invalid"
        ? s._(/*BTDS*/ "")
        : e === "failed"
          ? s._(/*BTDS*/ "")
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.hatchConnectionRequestFailure = e),
      (l.hatchConnectionRequestFailureText = u));
  },
  226,
);
