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
    function s(e, t, n) {
      var r = u(t) ? n : e;
      r != null &&
        o("WAWebHatchConnectionsLogging").logHatchConnections(r, t.aiSessionId);
    }
    function u(e) {
      return (
        e.accountGeneration !==
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function c(t) {
      var n = e(
        t === "confirm"
          ? { action: "connection_confirm_tap" }
          : { action: "connection_not_them_tap" },
      );
      return function (e) {
        var r = o("WAWebHatchConnectionsLogging").hatchConnectionConfirmStatus(
          t,
          e,
        );
        s(
          {
            action: "connection_confirm_result",
            confirm_status: r,
            failure_reason: o(
              "WAWebHatchConnectionsLogging",
            ).hatchConnectionFailureReason(r, e.failureClass),
          },
          n,
          {
            action: "connection_confirm_result",
            confirm_status: "failed",
            failure_reason: "cancelled",
          },
        );
      };
    }
    ((l.logHatchConnectionsTap = e),
      (l.logHatchConnectionsTapResult = s),
      (l.hasHatchVmAccountChangedSince = u),
      (l.logHatchConnectionConfirmTap = c));
  },
  98,
);
