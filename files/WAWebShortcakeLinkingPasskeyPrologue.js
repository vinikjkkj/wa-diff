__d(
  "WAWebShortcakeLinkingPasskeyPrologue",
  [
    "JSResource",
    "WABase64",
    "WALogger",
    "WAPromiseTimeout",
    "WASmaxMdGetRefRPC",
    "WASmaxMdSetPasskeyPrologueRPC",
    "WAWebCompanionPlatformType",
    "WAWebODS",
    "WAWebShortcakeLinkingApi",
    "WAWebShortcakeLinkingHandoffProof",
    "WAWebShortcakeLinkingPqGating",
    "WAWebShortcakeLinkingRequestOptionsCache",
    "err",
    "getErrorSafe",
    "unsafeCast",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = r("JSResource")("WAGetShortcakeInitiator").__setRef(
        "WAWebShortcakeLinkingPasskeyPrologue",
      ),
      f = 1e4;
    async function g(t) {
      var n;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake prologue: starting WebAuthn assertion",
          ])),
      );
      var a = (n = self.navigator) == null ? void 0 : n.credentials;
      if (a == null)
        throw r("err")("Shortcake prologue: WebAuthn not available");
      var i = new TextDecoder().decode(t),
        l = JSON.parse(i);
      if (
        (l.challenge != null &&
          (l.challenge = o("WABase64").decodeB64UrlSafe(l.challenge)),
        Array.isArray(l.allowCredentials))
      )
        for (var s of l.allowCredentials)
          s.id != null && (s.id = o("WABase64").decodeB64UrlSafe(s.id));
      var u = await a.get({ publicKey: l });
      if (u == null || u.type !== "public-key")
        throw r("err")(
          "Shortcake prologue: WebAuthn ceremony returned no credential",
        );
      var c = r("unsafeCast")(u),
        d = c.rawId,
        m = c.response,
        p = {
          id: c.id,
          rawId: o("WABase64").encodeB64UrlSafe(d),
          type: c.type,
          response: {
            clientDataJSON: o("WABase64").encodeB64UrlSafe(m.clientDataJSON),
            authenticatorData: o("WABase64").encodeB64UrlSafe(
              m.authenticatorData,
            ),
            signature: o("WABase64").encodeB64UrlSafe(m.signature),
            userHandle: m.userHandle
              ? o("WABase64").encodeB64UrlSafe(m.userHandle)
              : null,
          },
        },
        _ = new TextEncoder().encode(JSON.stringify(p));
      return { assertionJson: _, credentialId: new Uint8Array(d) };
    }
    async function h() {
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake prologue: requesting CompanionRef",
          ])),
      );
      var e = await o("WASmaxMdGetRefRPC").sendGetRefRPC();
      if (e.name !== "GetRefResponseSuccess")
        throw r("err")("Shortcake prologue: GetRef IQ failed");
      var t = e.value.refElementValue;
      return new TextDecoder().decode(t);
    }
    function y(e) {
      e: {
        if (e === "no_webassembly") {
          r("WAWebODS").incr(
            "web.shortcake.pq.binding_load_failed.no_webassembly",
          );
          break e;
        }
        if (e === "fetch_failed") {
          r("WAWebODS").incr(
            "web.shortcake.pq.binding_load_failed.fetch_failed",
          );
          break e;
        }
        if (e === "compile_failed") {
          r("WAWebODS").incr(
            "web.shortcake.pq.binding_load_failed.compile_failed",
          );
          break e;
        }
        if (e === "instantiate_failed") {
          r("WAWebODS").incr(
            "web.shortcake.pq.binding_load_failed.instantiate_failed",
          );
          break e;
        }
        if (e === "timed_out") {
          r("WAWebODS").incr("web.shortcake.pq.binding_load_failed.timed_out");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function C(e) {
      e: {
        if (e === "dual") {
          r("WAWebODS").incr("web.shortcake.pq.offer.dual");
          break e;
        }
        if (e === "pq_only") {
          r("WAWebODS").incr("web.shortcake.pq.offer.pq_only");
          break e;
        }
        if (e === "classic_fallback") {
          r("WAWebODS").incr("web.shortcake.pq.offer.classic_fallback");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    async function b() {
      var e;
      try {
        e = await o("WAPromiseTimeout").promiseTimeout(
          _.load(),
          f,
          "Shortcake initiator loader fetch timed out",
        );
      } catch (e) {
        return (
          r("WAWebODS").incr(
            "web.shortcake.pq.binding_load_failed.loader_fetch_failed",
          ),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Shortcake initiator loader did not fetch",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("wa-ice", "wa_app_compromise", "shortcake")
            .sendLogs("shortcake-pq-binding-load-failed"),
          null
        );
      }
      try {
        return await e.getShortcakeInitiator();
      } catch (t) {
        return (
          t instanceof e.ShortcakeInitiatorLoadError && y(t.reason),
          null
        );
      }
    }
    async function v(e, t) {
      var n = await e;
      if (n == null) {
        if (t)
          throw r("err")(
            "Shortcake prologue: initiator did not load and classic is off",
          );
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "Shortcake prologue: initiator did not load, sending a classic offer",
            ])),
        ),
          C("classic_fallback"));
        return;
      }
      var a = t ? "pq_only" : "dual";
      return (C(a), { initiator: n, offer: a });
    }
    async function S() {
      o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "Shortcake prologue: starting",
          ])),
      );
      try {
        var e = o("WAWebShortcakeLinkingPqGating").isShortcakePqOfferEnabled(),
          t = o(
            "WAWebShortcakeLinkingPqGating",
          ).isShortcakeClassicOfferDisabled(),
          n = e ? b() : null,
          a = await o(
            "WAWebShortcakeLinkingRequestOptionsCache",
          ).getRequestOptions(),
          i = await g(a),
          l = i.assertionJson,
          s = i.credentialId,
          u = await h(),
          c = n == null ? void 0 : await v(n, t),
          _ = await o("WAWebShortcakeLinkingApi").initializeShortcakeLinking(
            u,
            r("WAWebCompanionPlatformType")(),
            c,
          ),
          f = o("WAWebShortcakeLinkingHandoffProof")
            .getHandoffKeyHolder()
            .peek(),
          y = void 0;
        if (f != null) {
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake prologue: including pairing handoff proof",
              ])),
          );
          var C = await o(
            "WAWebShortcakeLinkingHandoffProof",
          ).computePairingHandoffProof(f, _);
          ((y = { pairingHandoffProofElementValue: new Uint8Array(C) }),
            c != null &&
              o("WAWebShortcakeLinkingApi").setPairingHandoffSalt(
                new Uint8Array(
                  await o(
                    "WAWebShortcakeLinkingHandoffProof",
                  ).computeHandoffSalt(f),
                ),
              ));
        }
        (await o("WASmaxMdSetPasskeyPrologueRPC").sendSetPasskeyPrologueRPC({
          credentialIdElementValue: s,
          webauthnAssertionElementValue: l,
          prologuePayloadElementValue: new Uint8Array(_),
          pairingHandoffProofArgs: y,
        }),
          f != null &&
            (o("WAWebShortcakeLinkingApi").setSkipHandoffUx(),
            o("WAWebShortcakeLinkingHandoffProof")
              .getHandoffKeyHolder()
              .clear()),
          o("WAWebShortcakeLinkingApi").markPrologueSent(),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Shortcake prologue: IQ sent -> WaitingForPrimaryIdentity",
              ])),
          ));
      } catch (e) {
        throw (
          o(
            "WAWebShortcakeLinkingRequestOptionsCache",
          ).clearCachedRequestOptions(),
          o("WAWebShortcakeLinkingApi").cancelShortcakeLinking(),
          e
        );
      }
    }
    l.executePasskeyPrologue = S;
  },
  98,
);
