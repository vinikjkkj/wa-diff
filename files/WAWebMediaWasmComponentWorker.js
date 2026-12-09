__d(
  "WAWebMediaWasmComponentWorker",
  ["WAWebKaleidoscopeEngine", "WAWebMediaWasmWorkerHandlers"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e;
      o("WAWebMediaWasmWorkerHandlers").startMediaWasmWorker(
        "WAWebMediaWasmComponentWorker",
        {
          prewarm: (e = o("WAWebKaleidoscopeEngine")).prewarmKaleidoscope,
          classify: e.classifyWithKaleidoscope,
          mp4RepairMux: e.mp4RepairMuxWithKaleidoscope,
          detectAiProvenance: e.detectAiProvenanceWithKaleidoscope,
          writeProvenance: e.writeProvenanceWithKaleidoscope,
        },
      );
    }
    l.default = e;
  },
  98,
);
