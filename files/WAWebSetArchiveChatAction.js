__d(
  "WAWebSetArchiveChatAction",
  [
    "fbt",
    "Promise",
    "WAAbortError",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendRuntime",
    "WAWebChatArchiveBridge",
    "WAWebChatGetters",
    "WAWebChatSettingsService",
    "WAWebMiscErrors",
    "WAWebNoop",
    "WAWebSetArchiveChatActionUtils",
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
      return f({
        archive: t,
        chat: o("WAWebStateUtils").unproxy(e),
        showToast: n,
      });
    }
    function p(e, t) {
      return o("WAWebChatGetters").getIsNewsletter(e)
        ? t
          ? {
              inProgress: s._(/*BTDS*/ ""),
              done: s._(/*BTDS*/ ""),
              failed: s._(/*BTDS*/ ""),
            }
          : {
              inProgress: s._(/*BTDS*/ ""),
              done: s._(/*BTDS*/ ""),
              failed: s._(/*BTDS*/ ""),
            }
        : null;
    }
    function _(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function f(t) {
      var a,
        i,
        l = t.archive,
        c = t.chat,
        m = t.showToast,
        g = t.toastId,
        h = g === void 0 ? o("WAWebActionToast.react").genId() : g;
      if (c.archive === l)
        return (u || (u = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      if (l && !o("WAWebSetArchiveChatActionUtils").canArchiveChat(c))
        return (u || (u = n("Promise"))).resolve();
      var y = c.promises;
      if (y.setArchive) return y.setArchive.promise;
      var C = c.getLastMsgKeyForAction(),
        b = new AbortController(),
        v = b.signal,
        S = (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebChatSettingsService").ChatSettingsService,
              ).sendConversationArchive
            : o("WAWebChatArchiveBridge").sendConversationArchive
        )(c.id, l, C),
        R = p(c, l),
        L = (a = R == null ? void 0 : R.failed) != null ? a : _(l),
        E = new (o("WAWebActionToast.react").ActionType)(
          (i = R == null ? void 0 : R.inProgress) != null
            ? i
            : l
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ ""),
        ),
        k = S.then(function (e) {
          if (v.aborted) throw new (o("WAAbortError").AbortError)();
          var t;
          if (e.status === 200) {
            var n;
            return (
              (t = l ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")),
              new (o("WAWebActionToast.react").ActionType)(
                (n = R == null ? void 0 : R.done) != null ? n : t,
                o("WAWebSetArchiveChatActionUtils").canUndoArchiveAction(c, l)
                  ? {
                      actionText: s._(/*BTDS*/ ""),
                      actionHandler: function () {
                        return f({
                          archive: !l,
                          chat: c,
                          showToast: m,
                          toastId: h,
                        });
                      },
                    }
                  : null,
              )
            );
          } else if (e.status >= 400)
            return new (o("WAWebActionToast.react").ActionType)(L);
        })
          .catch(o("WAAbortError").catchAbort(r("WAWebNoop")))
          .catch(function (t) {
            return (
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "models:chat:setArchive dropped",
                  ])),
              ),
              new (o("WAWebActionToast.react").ActionType)(L, {
                actionText: s._(/*BTDS*/ ""),
                actionHandler: function () {
                  return f({ archive: l, chat: c, showToast: m, toastId: h });
                },
              })
            );
          });
      m &&
        o("WAWebToastManager").ToastManager.open(
          d.jsx(o("WAWebActionToast.react").ActionToast, {
            id: h,
            initialAction: E,
            pendingAction: k,
          }),
        );
      var I = S.then(function (e) {
          e.status === 200 && ((c.archive = l), l && (c.pin = void 0));
        }).finally(function () {
          delete y.setArchive;
        }),
        T = { promise: I, abortController: b, archive: l };
      return ((y.setArchive = T), I);
    }
    l.setArchive = m;
  },
  226,
);
