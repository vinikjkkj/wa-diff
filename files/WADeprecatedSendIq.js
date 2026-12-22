__d(
  "WADeprecatedSendIq",
  [
    "WAAckParser",
    "WAComms",
    "WAErrors",
    "WALogger",
    "WAParseIqResponse",
    "WAResolvable",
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
    function _(t, n, r) {
      return new Promise(function (a) {
        var i = o("WAComms").singletonOrThrowIfUninitialized(
          "deprecatedSendStanzaAndReturnAck",
        );
        if (r != null && !i.isSocketConnected()) {
          a(Promise.reject(new (o("WAErrors").Disconnected)()));
          return;
        }
        var l = r == null ? null : r - Date.now();
        if (l != null && l <= 0) {
          a(Promise.reject(new (o("WAErrors").Offline)()));
          return;
        }
        var s = null,
          u = g(
            t,
            n,
            l == null ? o("WAComms").DEFAULT_SOCKET_ID : i.socketId,
            function (e) {
              (s != null && self.clearTimeout(s), a(e));
            },
          );
        if (
          ((s =
            l == null
              ? null
              : self.setTimeout(function () {
                  (i.removeAckHandler(u),
                    u.resolve(Promise.reject(new (o("WAErrors").Offline)())));
                }, l)),
          i.addAckHandler(u),
          !i.isSocketConnected())
        ) {
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Comms has no open socket, will send stanza when socket opens",
              ])),
          );
          return;
        }
        var c = function (t) {
          (i.removeAckHandler(u), u.resolve(Promise.reject(t)));
        };
        try {
          i.callStanza(t).catch(c);
        } catch (e) {
          c(e);
        }
      });
    }
    async function f(e, t, n, r) {
      var a = r === void 0 ? {} : r,
        i = a.onFrameQueued,
        l = o("WAComms").getComms();
      if (
        !(l instanceof o("WAComms").Comms) ||
        n === o("WAComms").DEFAULT_SOCKET_ID ||
        l.socketId !== n ||
        !l.isSocketConnected()
      )
        return null;
      var u = new (o("WAResolvable").Resolvable)(),
        c = g(e, t, n, function (e) {
          return u.resolve(e);
        });
      (l.addAckHandler(c), u.promise.catch(function () {}));
      try {
        var d = await l.callStanza(e, void 0, n);
        if (d === !1) return null;
        if (d === !0)
          try {
            i == null || i();
          } catch (e) {
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to report a queued frame",
                ])),
            );
          }
        return await u.promise;
      } finally {
        l.removeAckHandler(c);
      }
    }
    function g(e, t, n, r) {
      var a = function (n) {
        var e = o("WAAckParser").AckParser.parse(n);
        return !e.error && o("WAAckParser").ackMatchesTemplate(e.success, t)
          ? n
          : null;
      };
      return {
        type: "ack",
        parseAndTest: a,
        resolve: r,
        stanza: e,
        attachedToSocketId: n,
        orderedId: o("WAComms").getAndIncrementNextOrderedId(),
      };
    }
    function h(e, t) {
      o("WAComms").castSmaxStanza(e, t);
    }
    ((l.deprecatedSendIq = u),
      (l.deprecatedSendIqErrorParser = c),
      (l.deprecatedSendIqIfConnectedWithin = d),
      (l.deprecatedSendIqWithoutRetry = m),
      (l.deprecatedSendStanzaAndWaitForAck = p),
      (l.deprecatedSendStanzaAndReturnAck = _),
      (l.sendStanzaOnSocketAndReturnAck = f),
      (l.deprecatedCastStanza = h));
  },
  98,
);
