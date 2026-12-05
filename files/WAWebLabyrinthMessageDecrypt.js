__d(
  "WAWebLabyrinthMessageDecrypt",
  [
    "WAResultOrError",
    "WAWebLabyrinthWasmDecryptMessage",
    "WAWebProtobufsWeb.pb",
    "decodeProtobuf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.encryptedMessage,
        n = e.epochs,
        r = e.messageEpochAnonId,
        o = e.plainChatJid,
        a = n.find(function (e) {
          return e.epochAnonId === r;
        }),
        i = t.encryptionVersion,
        l = t.messageId,
        u = t.offlineThreadingId,
        c = t.timestampMs;
      return {
        encryptionVersion: i,
        epochAnonId: r,
        messageId: l,
        offlineThreadingId: u,
        restoreResult: await s(t, a, o),
        timestampMs: c,
      };
    }
    async function s(e, t, n) {
      var r = e.encryptedPayload,
        a = e.encryptionVersion;
      if ((r.success && r.value == null) || a == null)
        return o("WAResultOrError").makeError({ kind: "missing-payload" });
      if (t == null)
        return o("WAResultOrError").makeError({ kind: "missing-epoch-key" });
      var i = t.epochAnonId,
        l = t.epochRootKey;
      if (!r.success) return u("decode-ciphertext", r.error);
      var s = r.value;
      if (s == null)
        return o("WAResultOrError").makeError({ kind: "missing-payload" });
      var c;
      try {
        c = await o("WAWebLabyrinthWasmDecryptMessage").decryptMessageWasm({
          ciphertext: s,
          encryptionVersion: a,
          epochAnonId: i,
          epochRootKey: l,
          threadId: n,
        });
      } catch (e) {
        return u("decrypt", e);
      }
      if (!c.success)
        return o("WAResultOrError").makeError({
          error: c.error,
          kind: "decrypt-message-error",
        });
      try {
        var d = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsWeb.pb").WebMessageInfoSpec,
          c.value.plaintext,
        );
        return o("WAResultOrError").makeResult({ webMessageInfo: d });
      } catch (e) {
        return u("decode-protobuf", e);
      }
    }
    function u(e, t) {
      return o("WAResultOrError").makeError({
        error: r("getErrorSafe")(t),
        kind: "message-processing-error",
        stage: e,
      });
    }
    l.decryptLabyrinthMessageUnderItsEpoch = e;
  },
  98,
);
