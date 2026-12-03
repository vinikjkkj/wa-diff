__d(
  "WAWebSendUnstarAllChatAction",
  [
    "fbt",
    "WAFilteredCatch",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebChatSendStarMsgsBridge",
    "WAWebMessageStarService",
    "WAWebStarredMsgCollection",
    "WAWebStateUtils",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    function d(e, t) {
      return m(e, t && o("WAWebStateUtils").unproxy(t));
    }
    function m(t, n) {
      var r = n ? n.promises : o("WAWebChatCollection").ChatCollection.promises;
      if (r.sendUnstarAll) return r.sendUnstarAll;
      var a = p(t, n),
        i = new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ "")),
        l = a
          .then(function () {
            return new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ ""),
            );
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebBackendErrors").ServerStatusCodeError,
              function (e) {
                if (e.statusCode >= 400)
                  return new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ ""),
                  );
              },
            ),
          )
          .catch(function (r) {
            return (
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "models:chat:sendUnstarAll dropped",
                  ])),
              ),
              new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ ""), {
                actionText: s._(/*BTDS*/ ""),
                actionHandler: function () {
                  return m(t, n);
                },
              })
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            initialAction: i,
            pendingAction: l,
          }),
        ),
        a
      );
    }
    function p(e, t) {
      var n = t ? t.promises : o("WAWebChatCollection").ChatCollection.promises,
        r = t ? t.id : void 0;
      if (n.sendUnstarAll) return n.sendUnstarAll;
      var a = (n.sendUnstarAll = (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebMessageStarService").MessageStarService,
            ).sendUnstarAll
          : o("WAWebChatSendStarMsgsBridge").sendUnstarAll
      )(e, r));
      return a
        .then(function () {
          (e.forEach(function (e) {
            e.set("star", !1);
          }),
            t
              ? o("WAWebStarredMsgCollection").removeStarredMsgs(e)
              : (o(
                  "WAWebStarredMsgCollection",
                ).AllStarredMsgsCollection.reset(),
                o("WAWebChatCollection").ChatCollection.forEach(function (e) {
                  e.starredMsgs && e.starredMsgs.reset();
                })));
        })
        .finally(function () {
          n.sendUnstarAll = null;
        });
    }
    ((l.unstarAllMessages = d), (l.unstarAllMessagesWithoutToast = p));
  },
  226,
);
