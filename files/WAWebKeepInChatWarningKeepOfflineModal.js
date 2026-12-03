__d(
  "WAWebKeepInChatWarningKeepOfflineModal",
  ["fbt", "WAWebFbtCommon", "WDSButtonGroup.react", "WDSDialog.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.dialog;
      return u.jsx(r("WDSDialog.react"), {
        closeButton: !1,
        footer: u.jsx(r("WDSButtonGroup.react"), {
          orientation: "stacked",
          primaryButtonProps: {
            label: r("WAWebFbtCommon")("OK"),
            onPress: t.dismiss,
            testid: "popup-controls-ok",
          },
          width: "fill",
        }),
        headerType: "expressive",
        layoutType: "expressive",
        onDismiss: t.dismiss,
        open: !0,
        size: "sm",
        testid: "kic_offline_modal",
        title: s._(/*BTDS*/ ""),
      });
    }
    ((c.displayName = c.name + " [from " + i.id + "]"),
      (l.WarningKeepOfflineModal = c));
  },
  226,
);
