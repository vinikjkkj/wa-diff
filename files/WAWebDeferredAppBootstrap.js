__d(
  "WAWebDeferredAppBootstrap",
  ["WAWebFBLogger", "getErrorSafe", "requireDeferredForDisplay"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferredForDisplay")("WAWebAppBootstrap").__setRef(
      "WAWebDeferredAppBootstrap",
    );
    function s() {
      e.load()
        .then(function (e) {
          var t = e.bootstrapApp;
          return t();
        })
        .catch(function (e) {
          o("WAWebFBLogger")
            .WAWebFBLogger()
            .catching(r("getErrorSafe")(e))
            .mustfix("[app] WAWebAppBootstrap init or bootstrap failed");
        });
    }
    l.bootstrapAppWhenLoaded = s;
  },
  98,
);
