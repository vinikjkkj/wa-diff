__d(
  "WAWebGroupAdminDecisionDialog",
  ["WDSDialogBridge", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t) {
      var n = !1;
      o("WDSDialogBridge").openWDSDialogWithLifetime(
        e(function () {
          n = !0;
        }),
        function () {
          n || t();
        },
      );
    }
    l.openDecisionDialog = u;
  },
  98,
);
