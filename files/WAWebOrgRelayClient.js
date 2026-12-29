__d(
  "WAWebOrgRelayClient",
  ["WAWebRelayClient", "err"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebRelayClient")
        .fetchQuery.apply(void 0, arguments)
        .catch(u);
    }
    function s() {
      return o("WAWebRelayClient")
        .commitMutation.apply(void 0, arguments)
        .catch(u);
    }
    function u(e) {
      throw e instanceof Error && e.name === "Invariant Violation"
        ? r("err")("MALFORMED_RESPONSE")
        : e;
    }
    ((l.fetchQuery = e), (l.commitMutation = s));
  },
  98,
);
