__d(
  "readQueryToNonNullableLoadObject",
  ["LoadObject", "getErrorSafe", "readQueryFromEnvironment", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = o("relay-runtime").createOperationDescriptor(
        o("relay-runtime").getRequest(t),
        n,
      );
      if (e.check(a).status === "missing")
        return r("LoadObject").loading({ creatorModuleID: i.id });
      try {
        var l = r("readQueryFromEnvironment")(e, t, n),
          s = l.data,
          u = l.isMissingData;
        return u
          ? r("LoadObject").loading({ creatorModuleID: i.id })
          : r("LoadObject").withValue(s, { creatorModuleID: i.id });
      } catch (e) {
        return r("LoadObject").withError(r("getErrorSafe")(e), {
          creatorModuleID: i.id,
        });
      }
    }
    l.default = e;
  },
  98,
);
