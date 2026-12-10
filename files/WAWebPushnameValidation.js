__d(
  "WAWebPushnameValidation",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = /[\u2714\u2705\u2611]/;
    function u(t) {
      var n = t.trim();
      return n === ""
        ? "empty"
        : e.test(n)
          ? "checkmark_emoji"
          : n.startsWith("@")
            ? "leading_at"
            : null;
    }
    function c(e) {
      return e === "empty"
        ? s._(/*BTDS*/ "")
        : e === "checkmark_emoji"
          ? s._(/*BTDS*/ "")
          : e === "leading_at"
            ? s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.getPushnameError = u), (l.getPushnameErrorMessage = c));
  },
  226,
);
