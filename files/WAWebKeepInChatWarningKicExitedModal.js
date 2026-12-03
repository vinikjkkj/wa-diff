__d(
  "WAWebKeepInChatWarningKicExitedModal",
  [
    "fbt",
    "WAWebEphemeralKeepInChatWamUtils",
    "WAWebExternalLink.react",
    "WAWebFaqUrl",
    "WAWebFbtCommon",
    "WAWebProtobufsE2E.pb",
    "WAWebWamEnumKicErrorCodeType",
    "WDSButtonGroup.react",
    "WDSDialog.react",
    "react",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e.useEffect;
    function d(e) {
      var t = e.action,
        n = e.dialog,
        a = e.message,
        i = e.onClose,
        l = r("useWAWebStableCallback")(function () {
          var e =
              t === "keep"
                ? o("WAWebProtobufsE2E.pb").KeepType.KEEP_FOR_ALL
                : o("WAWebProtobufsE2E.pb").KeepType.UNDO_KEEP_FOR_ALL,
            n = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(a, e);
          (n.set({
            kicErrorCode: o("WAWebWamEnumKicErrorCodeType").KIC_ERROR_CODE_TYPE
              .MESSAGE_FROM_EX_MEMBER,
          }),
            n.commit());
        });
      c(
        function () {
          l();
        },
        [l],
      );
      var d = null;
      return (
        t === "keep" ? (d = s._(/*BTDS*/ "")) : (d = s._(/*BTDS*/ "")),
        u.jsx(r("WDSDialog.react"), {
          closeButton: !1,
          footer: u.jsx(r("WDSButtonGroup.react"), {
            orientation: "stacked",
            primaryButtonProps: {
              label: r("WAWebFbtCommon")("OK"),
              onPress: function () {
                return n.choose(i);
              },
              testid: "popup-controls-ok",
            },
            secondaryButtonProps: {
              label: s._(/*BTDS*/ ""),
              onPress: function () {
                return n.choose(function () {
                  (o("WAWebExternalLink.react").openExternalLink(
                    o("WAWebFaqUrl").getEphemeralFaqUrl(),
                  ),
                    i == null || i());
                });
              },
              testid: "popup-controls-cancel",
            },
            width: "fill",
          }),
          headerType: "expressive",
          layoutType: "expressive",
          onDismiss: n.dismiss,
          open: !0,
          size: "sm",
          testid: "kic-exited-warning-dialog",
          title: d,
        })
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.WarningKICSenderExitedModal = d));
  },
  226,
);
