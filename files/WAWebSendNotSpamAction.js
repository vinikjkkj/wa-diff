__d(
  "WAWebSendNotSpamAction",
  [
    "fbt",
    "Promise",
    "WAFilteredCatch",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebChatGetters",
    "WAWebChatTrust",
    "WAWebChatTrustReason",
    "WAWebSendNotSpamJob",
    "WAWebSpamService",
    "WAWebStateUtils",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    function m(e, t, n) {
      return p(o("WAWebStateUtils").unproxy(e), t, n);
    }
    function p(t, a, i) {
      var l = i === void 0 ? {} : i,
        c = l.showToast,
        m = c === void 0 ? !1 : c,
        _ = l.toastId,
        f = _ === void 0 ? o("WAWebActionToast.react").genId() : _,
        g = t.promises;
      if (o("WAWebChatTrust").hasRecordedTrust(t))
        return (u || (u = n("Promise"))).resolve();
      if (g.sendNotSpam) return g.sendNotSpam;
      var h = (g.sendNotSpam = (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(o("WAWebSpamService").SpamService)
              .sendNotSpam
          : r("WAWebSendNotSpamJob")
      )(t, a));
      if (m) {
        var y = new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ "")),
          C = h
            .then(function () {
              return new (o("WAWebActionToast.react").ActionType)(
                s._(/*BTDS*/ ""),
              );
            })
            .catch(
              o("WAFilteredCatch").filteredCatch(
                o("WAWebBackendErrors").ServerStatusCodeError,
                function () {
                  return new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ ""),
                  );
                },
              ),
            )
            .catch(function (n) {
              return (
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "models:chat:sendNotSpam dropped",
                    ])),
                ),
                new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ ""), {
                  actionText: s._(/*BTDS*/ ""),
                  actionHandler: function () {
                    return p(t, a, { showToast: m, toastId: f });
                  },
                })
              );
            });
        o("WAWebToastManager").ToastManager.open(
          d.jsx(o("WAWebActionToast.react").ActionToast, {
            id: f,
            initialAction: y,
            pendingAction: C,
          }),
        );
      }
      return h
        .then(function () {
          if (
            (t.set(o("WAWebChatTrustReason").getChatTrustProps(a)),
            o("WAWebChatGetters").getIsGroup(t))
          ) {
            var e;
            (e = t.groupMetadata) == null || e.set({ trusted: !0 });
          }
        })
        .finally(function () {
          (t.isTrusted(), (g.sendNotSpam = null));
        });
    }
    l.default = m;
  },
  226,
);
