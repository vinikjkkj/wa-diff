__d(
  "WAWebOneQueueConnectionAbortGuard",
  [
    "WAComms",
    "WAWebBoolFunc",
    "WAWebCommsConnection",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
    "WAWebOfflineResumeCounters",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 16,
      s = new Map(),
      u = new Set(),
      c = new Map(),
      d = {},
      m = !1,
      p = 0;
    function _() {
      d = {};
    }
    var f = (function () {
      function e(e, t, n) {
        (t === void 0 && (t = o("WAWebBoolFunc").returnFalse),
          n === void 0 && (n = r("WAWebNoop")),
          (this.$4 = {}),
          (this.$5 = null),
          (this.$6 = null),
          (this.$7 = null),
          (this.$8 = 0),
          (this.$1 = e),
          (this.$2 = t),
          (this.$3 = n));
      }
      var t = e.prototype;
      return (
        (t.onPreview = function () {
          var e = this.$6;
          if (e != null && L(this.$7)) {
            var t = this.$8;
            (this.$9(e), this.$10(t));
          }
          ((this.$4 = {}),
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
          var e = this;
          C(t);
          var n = t
              ? null
              : o("WAWebCommsConnection").getInboundCommsConnection(),
            a = d,
            i = this.$4,
            l = {},
            s = ++p;
          ((this.$6 = l), (this.$8 = s), (this.$7 = n));
          var u = !1,
            c = function () {
              u || d !== a || ((u = !0), e.$9(l), e.$10(s));
            },
            m = function () {
              return e.$6 === l;
            },
            _ = function () {
              return !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() ||
                n == null
                ? !1
                : !m() || u
                  ? !0
                  : L(n)
                    ? d === a
                      ? (c(), !0)
                      : e.$11(i)
                        ? (e.$9(l), b(s), e.$4 === i && e.$3(), !0)
                        : !1
                    : !1;
            },
            f = function () {
              return e.$9(l);
            },
            g = function () {
              return n == null ? r("WAWebNoop") : E(n, c);
            };
          return { deferIfAborted: _, finish: f, isActive: m, watch: g };
        }),
        (t.$10 = function (t) {
          (b(t), this.$1());
        }),
        (t.$9 = function (t) {
          this.$6 === t && ((this.$6 = null), (this.$7 = null));
        }),
        (t.$11 = function (t) {
          return this.$4 === t || !this.$2();
        }),
        e
      );
    })();
    function g(e) {
      return !o("WAWebMessageQueueImpl").isOneQueueDropOnReconnectEnabled() ||
        o("WAWebInboundMsgPersistedQueueAdapter").isInboundMsgQueueStopped()
        ? o("WAWebCommsConnection").isInboundConnectionStale(e)
        : o("WAWebCommsConnection").isInboundConnectionReplaced(e) ||
            (v(e) && !o("WAWebCommsConnection").isCommsConnectionOpen(e));
    }
    function h(e) {
      var t = S(e);
      if (t != null) {
        R(t);
        var n = c.get(t);
        n == null ||
          n.size === 0 ||
          (c.delete(t),
          Array.from(n).forEach(function (e) {
            return e();
          }));
      }
    }
    function y(e, t) {
      var n,
        r = S(e);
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
          return (a(), h(e), t());
        },
      };
    }
    function C(e) {
      m &&
        ((m = !1),
        o("WAWebOfflineResumeCounters").logOneQueueDeferredResumeEnded(
          e ? "timeout" : "next_connection",
        ));
    }
    function b(e) {
      e === p &&
        !m &&
        ((m = !0), o("WAWebOfflineResumeCounters").logOneQueueResumeDeferred());
    }
    function v(e) {
      var t = S(e);
      return t != null && u.has(t);
    }
    function S(e) {
      return e == null ||
        e.socketId == null ||
        e.socketId <= o("WAComms").DEFAULT_SOCKET_ID
        ? null
        : o("WAWebCommsConnection").getCommsConnectionKey(e);
    }
    function R(t) {
      if ((u.delete(t), u.add(t), u.size > e)) {
        var n = u.values().next().value;
        n != null && u.delete(n);
      }
    }
    function L(e) {
      var t,
        n = S(e);
      return n == null
        ? !1
        : u.has(n) || (g(e) && ((t = s.get(n)) != null ? t : 0) > 0);
    }
    function E(e, t) {
      var n = S(e);
      if (!o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() || n == null)
        return r("WAWebNoop");
      if (L(e)) return (t(), r("WAWebNoop"));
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
    ((l.bumpOneQueueOfflinePreviewToken = _),
      (l.OneQueueConnectionAbortGuard = f),
      (l.shouldSkipOneQueueOfflineWork = g),
      (l.markOneQueueOfflineWorkSkippedOnAbort = h),
      (l.trackOneQueueConnectionAbortSkip = y));
  },
  98,
);
