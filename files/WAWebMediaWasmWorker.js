__d(
  "WAWebMediaWasmWorker",
  [
    "WAGetKaleidoscopeWasm",
    "WAKaleidoscopeClassify",
    "WAKaleidoscopeMp4RepairMux",
    "WAKaleidoscopeProvenance",
    "WAKaleidoscopeProvenanceWrite",
    "WAResultOrError",
    "WAWebMediaWasmWorkerHandlers",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      o("WAWebMediaWasmWorkerHandlers").startMediaWasmWorker(
        "WAWebMediaWasmWorker",
        {
          prewarm: o("WAGetKaleidoscopeWasm").getKaleidoscopeWasm,
          classify: async function (t) {
            var e = t.input,
              n = t.mediaType,
              r = t.rawMimeType,
              a = t.strictValidation,
              i = await o(
                "WAKaleidoscopeClassify",
              ).kaleidoscopeClassifyByMediaType(e, n, r, a);
            return i.success
              ? o("WAResultOrError").makeResult({
                  mimetype: i.value.mimetype,
                  extension: i.value.extension,
                  score: i.value.score,
                  reason: i.value.reason,
                })
              : i;
          },
          mp4RepairMux: function (t) {
            return o("WAKaleidoscopeMp4RepairMux").mp4RepairMux({ input: t });
          },
          detectAiProvenance: function (t) {
            var e = t.allowlists,
              n = t.hints,
              r = t.input,
              a = t.logProvenanceDetails,
              i = t.qpl;
            return o("WAKaleidoscopeProvenance").detectAiProvenanceFromBytes(
              r,
              i,
              n,
              e,
              { logProvenanceDetails: a },
            );
          },
          writeProvenance: function (t) {
            var e = t.fields,
              n = t.hints,
              r = t.input,
              a = t.logProvenanceDetails;
            return o("WAKaleidoscopeProvenanceWrite").provenanceWrite({
              fields: e,
              hints: n,
              input: r,
              logProvenanceDetails: a,
            });
          },
        },
      );
    }
    l.default = e;
  },
  98,
);
