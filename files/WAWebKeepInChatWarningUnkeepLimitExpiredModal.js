__d(
  "WAWebKeepInChatWarningUnkeepLimitExpiredModal",
  [
    "fbt",
    "WAWebEphemeralKeepInChatWamUtils",
    "WAWebFbtCommon",
    "WAWebProtobufsE2E.pb",
    "WAWebWamEnumKicErrorCodeType",
    "WDSConfirmDialog.react",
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
        a = e.onConfirm,
        i = e.onDeleteForMe,
        l = r("useWAWebStableCallback")(function () {
          var e = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(
            n,
            o("WAWebProtobufsE2E.pb").KeepType.UNDO_KEEP_FOR_ALL,
          );
          (e.set({
            kicErrorCode: o("WAWebWamEnumKicErrorCodeType").KIC_ERROR_CODE_TYPE
              .KEPT_BEYOND_EXPIRY,
          }),
            e.commit());
        });
      return (
        c(
          function () {
            l();
          },
          [l],
        ),
        u.jsx(r("WDSConfirmDialog.react"), {
          cancelLabel: s._(/*BTDS*/ ""),
          confirmLabel: r("WAWebFbtCommon")("OK"),
          onCancel: function () {
            return t.choose(i);
          },
          onConfirm: function () {
            return t.choose(a);
          },
          onDismiss: t.dismiss,
          open: !0,
          testid: "kic-unkeep-limit-expired-dialog",
          title: s._(/*BTDS*/ ""),
        })
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
