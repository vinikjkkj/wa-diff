__d(
  "WAWebHatchConnectionsPendingRows",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n =
          e.requests.kind === "ok"
            ? e.requests.value.items.filter(function (e) {
                return !t.has(l(e));
              })
            : [],
        r = e.confirmations.kind === "ok" ? e.confirmations.value : [],
        o = [].concat(
          n.map(function (e) {
            return {
              atMs: e.receivedAtMs,
              key: l(e),
              kind: "request",
              request: e,
            };
          }),
          r.map(function (e) {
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
      return o.sort(function (e, t) {
        return t.atMs - e.atMs;
      });
    }
    function l(e) {
      return e.kind + ":" + e.id;
    }
    i.pendingRows = e;
  },
  66,
);
