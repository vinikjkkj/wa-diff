__d(
  "WAWebHatchConnectionsTapLogging",
  [
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchVmConnection",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = {
        accountGeneration: o(
          "WAWebHatchVmConnection",
        ).getHatchVmAccountGeneration(),
        aiSessionId: o(
          "WAWebHatchConnectionsAiSession",
        ).readHatchConnectionsTapAiSessionId(),
        entryPoint: t,
      };
      return (
        o("WAWebHatchConnectionsLogging").logHatchConnections(
          e,
          n.aiSessionId,
          t,
        ),
        n
      );
    }
    function s(e, t, n) {
      var r = u(t) ? n : e;
      r != null &&
        o("WAWebHatchConnectionsLogging").logHatchConnections(
          r,
          t.aiSessionId,
          t.entryPoint,
        );
    }
    function u(e) {
      return (
        e.accountGeneration !==
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function c(t, n) {
      var r = e(
        t === "confirm"
          ? { action: "connection_confirm_tap" }
          : { action: "connection_not_them_tap" },
        n,
      );
      return function (e) {
        var n = o("WAWebHatchConnectionsLogging").hatchConnectionConfirmStatus(
          t,
          e,
        );
        s(
          {
            action: "connection_confirm_result",
            confirm_status: n,
            failure_reason: o(
              "WAWebHatchConnectionsLogging",
            ).hatchConnectionFailureReason(n, e.failureClass),
          },
          r,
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
