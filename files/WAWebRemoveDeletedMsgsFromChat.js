__d(
  "WAWebRemoveDeletedMsgsFromChat",
  [
    "WALogger",
    "WAWebApiChat",
    "WAWebMsgCollection",
    "WAWebNotificationController",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n, a) {
      var i = n
          .map(function (e) {
            return o("WAWebMsgCollection").MsgCollection.get(e);
          })
          .filter(Boolean),
        l = i.filter(function (e) {
          return t.isUnreadMsg(e);
        }).length,
        s =
          t.activeUnreadCount > 0
            ? i.filter(function (e) {
                return t.isActiveUnreadMsg(e);
              }).length
            : 0;
      if (
        (n.forEach(function (e) {
          return o(
            "WAWebNotificationController",
          ).WANotificationController.closeOrCancelNotification("msg:" + e);
        }),
        i.forEach(function (e) {
          return e.delete({
            skipUpdatingSortTime: !0,
            doNotResetLastReceived: a == null,
          });
        }),
        (a == null || n.length > 0) && t.trigger("msgs:deleted"),
        s > 0 && (t.activeUnreadCount = Math.max(t.activeUnreadCount - s, 0)),
        a != null)
      ) {
        var c;
        (u(t, a.ordered),
          t.set({
            unreadCount: a.unreadCount,
            unreadDividerOffset: (c = a.unreadDividerOffset) != null ? c : 0,
            t: a.t,
          }));
        return;
      }
      l !== 0 &&
        ((t.unreadCount = Math.max(t.unreadCount - l, 0)),
        o("WAWebApiChat")
          .reduceChatUnreadCount(t.id.toString(), l, !1)
          .catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "removeDeletedMsgsFromChat: failed to reduce chat unread count",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("deleted-msgs-unread-count-failed");
          }));
    }
    function u(e, t) {
      var n = new Map(
          t.map(function (e, t) {
            return [e, t];
          }),
        ),
        r = function () {
          var e = o.getModelsArray(),
            t = e.filter(function (e) {
              return n.has(e.id.toString());
            });
          if (t.length < 2) return 1;
          t.sort(function (e, t) {
            var r, o;
            return (
              ((r = n.get(e.id.toString())) != null ? r : 0) -
              ((o = n.get(t.id.toString())) != null ? o : 0)
            );
          });
          var r = 0,
            a = new Map(
              e.map(function (e, o) {
                return [n.has(e.id.toString()) ? t[r++] : e, o];
              }),
            );
          o.sort({
            comparator: function (t, n) {
              var e, r;
              return (
                ((e = a.get(t)) != null ? e : 0) -
                ((r = a.get(n)) != null ? r : 0)
              );
            },
          });
        };
      for (var o of e.getAllCMCs()) r();
    }
    l.removeDeletedMsgsFromChat = s;
  },
  98,
);
