__d(
  "WAWebEmployeePendingActions",
  [
    "WALogger",
    "WAWebApi",
    "WAWebCmd",
    "WAWebEmployeePendingActionBusy",
    "WAWebEmployeePendingActionPort",
    "WAWebEmployeePendingActionStore",
    "WAWebEmployeePendingActionUsage",
    "WAWebEmployeePendingDraftSnapshot",
    "WAWebEmployeePendingGroupAction",
    "WAWebEmployeePendingSendAction",
    "WAWebExecApiCmd",
    "WAWebLinkActionParam",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "offline_delivery_end_from_bridge",
      c = null,
      d = new Set();
    function m() {
      if (c == null) {
        var e = o("WAWebLinkActionParam").takeStrippedLinkAction(),
          t =
            e != null
              ? o("WAWebEmployeePendingActionStore").readLinkAction(e)
              : null;
        ((t == null ? void 0 : t.kind) === "send" &&
          o("WAWebEmployeePendingDraftSnapshot").startDraftSnapshot(),
          t != null &&
            o("WAWebEmployeePendingActionBusy").tryHoldTab(t.nonce) &&
            C(t, "url"),
          (c = _(function () {
            return o("WAWebEmployeePendingActionPort").connectPendingActionPort(
              f,
            );
          })));
      }
    }
    function p() {
      (c == null || c(), (c = null), d.clear());
    }
    function _(e) {
      var t = null,
        n = function () {
          t = e();
        };
      return (
        o("WAWebCmd").Cmd.isOfflineDeliveryEnd
          ? n()
          : o("WAWebCmd").Cmd.once(u, n),
        function () {
          (o("WAWebCmd").Cmd.off(u, n), t == null || t());
        }
      );
    }
    function f(e, t) {
      e.kind === "group" ? y(e, t) : g(e, t);
    }
    function g(t, n) {
      var a = function () {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          "dialog_send",
          "port",
          "edited",
        ),
          n(!1));
      };
      if (o("WAWebEmployeePendingActionBusy").isTabBusyWith(t.nonce)) {
        a();
        return;
      }
      var i = Date.now();
      o("WAWebEmployeePendingActionBusy")
        .holdTabWhenFree(
          t.nonce,
          o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(i),
        )
        .then(function (l) {
          if (!l) {
            a();
            return;
          }
          o("WAWebEmployeePendingSendAction")
            .runDeliveredSend(t, n, h, i)
            .catch(function (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[employee_pending_actions] delivered send failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("employee-pending-send-delivered-failed");
            });
        });
    }
    function h(e, t) {
      r("WAWebExecApiCmd")({
        cmdData: {
          resultType: o("WAWebApi").APICmd.MSG_SEND,
          data: { phone: e + "@c.us", text: t },
        },
        isExternal: !1,
      });
    }
    function y(e, t) {
      var n = e.nonce;
      if (d.has(n) || o("WAWebEmployeePendingActionBusy").isTabBusyWith(n)) {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          "meeting_group",
          "port",
          "edited",
        ),
          t(!1));
        return;
      }
      (d.add(n),
        C(e, "port", t, function () {
          return d.delete(n);
        }));
    }
    function C(e, t, n, a) {
      a === void 0 && (a = r("WAWebNoop"));
      var i = Date.now();
      if (e.kind !== "group") {
        o("WAWebEmployeePendingActionStore").setPendingAction(
          babelHelpers.extends({}, e, { transport: t, capturedAt: i }),
        );
        return;
      }
      o("WAWebEmployeePendingGroupAction")
        .runPendingGroupAction(
          babelHelpers.extends({}, e, {
            transport: t,
            capturedAt: i,
            onClaimResult: n,
          }),
        )
        .then(
          function (t) {
            (a(), t || o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce));
          },
          function (t) {
            (a(),
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[employee_pending_actions] group action failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("employee-pending-group-failed"),
              o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce));
          },
        );
    }
    ((l.startEmployeePendingActions = m), (l.stopEmployeePendingActions = p));
  },
  98,
);
