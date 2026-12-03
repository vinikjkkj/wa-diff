__d(
  "WAWebKeepInChatWarningKeepExpiredModal",
  [
    "fbt",
    "WAWebEphemeralKeepInChatWamUtils",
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
      var t = e.dialog,
        n = e.expiredMessage,
        a = r("useWAWebStableCallback")(function () {
          var e = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(
            n,
            o("WAWebProtobufsE2E.pb").KeepType.KEEP_FOR_ALL,
          );
          (e.set({
            kicErrorCode: o("WAWebWamEnumKicErrorCodeType").KIC_ERROR_CODE_TYPE
              .MESSAGE_EXPIRED,
          }),
            e.commit());
        });
      return (
        c(
          function () {
            a();
          },
          [a],
        ),
        u.jsx(r("WDSDialog.react"), {
          closeButton: !1,
          footer: u.jsx(r("WDSButtonGroup.react"), {
            orientation: "stacked",
            primaryButtonProps: {
              label: r("WAWebFbtCommon")("Cancel"),
              onPress: t.dismiss,
              testid: "popup-controls-cancel",
              variant: "borderless",
            },
            width: "fill",
          }),
          headerType: "expressive",
          layoutType: "expressive",
          onDismiss: t.dismiss,
          open: !0,
          size: "sm",
          testid: "kic-keep-expired-dialog",
          title: s._(/*BTDS*/ ""),
        })
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
