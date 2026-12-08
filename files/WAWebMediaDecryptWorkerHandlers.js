__d(
  "WAWebMediaDecryptWorkerHandlers",
  ["WATransferableResult", "WAWebCryptoDecryptMediaWorker"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return {
        decryptMedia: async function (t) {
          var e = t.ciphertextHmac,
            n = t.encKey,
            a = t.expectedPlaintextHash,
            i = t.iv,
            l = t.macKey,
            s = self.performance.now(),
            u = await r("WAWebCryptoDecryptMediaWorker")({
              ciphertextHmac: e,
              encKey: n,
              expectedPlaintextHash: a,
              iv: i,
              macKey: l,
            }),
            c = self.performance.now() - s;
          return o("WATransferableResult").withTransferables(
            { plaintext: u, workerDurationMs: c },
            [u],
          );
        },
      };
    }
    l.createMediaDecryptWorkerHandlers = e;
  },
  98,
);
