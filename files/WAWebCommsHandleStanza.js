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
    async function u(t, n, a) {
      a === void 0 && (a = 0);
      var i = o("WAComms").toSocketId(n),
        l = o("WAWebCommsConnection").withInboundStanzaConnection(
          i,
          function () {
            return {
              handled: c(t, i, a),
              markProcessed:
                o("WAWebOneQueue").countOfflineStanzaForPullMode(t),
            };
          },
        ),
        u = l.handled,
        d = l.markProcessed,
        m = o("WAWebOfflineHandler").OfflineMessageHandler.countOfflineEnvelope(
          t,
        );
      try {
        var p = await u;
        if (p != null) return p;
      } catch (n) {
        var _, f;
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[handleStanza] exception for tag:",
              " type:",
              " id:",
              "",
            ])),
          t.tag,
          (_ = t.attrs) == null ? void 0 : _.type,
          (f = t.attrs) == null ? void 0 : f.id,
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
        (d(), m());
      }
      return "NO_ACK";
    }
    async function c(e, t, n) {
      var r = e.attrs;
      if (r.offline) {
        var a = parseInt(String(r.t), 10),
          i = parseInt(String(r.offline), 10);
        o("WAWebOfflineHandler").OfflineMessageHandler.newOfflineStanza(
          a,
          n,
          i,
        );
      }
      if (e.tag === "iq") return o("WAWebHandleStanzaCommon").handleIq(e);
      var l = o(
        "WAWebCommsHandleWorkerCompatibleStanza",
      ).handleWorkerCompatibleStanza(e);
      return l != null
        ? l
        : (o(
            "WAWebVoipBackendEnqueueCallOfferPlaceholder",
          ).maybeEnqueueCallOfferPlaceholderFromStanza(e),
          o("WAWebCommsHandleLoggedInStanzaDeferred").handleLoggedInStanza(
            e,
            t,
          ));
    }
    l.default = u;
  },
  98,
);
