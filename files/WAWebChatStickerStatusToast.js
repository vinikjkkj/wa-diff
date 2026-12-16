__d(
  "WAWebChatStickerStatusToast",
  ["fbt", "WDSToastImperativeHost"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      o("WDSToastImperativeHost").showWDSToast({
        testid: "toast-body",
        align: "start",
        type: "error",
        message: s._(/*BTDS*/ ""),
      });
    }
    l.showChatStickerStatusFailedToast = e;
  },
  226,
);
