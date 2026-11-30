__d(
  "AdsDMLLog",
  ["MainPageUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("MainPageUrl").mainPageUrl.searchParams.get("dmllog") === "debug"
      );
    }
    var s = {
      loading: "yellow",
      error: "red",
      loaded: "green",
      pending: "gray",
    };
    function u(e, t) {}
    ((l.isDMLLogEnabled = e), (l.logDMLQuery = u));
  },
  98,
);
