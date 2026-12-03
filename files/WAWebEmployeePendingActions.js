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
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "offline_delivery_end_from_bridge",
      c = null;
    function d() {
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
            g(t, "url"),
          (c = p(function () {
            return o("WAWebEmployeePendingActionPort").connectPendingActionPort(
              _,
            );
          })));
      }
    }
    function m() {
      (c == null || c(), (c = null));
    }
    function p(e) {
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
    function _(t, n) {
      if (!o("WAWebEmployeePendingActionBusy").tryHoldTab(t.nonce)) {
        (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          t.kind === "group" ? "meeting_group" : "dialog_send",
          "port",
          "edited",
        ),
          n(!1));
        return;
      }
      if (t.kind === "group") {
        g(t, "port", n);
        return;
      }
      o("WAWebEmployeePendingSendAction")
        .runDeliveredSend(t, n, f)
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
    }
    function f(e, t) {
      r("WAWebExecApiCmd")({
        cmdData: {
          resultType: o("WAWebApi").APICmd.MSG_SEND,
          data: { phone: e + "@c.us", text: t },
        },
        isExternal: !1,
      });
    }
    function g(e, t, n) {
      var a = Date.now();
      if (e.kind !== "group") {
        o("WAWebEmployeePendingActionStore").setPendingAction(
          babelHelpers.extends({}, e, { transport: t, capturedAt: a }),
        );
        return;
      }
      (o("WAWebEmployeePendingActionStore").setPendingAction(
        babelHelpers.extends({}, e, {
          transport: t,
          capturedAt: a,
          onClaimResult: n,
        }),
      ),
        o("WAWebEmployeePendingGroupAction")
          .runPendingGroupAction()
          .then(
            function (t) {
              t || o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce);
            },
            function (t) {
              (o("WALogger")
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
          ));
    }
    ((l.startEmployeePendingActions = d), (l.stopEmployeePendingActions = m));
  },
  98,
);
