__d(
  "WAWebStartRegistrationComms",
  [
    "Promise",
    "WALogger",
    "WAWebLaunchSocketUtils",
    "WAWebPageLoadLogging",
    "WAWebRegistration",
    "cr:32947",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (e = n("cr:32947")) != null ? e : {},
      d = c.unsubscribeLeftoverPushSubscription;
    function m() {
      return (u || (u = n("Promise")))
        .all([
          d == null ? void 0 : d("root"),
          o("WAWebRegistration").refreshNoiseCredentials(),
          o("WAWebRegistration").refreshSignalCredentials(),
        ])
        .then(function () {
          (o("WAWebPageLoadLogging").endPageLoadQplMeasure("launchSocket"),
            o("WAWebLaunchSocketUtils")
              .startCommsAndHandleRequests()
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[socket] startCommsAndHandleRequests failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("launch-socket-start-comms-failed");
              }));
        });
    }
    l.startRegistrationComms = m;
  },
  98,
);
