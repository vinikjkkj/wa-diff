__d(
  "WhatsAppRelayEnvironmentFactory",
  ["RelayAPIConfig", "configureRelayForWWW", "err", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    r("configureRelayForWWW")();
    var e = {
        execute: function (t) {
          return o("relay-runtime").Observable.create(function (e) {
            e.error(
              r("err")(
                "WhatsAppRelayEnvironment has no network, so it can't run %s: use a WA Web Relay environment",
                t.name,
              ),
            );
          });
        },
      },
      s = new Map();
    function u(t, n) {
      var r = n == null ? t : t + ":" + n,
        a = s.get(r);
      return (
        a == null &&
          ((a = {
            actorID: t,
            environment: new (o("relay-runtime").Environment)({
              configName: "WhatsAppRelayEnvironment",
              network: e,
              options: { actorID: t },
              store: new (o("relay-runtime").Store)(
                new (o("relay-runtime").RecordSource)(),
              ),
            }),
          }),
          s.set(r, a)),
        a.environment
      );
    }
    var c = {
        commitLocalUpdateForEachEnvironment: function (t) {
          var e = function () {
            var e = n.actorID,
              r = n.environment;
            r.commitUpdate(function (n) {
              t(e, r, n);
            });
          };
          for (var n of s.values()) e();
        },
        defaultEnvironment: u(r("RelayAPIConfig").actorID),
        getForActorID: u,
      },
      d = c;
    l.default = d;
  },
  98,
);
