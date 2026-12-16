__d(
  "WAWebAiResponseViewedStateStore",
  [
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebWamEnumAiResponseViewedMomentType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t;
      return (t = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(
        e,
      )) != null
        ? t
        : e.id.toString();
    }
    var s = ["viewed", "genai"],
      u = (function () {
        function t(e) {
          ((this.$1 = new Map()),
            (this.$2 = new Map()),
            (this.$3 = Math.max(1, e)));
        }
        var n = t.prototype;
        return (
          (n.acquire = function (n, r) {
            r === void 0 &&
              (r = o("WAWebWamEnumAiResponseViewedMomentType")
                .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED);
            var t = e(n),
              a = t + ":" + r,
              i = n.id.toString() + ":" + r,
              l = this.$4(i, a),
              s = this.$1.get(a);
            return l != null
              ? this.$5(i, a, l, s)
              : s != null
                ? this.$6(i, a, s)
                : this.$7(i, a, d(t, r));
          }),
          (n.$4 = function (t, n) {
            var e = this.$2.get(t);
            if (e == null || e === n) return null;
            var r = this.$1.get(e);
            return r != null
              ? { isShared: this.$8(e, t), key: e, state: r }
              : null;
          }),
          (n.$5 = function (t, n, r, o) {
            return c(r, o)
              ? null
              : (r.isShared || this.$1.delete(r.key),
                o != null
                  ? (p(r.state, o), this.$6(t, n, o))
                  : r.isShared
                    ? this.$7(t, n, m(r.state))
                    : this.$6(t, n, r.state));
          }),
          (n.$7 = function (t, n, r) {
            return this.$1.size >= this.$3 && !this.$9()
              ? null
              : this.$6(t, n, r);
          }),
          (n.$6 = function (t, n, r) {
            return (this.$10(n, r), this.$2.set(t, n), r);
          }),
          (n.$8 = function (t, n) {
            for (var e of this.$2) {
              var r = e[0],
                o = e[1];
              if (o === t && r !== n) return !0;
            }
            return !1;
          }),
          (n.$10 = function (t, n) {
            (this.$1.delete(t), this.$1.set(t, n));
          }),
          (n.$9 = function () {
            var e,
              t = Array.from(this.$1).filter(function (e) {
                var t = e[1];
                return !t.pending;
              }),
              n =
                (e = t.find(function (e) {
                  var t = e[1];
                  return _(t);
                })) != null
                  ? e
                  : t[0];
            if (n == null) return !1;
            this.$1.delete(n[0]);
            for (var r of this.$2) {
              var o = r[0],
                a = r[1];
              a === n[0] && this.$2.delete(o);
            }
            return !0;
          }),
          t
        );
      })();
    function c(e, t) {
      return (t == null ? void 0 : t.pending) === !0
        ? !0
        : e.state.pending && (t != null || e.isShared);
    }
    function d(e, t) {
      return {
        viewKey: e,
        moment: t,
        events: { viewed: f(), genai: f() },
        pending: !1,
        context: null,
        contextVisibleTime: null,
        aiSessionId: null,
      };
    }
    function m(e) {
      return babelHelpers.extends({}, e, {
        events: {
          viewed: babelHelpers.extends({}, e.events.viewed),
          genai: babelHelpers.extends({}, e.events.genai),
        },
        pending: !1,
      });
    }
    function p(e, t) {
      for (var n of s) e.events[n].logged && (t.events[n].logged = !0);
    }
    function _(e) {
      return e.events.viewed.logged === e.events.genai.logged;
    }
    function f() {
      return { errorReported: !1, failures: 0, logged: !1 };
    }
    ((l.getAiResponseViewKey = e),
      (l.AI_RESPONSE_VIEWED_EVENTS = s),
      (l.AiResponseViewedStateStore = u));
  },
  98,
);
