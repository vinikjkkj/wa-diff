__d(
  "WAWebDeprecatedSendIqMainThread",
  [
    "WADeprecatedSendIq",
    "WAWebCommsGating",
    "WAWebDeprecatedSendIqWorkerProxy",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      deprecatedSendStanzaAndReturnAck: function (t, n, r) {
        return o("WAWebCommsGating").isCommsInWorker()
          ? o(
              "WAWebDeprecatedSendIqWorkerProxy",
            ).deprecatedSendStanzaAndReturnAck(t, n, r)
          : r == null
            ? o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(t, n)
            : r(function () {
                return o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(
                  t,
                  n,
                );
              });
      },
    };
    l.deprecatedSendIqMainThread = e;
  },
  98,
);
