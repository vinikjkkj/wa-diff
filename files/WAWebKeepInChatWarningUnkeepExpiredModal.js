__d(
  "WAWebKeepInChatWarningUnkeepExpiredModal",
  [
    "fbt",
    "WAWebEphemeralKeepInChatWamUtils",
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
        a = e.onCancel,
        i = e.onConfirm,
        l = s._(/*BTDS*/ ""),
        d = r("useWAWebStableCallback")(function () {
          var e = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(
            n,
            o("WAWebProtobufsE2E.pb").KeepType.UNDO_KEEP_FOR_ALL,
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
            d();
          },
          [d],
        ),
        u.jsx(r("WDSConfirmDialog.react"), {
          confirmLabel: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          destructive: !0,
          onCancel: function () {
            return t.choose(a);
          },
          onConfirm: function () {
            return t.choose(i);
          },
          onDismiss: t.dismiss,
          open: !0,
          testid: "kic-unkeep-expired-dialog",
          title: l,
        })
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  226,
);
