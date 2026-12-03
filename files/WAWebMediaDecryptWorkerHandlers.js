__d(
  "WAWebMediaDecryptWorkerHandlers",
  ["WATransferableResult", "WAWebWorkerQplProxy", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebCryptoDecryptMediaWorker").__setRef(
      "WAWebMediaDecryptWorkerHandlers",
    );
    function s() {
      return {
        decryptMedia: async function (n) {
          var t = n.ciphertextHmac,
            r = n.encKey,
            a = n.expectedPlaintextHash,
            i = n.iv,
            l = n.macKey,
            s = n.serializedDownloadQpl,
            u = self.performance.now(),
            c =
              s == null
                ? null
                : o("WAWebWorkerQplProxy").createWorkerQplProxy(s);
          c == null || c.addPoint("compound_worker_module_load_start");
          var d = await e.load();
          c == null || c.addPoint("compound_worker_module_load_end");
          var m = await d({
              ciphertextHmac: t,
              encKey: r,
              expectedPlaintextHash: a,
              iv: i,
              macKey: l,
            }),
            p = self.performance.now() - u;
          return o("WATransferableResult").withTransferables(
            { plaintext: m, workerDurationMs: p },
            [m],
          );
        },
      };
    }
    l.createMediaDecryptWorkerHandlers = s;
  },
  98,
);
