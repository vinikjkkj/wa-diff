__d(
  "WAWebTeeNodeLease",
  ["WAHex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 3e5,
      s = 1e4,
      u = 6e4;
    function c(t) {
      var n = t.bundle,
        r = t.fetchedAtMs,
        a = t.nodeToken;
      return {
        bundle: n,
        fetchedAtMs: r,
        nodeToken: a,
        teeIkId: o("WAHex").toLowerCaseHex(n.identityKey),
        ttlMs: e,
      };
    }
    function d(e, t) {
      return p(e, t) <= s;
    }
    function m(e, t) {
      return p(e, t) <= u;
    }
    function p(e, t) {
      return e.fetchedAtMs + e.ttlMs - t;
    }
    ((l.TEE_NODE_LEASE_TTL_MS = e),
      (l.TEE_NODE_LEASE_SEND_BUFFER_MS = s),
      (l.TEE_NODE_LEASE_PREWARM_BUFFER_MS = u),
      (l.createTeeNodeLease = c),
      (l.isTeeNodeLeaseExpired = d),
      (l.shouldPrewarmTeeNodeLease = m));
  },
  98,
);
