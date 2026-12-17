__d(
  "WADeprecatedSendIq",
  [
    "Promise",
    "WAAckParser",
    "WAComms",
    "WAErrors",
    "WALogger",
    "WAParseIqResponse",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t) {
      return o("WAComms")
        .sendIq(e, !1)
        .then(function (e) {
          return o("WAParseIqResponse").parseIqResponse(e, t);
        });
    }
    function c(e, t, n) {
      return o("WAComms")
        .sendIq(e, !1)
        .then(function (e) {
          return o("WAParseIqResponse").parseIqResponse(e, t, n);
        });
    }
    function d(e, t, n) {
      return o("WAComms")
        .sendIq(e, !1, n)
        .then(function (e) {
          return o("WAParseIqResponse").parseIqResponse(e, t);
        });
    }
    function m(e, t) {
      return o("WAComms")
        .sendIq(e, !0)
        .then(function (e) {
          return o("WAParseIqResponse").parseIqResponse(e, t);
        });
    }
    function p(e, t) {
      return _(e, t).then(function () {});
    }
    function _(t, r, a) {
      return new (s || (s = n("Promise")))(function (i) {
        var l = o("WAComms").singletonOrThrowIfUninitialized(
          "deprecatedSendStanzaAndReturnAck",
        );
        if (a != null && !l.isSocketConnected()) {
          i(
            (s || (s = n("Promise"))).reject(
              new (o("WAErrors").Disconnected)(),
            ),
          );
          return;
        }
        var u = a == null ? null : a - Date.now();
        if (u != null && u <= 0) {
          i((s || (s = n("Promise"))).reject(new (o("WAErrors").Offline)()));
          return;
        }
        var c = function (t) {
            var e = o("WAAckParser").AckParser.parse(t);
            return !e.error && o("WAAckParser").ackMatchesTemplate(e.success, r)
              ? t
              : null;
          },
          d = null,
          m = {
            type: "ack",
            parseAndTest: c,
            resolve: function (t) {
              (d != null && self.clearTimeout(d), i(t));
            },
            stanza: t,
            attachedToSocketId:
              u == null ? o("WAComms").DEFAULT_SOCKET_ID : l.socketId,
            orderedId: o("WAComms").getAndIncrementNextOrderedId(),
          };
        if (
          ((d =
            u == null
              ? null
              : self.setTimeout(function () {
                  (l.removeAckHandler(m),
                    m.resolve(
                      (s || (s = n("Promise"))).reject(
                        new (o("WAErrors").Offline)(),
                      ),
                    ));
                }, u)),
          l.addAckHandler(m),
          !l.isSocketConnected())
        ) {
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Comms has no open socket, will send stanza when socket opens",
              ])),
          );
          return;
        }
        l.callStanza(t).catch(function (e) {
          (l.removeAckHandler(m),
            m.resolve((s || (s = n("Promise"))).reject(e)));
        });
      });
    }
    function f(e, t) {
      o("WAComms").castSmaxStanza(e, t);
    }
    ((l.deprecatedSendIq = u),
      (l.deprecatedSendIqErrorParser = c),
      (l.deprecatedSendIqIfConnectedWithin = d),
      (l.deprecatedSendIqWithoutRetry = m),
      (l.deprecatedSendStanzaAndWaitForAck = p),
      (l.deprecatedSendStanzaAndReturnAck = _),
      (l.deprecatedCastStanza = f));
  },
  98,
);
