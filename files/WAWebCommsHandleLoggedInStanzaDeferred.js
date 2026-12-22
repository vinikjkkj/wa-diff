__d(
  "WAWebCommsHandleLoggedInStanzaDeferred",
  ["WAWebCommsConnection", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("WAWebCommsHandleLoggedInStanza").__setRef(
        "WAWebCommsHandleLoggedInStanzaDeferred",
      ),
      s = null,
      u = null;
    async function c() {
      return (
        u == null &&
          (u = e.load().then(function (e) {
            return ((s = e), e);
          })),
        u
      );
    }
    async function d(e, t, n) {
      if (s != null) return s.handleLoggedInStanza(e, t, n);
      var r = o("WAWebCommsConnection").withInboundStanzaConnection(
          t,
          o("WAWebCommsConnection").getInboundCommsConnection,
        ),
        a = await c();
      return o("WAWebCommsConnection").withInboundStanzaConnection(
        t,
        function () {
          return a.handleLoggedInStanza(e, t, n);
        },
        r,
      );
    }
    l.handleLoggedInStanza = d;
  },
  98,
);
