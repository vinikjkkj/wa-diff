__d(
  "WAWebGroupAdminDecisionDialog",
  ["WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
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
    l.openDecisionDialog = e;
  },
  98,
);
