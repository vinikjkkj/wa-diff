__d(
  "fetchProductSetHostname",
  [
    "AdsManagerRelayEnvironment",
    "Promise",
    "RelayHooks",
    "fetchProductSetHostnameQuery.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = e !== void 0 ? e : (e = n("fetchProductSetHostnameQuery.graphql"));
    function c(e) {
      var t = e.productSetID,
        a = e.relayEnvironment;
      return t == null
        ? (s || (s = n("Promise"))).resolve(null)
        : o("RelayHooks")
            .fetchQuery(a != null ? a : r("AdsManagerRelayEnvironment"), u, {
              productSetID: t,
            })
            .toPromise()
            .then(function (e) {
              return e == null ? void 0 : e.derived_hostname;
            });
    }
    l.default = c;
  },
  98,
);
