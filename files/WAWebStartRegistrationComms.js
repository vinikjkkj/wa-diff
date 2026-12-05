__d(
  "WAWebStartRegistrationComms",
  [
    "Promise",
    "WALogger",
    "WAWebLaunchSocketUtils",
    "WAWebLeftoverPushSubscriptionCheck",
    "WAWebPageLoadLogging",
    "WAWebRegistration",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u() {
      return (s || (s = n("Promise")))
        .all([
          o("WAWebRegistration").refreshNoiseCredentials(),
          o("WAWebRegistration").refreshSignalCredentials(),
          o(
            "WAWebLeftoverPushSubscriptionCheck",
          ).unsubscribeLeftoverPushSubscription("root"),
        ])
        .then(function () {
          (o("WAWebPageLoadLogging").endPageLoadQplMeasure("launchSocket"),
            o("WAWebLaunchSocketUtils")
              .startCommsAndHandleRequests()
              .catch(function (t) {
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[socket] startCommsAndHandleRequests failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("launch-socket-start-comms-failed");
              }));
        });
    }
    l.startRegistrationComms = u;
  },
  98,
);
