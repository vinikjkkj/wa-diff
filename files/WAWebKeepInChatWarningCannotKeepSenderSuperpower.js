__d(
  "WAWebKeepInChatWarningCannotKeepSenderSuperpower",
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
    "WDSIllustrationWdsPictoGenericWarning.react",
    "justknobx",
    "react",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e.useEffect;
    function d(e) {
      var t = e.dialog,
        n = e.message,
        a = r("useWAWebStableCallback")(function () {
          var e = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(
            n,
            o("WAWebProtobufsE2E.pb").KeepType.KEEP_FOR_ALL,
          );
          (e.set({
            kicErrorCode: o("WAWebWamEnumKicErrorCodeType").KIC_ERROR_CODE_TYPE
              .SENDER_DISABLED,
          }),
            e.commit());
        });
      c(
        function () {
          a();
        },
        [a],
      );
      var i = r("justknobx")._("8068") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      return u.jsx(r("WDSDialog.react"), {
        closeButton: !1,
        description: s._(/*BTDS*/ ""),
        footer: u.jsx(r("WDSButtonGroup.react"), {
          orientation: "stacked",
          primaryButtonProps: {
            label: r("WAWebFbtCommon")("OK"),
            onPress: t.dismiss,
            testid: "popup-controls-ok",
          },
          secondaryButtonProps: {
            label: s._(/*BTDS*/ ""),
            onPress: function () {
              return t.choose(function () {
                return o("WAWebExternalLink.react").openExternalLink(
                  o("WAWebFaqUrl").getEphemeralFaqUrl(),
                );
              });
            },
            testid: "popup-controls-cancel",
          },
          width: "fill",
        }),
        headerMedia: u.jsx(r("WDSIllustrationWdsPictoGenericWarning.react"), {
          testid: "keep-warning",
        }),
        headerType: "expressive",
        layoutType: "expressive",
        onDismiss: t.dismiss,
        open: !0,
        size: "sm",
        testid: "kic-cannot-keep-sender-dialog",
        title: i,
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
