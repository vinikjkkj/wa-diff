__d(
  "WAWebPrewarmKaleidoscopeClassify",
  ["WAWebMediaWorkerPrewarm", "WAWebMediaWorkerProxy", "WAWebPageLoadLogging"],
  function (t, n, r, o, a, i, l) {
    function e() {
      if (o("WAWebMediaWorkerPrewarm").shouldSkipMediaWorkerPrewarm()) {
        s();
        return;
      }
      (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
        media_worker_start: "boot",
      }),
        o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker(
          "kaleidoscopeClassify",
        ));
    }
    function s() {
      var e = o("WAWebMediaWorkerProxy").onMediaWorkerUse(function () {
        (e(),
          o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
            media_worker_start: "first_media",
          }));
      });
    }
    l.default = e;
  },
  98,
);
