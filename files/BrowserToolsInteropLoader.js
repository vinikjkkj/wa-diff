__d(
  "BrowserToolsInteropLoader",
  ["BrowserTools", "BrowserToolsMetaInterop", "JSScheduler"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = o("BrowserTools").getInstance();
    function u(t, n, r) {
      var a = Array.from(new Set(t.filter(Boolean))),
        i = a.map(function (e) {
          return e.namespace;
        });
      o("BrowserToolsMetaInterop").init(s, n, r, i);
      for (
        var l = function () {
            var t = a[u];
            t &&
              (e || (e = o("JSScheduler"))).scheduleLoggingPriCallback(
                function () {
                  s.connectOrFail(
                    {
                      namespace: t.namespace,
                      connectFromIFrame: r != null ? r : !1,
                    },
                    t.onConnection,
                  );
                },
              );
          },
          u = 0;
        u < a.length;
        u++
      )
        l();
    }
    l.loadModules = u;
  },
  98,
);
