__d(
  "WAWebAiResponseViewedStateStore",
  [],
  function (t, n, r, o, a, i) {
    var e = ["viewed", "genai"],
      l = (function () {
        function e(e) {
          ((this.$1 = new Map()), (this.$2 = Math.max(1, e)));
        }
        var t = e.prototype;
        return (
          (t.acquire = function (t) {
            var e = t.id.toString(),
              n = this.$1.get(e);
            if (n != null) return (this.$3(e, n), n);
            if (this.$1.size >= this.$2 && !this.$4()) return null;
            var r = {
              events: { viewed: u(), genai: u() },
              pending: !1,
              context: null,
              contextVisibleTime: null,
              aiSessionId: null,
            };
            return (this.$3(e, r), r);
          }),
          (t.$3 = function (t, n) {
            (this.$1.delete(t), this.$1.set(t, n));
          }),
          (t.$4 = function () {
            var e,
              t = Array.from(this.$1).filter(function (e) {
                var t = e[1];
                return !t.pending;
              }),
              n =
                (e = t.find(function (e) {
                  var t = e[1];
                  return s(t);
                })) != null
                  ? e
                  : t[0];
            return n == null ? !1 : (this.$1.delete(n[0]), !0);
          }),
          e
        );
      })();
    function s(e) {
      return e.events.viewed.logged === e.events.genai.logged;
    }
    function u() {
      return { errorReported: !1, failures: 0, logged: !1 };
    }
    ((i.AI_RESPONSE_VIEWED_EVENTS = e), (i.AiResponseViewedStateStore = l));
  },
  66,
);
