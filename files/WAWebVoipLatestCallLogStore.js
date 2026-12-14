__d(
  "WAWebVoipLatestCallLogStore",
  [
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebUIListener",
    "WAWebViewModeUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "bulk_add remove_msgs reset change:viewMode",
      s = {
        getSnapshot: o("WAWebNullFunc").returnNull,
        subscribe: function () {
          return r("WAWebNoop");
        },
      },
      u = new WeakMap();
    function c(e) {
      if (e == null) return s;
      var t = u.get(e);
      if (t != null) return t;
      var n = d(e);
      return (u.set(e, n), n);
    }
    function d(t) {
      var n = new Set(),
        r = null,
        a = !0,
        i = null,
        l = function () {
          ((a = !0), (i = null));
        },
        s = function () {
          l();
          for (var e of Array.from(n)) e();
        },
        u = function () {
          r == null &&
            ((r = new (o("WAWebUIListener").Listener)(t, e, s)), r.engage());
        },
        c = function () {
          var e;
          ((e = r) == null || e.disengage(), (r = null), l());
        };
      return {
        getSnapshot: function () {
          return (u(), a && ((i = m(t)), (a = !1)), i);
        },
        subscribe: function (t) {
          return (
            u(),
            n.add(t),
            function () {
              (n.delete(t), n.size === 0 && c());
            }
          );
        },
      };
    }
    function m(e) {
      for (var t = e.length - 1; t >= 0; t--) {
        var n = e.at(t);
        if (
          n != null &&
          n.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
          o("WAWebViewModeUtils").isMessageExistingInChat(n)
        )
          return n;
      }
      return null;
    }
    l.getLatestCallLogStore = c;
  },
  98,
);
