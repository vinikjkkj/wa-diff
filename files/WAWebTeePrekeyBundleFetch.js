__d(
  "WAWebTeePrekeyBundleFetch",
  [
    "WALogger",
    "WAWebTeeInnerHttp",
    "WAWebTeeNodeLease",
    "WAWebTeePrekeyBundleProto",
    "WAWebTeeSession",
    "WAWebUserUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4;
    async function u(e) {
      var t = e.deviceIdentityToken,
        n = e.env,
        r = e.onPhase;
      return o("WAWebTeeSession").withTeeConnection(
        { env: n, onPhase: r },
        function (e) {
          return c({ connection: e, deviceIdentityToken: t, env: n });
        },
      );
    }
    async function c(t) {
      var n,
        a = t.connection,
        i = t.deviceIdentityToken,
        l = t.env,
        u = a.logPhase,
        c = a.nodeToken,
        m = a.nodeTokenFetchedAtMs,
        p = a.reader,
        _ = a.session,
        f = a.socket,
        g = crypto.randomUUID(),
        h = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        y = Date.now(),
        C = o("WAWebTeePrekeyBundleProto").encodeTeeFetchPrekeyBundleRequest({
          deviceIdentityToken: i,
          identifier: g,
          senderDeviceId: h.getDeviceId(),
          senderJid: o("WAWebUserUtils").getMeLidUserOrThrow(),
        }),
        b = _.tlsEncapsulate(
          o("WAWebTeeInnerHttp").buildFetchPrekeyBundleRequest(C),
        );
      if (b == null)
        throw r("err")(
          "RA-TLS session refused to encapsulate the prekey-bundle request",
        );
      (f.send(b),
        u("prekey-bundle.sent", {
          deviceIdentityTokenLength: i.length,
          requestBytes: C.length,
        }));
      var v = await o("WAWebTeeSession").readInnerHttpReply({
          deadlineAtMs: Date.now() + s,
          parse: d,
          reader: p,
          session: _,
          timeoutMessage: "TEE sent no prekey bundle within " + s + " ms",
        }),
        S = Date.now() - y;
      if ((u("prekey-bundle.reply", { kind: v.kind }), v.kind === "refused"))
        throw r("err")(
          "TEE refused the prekey-bundle request with HTTP " +
            v.httpStatus +
            ": " +
            v.body,
        );
      if (v.kind === "no-bundle") {
        var R, L, E;
        throw r("err")(
          "TEE ended the prekey-bundle stream without a bundle (last frame status " +
            ((R = o("WAWebTeeSession").describeTeeResponseStatus(
              (L = v.lastFrame) == null ? void 0 : L.status,
            )) != null
              ? R
              : "none") +
            ", identifier " +
            (((E = v.lastFrame) == null ? void 0 : E.identifier) === g
              ? "matches"
              : "differs") +
            ")",
        );
      }
      var k = v.bundle,
        I = v.frame,
        T = o("WAWebTeeNodeLease").createTeeNodeLease({
          bundle: k,
          fetchedAtMs: m,
          nodeToken: c,
        }),
        D = {
          deviceId: k.deviceId,
          env: l,
          expiresInMs: T.fetchedAtMs + T.ttlMs - Date.now(),
          identifierMatches: I.identifier === g,
          nodeTokenLength: c.length,
          registrationId: k.registrationId,
          roundTripMs: S,
          signedPrekeyId: k.signedPrekeyId,
          status: o("WAWebTeeSession").describeTeeResponseStatus(I.status),
          teeIkId: T.teeIkId,
        };
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[TEE][prekey-bundle] fetched status=",
              " roundTripMs=",
              "",
            ])),
          (n = D.status) != null ? n : "none",
          S,
        ),
        D
      );
    }
    function d(e) {
      var t = o("WAWebTeeInnerHttp").readInnerHttpStream(e);
      if (t == null) return null;
      if (t.status !== 200)
        return t.complete
          ? { body: m(t.chunks), httpStatus: t.status, kind: "refused" }
          : null;
      var n = t.chunks.map(
          o("WAWebTeePrekeyBundleProto").decodeTeeFetchPrekeyBundleFrame,
        ),
        r = n.find(function (e) {
          return e.bundle != null;
        });
      return (r == null ? void 0 : r.bundle) != null
        ? { bundle: r.bundle, frame: r, kind: "bundle" }
        : t.complete
          ? { kind: "no-bundle", lastFrame: n.at(-1) }
          : null;
    }
    function m(e) {
      var t = new TextDecoder();
      return (
        e
          .map(function (e) {
            return t.decode(e, { stream: !0 });
          })
          .join("") + t.decode()
      );
    }
    l.fetchTeePrekeyBundle = u;
  },
  98,
);
