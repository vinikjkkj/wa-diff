__d(
  "ContentRefComet",
  ["XContentRefControllerRouteBuilder"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        t === void 0 && (t = "DEFAULT"),
        r("XContentRefControllerRouteBuilder").buildURL({
          callsite: t,
          name: e,
        })
      );
    }
    l.get = e;
  },
  98,
);
