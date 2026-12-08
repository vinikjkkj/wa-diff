__d(
  "WAWebAiResponseViewedStateStore",
  ["WAWebAiResponseUserJourneyMsgUtils"],
  function (t, n, r, o, a, i, l) {
    var e = ["viewed", "genai"],
      s = (function () {
        function e(e) {
          ((this.$1 = new Map()), (this.$2 = 0), (this.$3 = Math.max(1, e)));
        }
        var t = e.prototype;
        return (
          (t.acquire = function (t) {
            var e = this,
              n = g(t),
              r = []
                .concat(n)
                .reverse()
                .map(function (t) {
                  return e.$1.get(t);
                })
                .find(function (e) {
                  return e != null;
                });
            if (r != null) return this.$4(r, n);
            if (this.$2 >= this.$3 && !this.$5()) return null;
            var o = {
              keys: [],
              events: { viewed: f(), genai: f() },
              pending: !1,
              context: null,
              contextVisibleTime: null,
              aiSessionId: null,
            };
            return ((this.$2 += 1), this.$6(o, n), o);
          }),
          (t.$4 = function (t, n) {
            return u(this.$1, t, n) ? null : (this.$6(t, n), t);
          }),
          (t.$6 = function (t, n) {
            for (var e of n) {
              var r = this.$1.get(e);
              (r != null &&
                r !== t &&
                (this.$7(r, e), r.keys.length === 0 && d(t, r)),
                t.keys.includes(e) || t.keys.push(e));
            }
            for (var o of t.keys) (this.$1.delete(o), this.$1.set(o, t));
          }),
          (t.$7 = function (t, n) {
            ((t.keys = t.keys.filter(function (e) {
              return e !== n;
            })),
              t.keys.length === 0 && (this.$2 -= 1));
          }),
          (t.$5 = function () {
            var e,
              t = Array.from(this.$1.values()).filter(function (e) {
                return !e.pending;
              }),
              n = (e = t.find(_)) != null ? e : t[0];
            if (n == null) return !1;
            for (var r of n.keys) this.$1.delete(r);
            return ((this.$2 -= 1), !0);
          }),
          e
        );
      })();
    function u(e, t, n) {
      return n.some(function (n) {
        return c({ chosen: t, displaced: e.get(n) });
      });
    }
    function c(e) {
      var t = e.chosen,
        n = e.displaced;
      return n != null && n !== t && (t.pending || n.pending);
    }
    function d(t, n) {
      m(t, n);
      for (var r of e) {
        var o = t.events[r],
          a = n.events[r];
        ((o.logged = o.logged || a.logged),
          (o.errorReported = o.errorReported || a.errorReported),
          (o.failures += a.failures));
      }
    }
    function m(e, t) {
      !p(e) &&
        p(t) &&
        ((e.context = t.context),
        (e.contextVisibleTime = t.contextVisibleTime),
        (e.aiSessionId = t.aiSessionId));
    }
    function p(t) {
      return e.some(function (e) {
        return t.events[e].logged;
      });
    }
    function _(e) {
      return e.events.viewed.logged === e.events.genai.logged;
    }
    function f() {
      return { errorReported: !1, failures: 0, logged: !1 };
    }
    function g(e) {
      var t = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e);
      return ["message:" + e.id.toString()].concat(
        t != null ? ["response:" + t] : [],
      );
    }
    ((l.AI_RESPONSE_VIEWED_EVENTS = e), (l.AiResponseViewedStateStore = s));
  },
  98,
);
