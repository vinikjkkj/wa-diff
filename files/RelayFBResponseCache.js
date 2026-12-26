__d(
  "RelayFBResponseCache",
  ["RelayRuntime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 10,
      s = 300 * 1e3,
      u = new (o("RelayRuntime").QueryResponseCache)({ size: e, ttl: s });
    l.default = u;
  },
  98,
);
