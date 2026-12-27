__d(
  "BusinessConsoleEventsUILogger",
  ["AdsULBusinessConsoleUILogger", "URI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (r("AdsULBusinessConsoleUILogger"))({
        contextDataFn: function () {
          var t = (e || (e = r("URI"))).getRequestURI();
          return { uri_domain_path: t.getDomain() + t.getPath() };
        },
      });
    l.default = s;
  },
  98,
);
