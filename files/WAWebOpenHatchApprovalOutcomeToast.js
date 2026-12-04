__d(
  "WAWebOpenHatchApprovalOutcomeToast",
  ["fbt", "WAWebToast.react", "WAWebToastManager", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "hatch_approval_outcome_";
    function d(e) {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { id: "" + c + e, msg: e }),
      );
    }
    function m(e) {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, {
          id: "" + c + (e != null ? e : ""),
          msg: e != null ? e : s._(/*BTDS*/ ""),
        }),
      );
    }
    ((l.openHatchApprovalOutcomeToast = d),
      (l.openHatchApprovalAlreadyResolvedToast = m));
  },
  226,
);
