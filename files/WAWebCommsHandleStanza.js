__d(
  "WAWebCommsHandleStanza",
  [
    "WAComms",
    "WALogger",
    "WAWebCommsConnection",
    "WAWebCommsHandleLoggedInStanzaDeferred",
    "WAWebCommsHandleWorkerCompatibleStanza",
    "WAWebHandleStanzaCommon",
    "WAWebOfflineHandler",
    "WAWebOneQueue",
    "WAWebVoipBackendEnqueueCallOfferPlaceholder",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, a, i) {
      a === void 0 && (a = 0);
      var l = o("WAComms").toSocketId(n),
        u = o("WAWebCommsConnection").withInboundStanzaConnection(
          l,
          function () {
            return {
              handled: c(t, l, a, i),
              markProcessed:
                o("WAWebOneQueue").countOfflineStanzaForPullMode(t),
            };
          },
        ),
        d = u.handled,
        m = u.markProcessed,
        p = o("WAWebOfflineHandler").OfflineMessageHandler.countOfflineEnvelope(
          t,
        );
      try {
        var _ = await d;
        if (_ != null) return _;
      } catch (n) {
        var f, g;
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[handleStanza] exception for tag:",
              " type:",
              " id:",
              "",
            ])),
          t.tag,
          (f = t.attrs) == null ? void 0 : f.type,
          (g = t.attrs) == null ? void 0 : g.id,
        ),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[handleStanza] ",
                  "",
                ])),
              r("getErrorSafe")(n).stack,
            )
            .sendLogs("handle-stanza"));
      } finally {
        (m(), p());
      }
      return "NO_ACK";
    }
    async function c(e, t, n, r) {
      var a = e.attrs;
      if (a.offline) {
        var i = parseInt(String(a.t), 10),
          l = parseInt(String(a.offline), 10);
        o("WAWebOfflineHandler").OfflineMessageHandler.newOfflineStanza(
          i,
          n,
          l,
        );
      }
      if (e.tag === "iq") return o("WAWebHandleStanzaCommon").handleIq(e);
      var s = o(
        "WAWebCommsHandleWorkerCompatibleStanza",
      ).handleWorkerCompatibleStanza(e);
      return s != null
        ? s
        : (o(
            "WAWebVoipBackendEnqueueCallOfferPlaceholder",
          ).maybeEnqueueCallOfferPlaceholderFromStanza(e),
          o("WAWebCommsHandleLoggedInStanzaDeferred").handleLoggedInStanza(
            e,
            t,
            d(e, t, r),
          ));
    }
    function d(e, t, n) {
      if (!(e.tag !== "ib" || n == null))
        return { socketId: o("WAComms").toSocketId(t), origin: n };
    }
    l.default = u;
  },
  98,
);
