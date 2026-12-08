__d(
  "WAWebLabyrinthPendingAddPeerPayload",
  [
    "WAResultOrError",
    "WATimeUtils",
    "WAWebDbEncryptionKey",
    "WAWebLabyrinthAddPeerPayloadCopy",
    "WAWebLabyrinthFailureLogger",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebODS",
    "WAWebUserPrefsIndexedDBStorage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 16,
      s = null,
      u = 0;
    async function c(e) {
      if (((s = e), (u += 1), e == null)) {
        await o("WAWebLabyrinthAddPeerPayloadCopy").deleteAddPeerPayloadCopy();
        return;
      }
      var t = await f(e);
      s === e &&
        ((await g(t)) ||
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.pairing.copy_write_failed",
          ));
    }
    async function d() {
      var e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebLabyrinthAddPeerPayloadCopy").ADD_PEER_PAYLOAD_COPY_KEY,
      );
      if (e == null) return o("WAResultOrError").makeResult(!1);
      var t = u;
      if (
        !(await o(
          "WAWebLabyrinthAddPeerPayloadCopy",
        ).deleteAddPeerPayloadCopy()) ||
        s != null
      )
        return o("WAResultOrError").makeResult(!1);
      try {
        var n = await h(e);
        return u !== t
          ? o("WAResultOrError").makeResult(!1)
          : ((s = n), o("WAResultOrError").makeResult(!0));
      } catch (e) {
        return o("WAResultOrError").makeError({ error: r("getErrorSafe")(e) });
      }
    }
    function m() {
      return s != null;
    }
    function p() {
      var e = s;
      return ((s = null), e);
    }
    function _(e) {
      s != null || (s = e);
    }
    async function f(e) {
      try {
        var t = await Promise.all([y(e.advSecret), y(e.sealedPayload)]),
          n = t[0],
          a = t[1];
        return o("WAResultOrError").makeResult({
          advSecret: n,
          capturedAtMs: o("WATimeUtils").fromMillisTime(e.capturedAt),
          sealedPayload: a,
        });
      } catch (e) {
        return o("WAResultOrError").makeError({ error: r("getErrorSafe")(e) });
      }
    }
    async function g(e) {
      if (!e.success)
        return (
          o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e.error.error)
            .mustfix(
              "[labyrinth-companion-onboarding] encrypting the pairing payload copy failed",
            ),
          await o(
            "WAWebLabyrinthAddPeerPayloadCopy",
          ).deleteAddPeerPayloadCopy(),
          !1
        );
      try {
        return (
          await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebLabyrinthAddPeerPayloadCopy").ADD_PEER_PAYLOAD_COPY_KEY,
            e.value,
          ),
          !0
        );
      } catch (e) {
        return (
          o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix(
              "[labyrinth-companion-onboarding] writing the pairing payload copy failed",
            ),
          !1
        );
      }
    }
    async function h(e) {
      var t,
        n = await Promise.all([C(e.advSecret), C(e.sealedPayload)]),
        r = n[0],
        a = n[1];
      return {
        advSecret: o("WAWebLabyrinthOpaqueTypes").makeAdvSecret(r),
        capturedAt: o("WATimeUtils").castToMillisTime(
          (t = e.capturedAtMs) != null ? t : 0,
        ),
        sealedPayload: o(
          "WAWebLabyrinthOpaqueTypes",
        ).makeSealedAddPeerDevicePayload(a),
      };
    }
    async function y(t) {
      var n = new Uint8Array(e);
      self.crypto.getRandomValues(n);
      var r = await self.crypto.subtle.encrypt(
        { iv: n, name: o("WAWebDbEncryptionKey").DB_ENCRYPTION_CIPHER },
        b(),
        t,
      );
      return { ciphertext: r, iv: n.buffer };
    }
    function C(e) {
      var t = e.ciphertext,
        n = e.iv;
      return self.crypto.subtle.decrypt(
        { iv: n, name: o("WAWebDbEncryptionKey").DB_ENCRYPTION_CIPHER },
        b(),
        t,
      );
    }
    function b() {
      return o("WAWebDbEncryptionKey").DbEncKeyStore.getEncKeys()[0].key;
    }
    ((l.holdAddPeerPayload = c),
      (l.restoreAddPeerPayload = d),
      (l.hasAddPeerPayload = m),
      (l.takeAddPeerPayload = p),
      (l.putBackAddPeerPayload = _));
  },
  98,
);
