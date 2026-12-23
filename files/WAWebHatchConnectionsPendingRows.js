__d(
  "WAWebHatchConnectionsPendingRows",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n) {
      var r =
          e.requests.kind === "ok"
            ? e.requests.value.items.filter(function (e) {
                return !t.has(s(e));
              })
            : [],
        o = e.confirmations.kind === "ok" ? e.confirmations.value : [],
        a = [].concat(
          r.map(function (e) {
            return {
              atMs: e.receivedAtMs,
              key: s(e),
              kind: "request",
              request: e,
            };
          }),
          o.map(function (e) {
            var t,
              n = e.relationship,
              r = n.generationId,
              o = n.revision,
              a = n.startedAtMs;
            return {
              atMs: a > 0 ? a : (t = e.createdAtMs) != null ? t : 0,
              confirmation: e,
              key: "confirm:" + e.museId + ":" + r + ":" + o,
              kind: "confirm",
            };
          }),
        );
      return a.sort(function (e, t) {
        return Number(l(t, n)) - Number(l(e, n)) || t.atMs - e.atMs;
      });
    }
    function l(e, t) {
      return t == null
        ? !1
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "request" &&
              "request" in e
            ) {
              var n = e.request;
              return n.museId === t;
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "confirm" &&
              "confirmation" in e
            ) {
              var r = e.confirmation;
              return r.museId === t;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(e);
    }
    function s(e) {
      return e.kind + ":" + e.id;
    }
    i.pendingRows = e;
  },
  66,
);
