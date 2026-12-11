__d(
  "WAWebOneQueueConnectionAbortGuard",
  [
    "WAComms",
    "WAWebBoolFunc",
    "WAWebCommsConnection",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 16,
      s = new Map(),
      u = new Set(),
      c = new Map(),
      d = {};
    function m() {
      d = {};
    }
    var p = (function () {
      function e(e, t, n) {
        (t === void 0 && (t = o("WAWebBoolFunc").returnFalse),
          n === void 0 && (n = r("WAWebNoop")),
          (this.$4 = {}),
          (this.$5 = null),
          (this.$6 = null),
          (this.$7 = null),
          (this.$1 = e),
          (this.$2 = t),
          (this.$3 = n));
      }
      var t = e.prototype;
      return (
        (t.onPreview = function () {
          var e = this.$6;
          (e != null && y(this.$7) && (this.$8(e), this.$1()),
            (this.$4 = {}),
            (d = {}),
            (this.$5 = o("WAWebCommsConnection").getInboundCommsConnection()));
        }),
        (t.isStaleCompletion = function () {
          if (!o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled())
            return !1;
          var e = o("WAWebCommsConnection").getInboundCommsConnection();
          return (
            o("WAWebCommsConnection").isInboundConnectionStale(e) &&
            this.$5 != null &&
            !o("WAWebCommsConnection").isInboundConnectionStale(this.$5) &&
            !o("WAWebCommsConnection").isSameCommsConnection(this.$5, e)
          );
        }),
        (t.beginSession = function (t) {
          var e = this,
            n = t
              ? null
              : o("WAWebCommsConnection").getInboundCommsConnection(),
            a = d,
            i = this.$4,
            l = {};
          ((this.$6 = l), (this.$7 = n));
          var s = !1,
            u = function () {
              s || d !== a || ((s = !0), e.$8(l), e.$1());
            },
            c = function () {
              return e.$6 === l;
            },
            m = function () {
              return !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() ||
                n == null
                ? !1
                : !c() || s
                  ? !0
                  : y(n)
                    ? d === a
                      ? (u(), !0)
                      : e.$9(i)
                        ? (e.$8(l), e.$4 === i && e.$3(), !0)
                        : !1
                    : !1;
            },
            p = function () {
              return e.$8(l);
            },
            _ = function () {
              return n == null ? r("WAWebNoop") : C(n, u);
            };
          return { deferIfAborted: m, finish: p, isActive: c, watch: _ };
        }),
        (t.$8 = function (t) {
          this.$6 === t && ((this.$6 = null), (this.$7 = null));
        }),
        (t.$9 = function (t) {
          return this.$4 === t || !this.$2();
        }),
        e
      );
    })();
    function _(e) {
      var t = g(e);
      if (t != null) {
        h(t);
        var n = c.get(t);
        n == null ||
          n.size === 0 ||
          (c.delete(t),
          Array.from(n).forEach(function (e) {
            return e();
          }));
      }
    }
    function f(e, t) {
      var n,
        r = g(e);
      if (r == null || t == null) return null;
      var o = !0;
      s.set(r, ((n = s.get(r)) != null ? n : 0) + 1);
      var a = function () {
        var e;
        if (o) {
          o = !1;
          var t = ((e = s.get(r)) != null ? e : 0) - 1;
          t > 0 ? s.set(r, t) : s.delete(r);
        }
      };
      return {
        markStarted: a,
        skipOnAbort: function () {
          return (a(), _(e), t());
        },
      };
    }
    function g(e) {
      return e == null ||
        e.socketId == null ||
        e.socketId <= o("WAComms").DEFAULT_SOCKET_ID
        ? null
        : o("WAWebCommsConnection").getCommsConnectionKey(e);
    }
    function h(t) {
      if ((u.delete(t), u.add(t), u.size > e)) {
        var n = u.values().next().value;
        n != null && u.delete(n);
      }
    }
    function y(e) {
      var t,
        n = g(e);
      return n == null
        ? !1
        : u.has(n) ||
            (o("WAWebCommsConnection").isInboundConnectionStale(e) &&
              ((t = s.get(n)) != null ? t : 0) > 0);
    }
    function C(e, t) {
      var n = g(e);
      if (!o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() || n == null)
        return r("WAWebNoop");
      if (y(e)) return (t(), r("WAWebNoop"));
      var a = !1,
        i = c.get(n);
      i == null && ((i = new Set()), c.set(n, i));
      var l = function () {
          a || ((a = !0), s(), t());
        },
        s = function () {
          var e = c.get(n);
          e != null && (e.delete(l), e.size === 0 && c.delete(n));
        };
      return (i.add(l), s);
    }
    ((l.bumpOneQueueOfflinePreviewToken = m),
      (l.OneQueueConnectionAbortGuard = p),
      (l.markOneQueueOfflineWorkSkippedOnAbort = _),
      (l.trackOneQueueConnectionAbortSkip = f));
  },
  98,
);
