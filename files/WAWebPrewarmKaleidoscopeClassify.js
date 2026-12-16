__d(
  "WAWebPrewarmKaleidoscopeClassify",
  [
    "WAWebABPropsCache",
    "WAWebCommsGating",
    "WAWebMediaWorkerProxy",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      if (
        !s() ||
        o("WAWebSocketModel").Socket.state ===
          o("WAWebSocketConstants").SOCKET_STATE.CONNECTED
      ) {
        o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker(
          "kaleidoscopeClassify",
        );
        return;
      }
      var e = function () {
        o("WAWebSocketModel").Socket.state ===
          o("WAWebSocketConstants").SOCKET_STATE.CONNECTED &&
          (o("WAWebSocketModel").Socket.off("change:state", e),
          o("WAWebMediaWorkerProxy").prewarmMediaWasmWorker(
            "kaleidoscopeClassify",
          ));
      };
      o("WAWebSocketModel").Socket.on("change:state", e);
    }
    function s() {
      return (
        r("justknobx")._("1018") &&
        o("WAWebABPropsCache").isABPropConfigsReady() &&
        o("WAWebCommsGating").isCommsInWorker()
      );
    }
    l.default = e;
  },
  98,
);
