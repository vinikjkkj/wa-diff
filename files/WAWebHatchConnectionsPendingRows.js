__d(
  "WAWebHatchConnectionsPendingRows",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n, r) {
      r === void 0 && (r = Date.now());
      var o =
          e.requests.kind === "ok"
            ? e.requests.value.items.filter(function (e) {
                return !t.has(c(e));
              })
            : [],
        a = e.confirmations.kind === "ok" ? e.confirmations.value : [],
        i = [].concat(
          o.map(function (e) {
            return {
              atMs: e.receivedAtMs,
              key: c(e),
              kind: "request",
              request: e,
            };
          }),
          a.flatMap(function (e) {
            var t,
              n = l(e, r);
            if (n == null) return [];
            var o = e.relationship,
              a = o.generationId,
              i = o.revision,
              s = o.startedAtMs;
            return [
              {
                atMs: s > 0 ? s : (t = e.createdAtMs) != null ? t : 0,
                confirmation: e,
                key: n + ":" + e.museId + ":" + a + ":" + i,
                kind: n,
              },
            ];
          }),
        );
      return i.sort(function (e, t) {
        return Number(u(t, n)) - Number(u(e, n)) || t.atMs - e.atMs;
      });
    }
    function l(e, t) {
      var n = e.isConnecting !== !0;
      return n && e.hasAcceptedInvitation !== !0
        ? "confirm"
        : !n && s(e.relationship.requestExpiresAtMs, t)
          ? null
          : "connecting";
    }
    function s(e, t) {
      return e > 0 && e <= t;
    }
    function u(e, t) {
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
              (e.kind === "confirm" || e.kind === "connecting") &&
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
    function c(e) {
      return e.kind + ":" + e.id;
    }
    i.pendingRows = e;
  },
  66,
);
