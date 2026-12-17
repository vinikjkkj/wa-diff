__d(
  "WAWebDeprecatedSendIqMainThread",
  [
    "WADeprecatedSendIq",
    "WAWebCommsGating",
    "WAWebDeprecatedSendIqWorkerProxy",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      deprecatedSendStanzaAndReturnAck: function (t, n, r, a) {
        if (o("WAWebCommsGating").isCommsInWorker())
          return o(
            "WAWebDeprecatedSendIqWorkerProxy",
          ).deprecatedSendStanzaAndReturnAck(t, n, r, a);
        var e = function () {
          return a == null
            ? o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(t, n)
            : o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(t, n, a);
        };
        return r == null ? e() : r(e);
      },
    };
    l.deprecatedSendIqMainThread = e;
  },
  98,
);
