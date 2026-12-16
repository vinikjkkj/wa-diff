__d(
  "WAWebDebugSmax",
  ["JSResourceForInteraction", "WAComms"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t,
        n = e.failClosedOnOutgoingError,
        o = e.mockFilePath,
        a = e.mockName,
        i = e.response,
        l = e.variables,
        s = await r("JSResourceForInteraction")("WAWebCommsE2ESmaxMockInjector")
          .__setRef("WAWebDebugSmax")
          .load(),
        u = s,
        c = i == null ? {} : ((t = {}), (t[a] = i), t);
      (await u.init({
        failClosedOnOutgoingError: n,
        mockFilePaths: [o],
        responseMap: c,
        variables: l,
      }),
        u.start(a));
    }
    e.doc = "Initialize a smax runner instance in debug";
    async function s() {
      var e = await r("JSResourceForInteraction")(
        "WAWebCommsE2ESmaxMockInjector",
      )
        .__setRef("WAWebDebugSmax")
        .load();
      return e;
    }
    s.doc = "Get the global smax runner instance in debug";
    async function u(e) {
      var t = await r("JSResourceForInteraction")(
        "WAWebCommsE2ESmaxMockInjector",
      )
        .__setRef("WAWebDebugSmax")
        .load();
      return t.receiveServerStanzaXml(e);
    }
    u.doc =
      "Inject a server stanza from XML into the inbound pipeline (WAP-encodes via smax, decodes, then handleStanza)";
    var c = {
      initSmaxRunner: e,
      getSmaxRunner: s,
      receiveServerStanzaXml: u,
      sendSmaxStanza: o("WAComms").sendSmaxStanza,
    };
    l.default = c;
  },
  98,
);
