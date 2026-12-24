__d(
  "WAWebContactsAndGroupsMixedSelectionActions",
  [
    "fbt",
    "Promise",
    "WAWebActionToast.react",
    "WAWebChatCollection",
    "WAWebCmd",
    "WAWebContactsAndGroupsSelectionActions",
    "WAWebMuteGetters",
    "WAWebNoop",
    "WAWebQbmThreadLevelActionLogEventLazy",
    "WAWebSetArchiveChatAction",
    "WAWebSetArchiveChatActionUtils",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    function d(e, t) {
      return []
        .concat(
          o("WAWebContactsAndGroupsSelectionActions").getSelectedChats(e),
          t,
        )
        .filter(function (e) {
          return !e.isLocked;
        });
    }
    function m(e, t) {
      o("WAWebCmd").Cmd.muteChatMultiselect(
        e.filter(function (e) {
          return o("WAWebMuteGetters").getIsMuted(e.mute) !== t;
        }),
        t,
        r("WAWebNoop"),
      );
    }
    function p(e) {
      var t = e.filter(o("WAWebSetArchiveChatActionUtils").canArchiveChat);
      return (
        t.length === 0 ||
        t.some(function (e) {
          return !e.archive;
        })
      );
    }
    function _(e, t) {
      var n = e.filter(function (e) {
        return (
          o("WAWebSetArchiveChatActionUtils").canArchiveChat(e) &&
          e.archive !== t
        );
      });
      return (
        n.forEach(function (e) {
          o("WAWebQbmThreadLevelActionLogEventLazy").logBulkThreadAction(
            e,
            t ? "ARCHIVE" : "UNARCHIVE",
          );
        }),
        f(n, t, o("WAWebActionToast.react").genId())
      );
    }
    function f(t, a, i) {
      if (t.length === 0) return (e || (e = n("Promise"))).resolve();
      var l = (e || (e = n("Promise")))
        .allSettled(
          t.map(function (e) {
            return o("WAWebSetArchiveChatAction").setArchive(e, a, !1);
          }),
        )
        .then(function () {
          var e = t.filter(function (e) {
            return e.archive === a;
          });
          return new (o("WAWebActionToast.react").ActionType)(
            e.length === t.length ? h(a) : y(a),
            e.length > 0 &&
              e.every(function (e) {
                return o("WAWebSetArchiveChatActionUtils").canUndoArchiveAction(
                  e,
                  a,
                );
              })
              ? {
                  actionText: s._(/*BTDS*/ ""),
                  actionHandler: function () {
                    return f(e.filter(C), !a, i);
                  },
                }
              : null,
          );
        });
      return (
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebActionToast.react").ActionToast, {
            id: i,
            initialAction: new (o("WAWebActionToast.react").ActionType)(g(a)),
            pendingAction: l,
          }),
        ),
        l.then(r("WAWebNoop"))
      );
    }
    function g(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function h(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function y(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function C(e) {
      return (
        o("WAWebChatCollection").ChatCollection.get(e.id) === e && !e.isLocked
      );
    }
    ((l.getMixedSelectionChats = d),
      (l.muteChatsFromContactsAndGroups = m),
      (l.shouldArchiveChats = p),
      (l.archiveChatsFromContactsAndGroups = _),
      (l.canStillUndo = C));
  },
  226,
);
