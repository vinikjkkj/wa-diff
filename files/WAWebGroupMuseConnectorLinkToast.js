__d(
  "WAWebGroupMuseConnectorLinkToast",
  ["fbt", "WAWebToast.react", "WAWebToastManager", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { msg: d(e) }),
      );
    }
    function d(e) {
      return e === "not_offered"
        ? s._(/*BTDS*/ "")
        : e === "rate_limited"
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
    l.openGroupMuseConnectorLinkToast = c;
  },
  226,
);
