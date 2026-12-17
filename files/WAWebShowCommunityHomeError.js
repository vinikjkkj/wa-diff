__d(
  "WAWebShowCommunityHomeError",
  ["fbt", "WDSToastImperativeHost"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      e.status === 403
        ? o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: s._(/*BTDS*/ ""),
          })
        : e.status === 404 &&
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: s._(/*BTDS*/ ""),
          });
    }
    l.showCommunityHomeError = e;
  },
  226,
);
