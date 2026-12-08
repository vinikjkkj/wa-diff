__d(
  "WAWebDeprecatedSendIqWorker",
  ["WADeprecatedSendIq"],
  function (t, n, r, o, a, i, l) {
    var e = {
      deprecatedSendStanzaAndReturnAck: function (t, n, r) {
        return r == null
          ? o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(t, n)
          : r(function () {
              return o("WADeprecatedSendIq").deprecatedSendStanzaAndReturnAck(
                t,
                n,
              );
            });
      },
    };
    l.deprecatedSendIqWorker = e;
  },
  98,
);
