__d(
  "WAWebMediaWorkerPrewarm",
  [
    "WAWebABPropsCache",
    "WAWebCmd",
    "WAWebCommsGating",
    "WAWebMediaWorkerProxy",
    "WAWebPonyfillsIdleCallback",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2e3;
    function s() {
      return (
        r("justknobx")._("1018") &&
        o("WAWebABPropsCache").isABPropConfigsReady() &&
        o("WAWebCommsGating").isCommsInWorker()
      );
    }
    function u() {
      s() || o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker("mp4RepairMux");
    }
    function c() {
      s() &&
        d(function () {
          m(function () {
            o("WAWebPonyfillsIdleCallback").requestIdleCallback(p, {
              timeout: e,
            });
          });
        });
    }
    function d(e) {
      if (o("WAWebCmd").Cmd.isOfflineDeliveryEnd) {
        e();
        return;
      }
      o("WAWebCmd").Cmd.once("offline_delivery_end_from_bridge", e);
    }
    function m(e) {
      if (document.visibilityState === "visible") {
        e();
        return;
      }
      var t = function () {
        document.visibilityState === "visible" &&
          (document.removeEventListener("visibilitychange", t), e());
      };
      document.addEventListener("visibilitychange", t);
    }
    function p() {
      (o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker(
        "kaleidoscopeClassify",
      ),
        o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker("mp4RepairMux"));
    }
    ((l.shouldSkipMediaWorkerPrewarm = s),
      (l.prewarmMp4RepairMuxAfterOfflineDelivery = u),
      (l.prewarmMediaWorkerAfterLaunch = c));
  },
  98,
);
