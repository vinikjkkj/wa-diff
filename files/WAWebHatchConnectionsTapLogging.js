__d(
  "WAWebHatchConnectionsTapLogging",
  [
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchVmConnection",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = {
        accountGeneration: o(
          "WAWebHatchVmConnection",
        ).getHatchVmAccountGeneration(),
        aiSessionId: o(
          "WAWebHatchConnectionsAiSession",
        ).readHatchConnectionsTapAiSessionId(),
      };
      return (
        o("WAWebHatchConnectionsLogging").logHatchConnections(e, t.aiSessionId),
        t
      );
    }
    function s(e, t) {
      t.accountGeneration ===
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
        o("WAWebHatchConnectionsLogging").logHatchConnections(e, t.aiSessionId);
    }
    function u(t) {
      var n = e(
        t === "confirm"
          ? { action: "connection_confirm_tap" }
          : { action: "connection_not_them_tap" },
      );
      return function (e) {
        return s(
          {
            action: "connection_confirm_result",
            confirm_status: o(
              "WAWebHatchConnectionsLogging",
            ).hatchConnectionConfirmStatus(t, e),
          },
          n,
        );
      };
    }
    ((l.logHatchConnectionsTap = e),
      (l.logHatchConnectionsTapResult = s),
      (l.logHatchConnectionConfirmTap = u));
  },
  98,
);
