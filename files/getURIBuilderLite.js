__d(
  "getURIBuilderLite",
  ["RelayRouterLite", "XControllerURIBuilder"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      o("RelayRouterLite").addRoute(e);
      var t = e.path || "";
      return (
        e.addTrailingSlashToURI && (t += "/"),
        new (r("XControllerURIBuilder"))(t, e.paramDefinitions || {})
      );
    }
    l.default = e;
  },
  98,
);
