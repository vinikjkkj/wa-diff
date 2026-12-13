__d(
  "WAWebEmployeePendingGroupBackgroundSend",
  [
    "fbt",
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatGroupUtils",
    "WAWebEmployeePendingActionBusy",
    "WAWebEmployeePendingActionStore",
    "WAWebEmployeePendingActionUsage",
    "WAWebEmployeePendingGroupMetadata",
    "WAWebEmployeePendingSendAction",
    "WAWebSendMsgResultAction",
    "WAWebSendTextMsgChatAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = "dialog_send";
    async function m(t, n) {
      if ((n === void 0 && (n = f), !p(t))) {
        var a = o("WAWebEmployeePendingActionStore").takePendingGroupMessage(t);
        if (a != null) {
          var i = a.nonce,
            l = a.transport,
            s = !1;
          try {
            var u = o("WAWebChatCollection").ChatCollection.get(t),
              m = await _(a, u, n);
            if (p(t)) {
              (o("WAWebEmployeePendingActionStore").setPendingGroupMessage(a),
                (s = !0));
              return;
            }
            if (m != null || u == null) {
              o("WAWebEmployeePendingSendAction").keepGroupMessageAsDraft(
                a,
                m != null ? m : "timeout",
              );
              return;
            }
            var h = await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(
              u,
              a.text,
            );
            if (
              (h == null ? void 0 : h.messageSendResult) !==
              o("WAWebSendMsgResultAction").SendMsgResult.OK
            ) {
              (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
                d,
                l,
                "send_error",
              ),
                g(u));
              return;
            }
            (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
              d,
              l,
              "pending_action_done",
            ),
              o("WAWebToastManager").ToastManager.open(
                c.jsx(o("WAWebToast.react").Toast, {
                  msg: y(
                    o("WAWebEmployeePendingSendAction").shortenGroupName(
                      u.title(),
                    ),
                  ),
                }),
              ));
          } catch (t) {
            (o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] background group message failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("employee-pending-group-message-background-failed"),
              o("WAWebEmployeePendingSendAction").keepGroupMessageAsDraft(
                a,
                "send_error",
              ));
          } finally {
            s || o("WAWebEmployeePendingActionBusy").releaseTab(i);
          }
        }
      }
    }
    function p(e) {
      var t;
      return (
        ((t = o("WAWebChatCollection").ChatCollection.getActive()) == null
          ? void 0
          : t.id.equals(e)) === !0
      );
    }
    async function _(e, t, n) {
      var r = e.groupId,
        a = e.text;
      return o("WAWebEmployeePendingSendAction").isPlainMessageText(a)
        ? t == null || !(await n(t, r, new AbortController().signal))
          ? "timeout"
          : o("WAWebChatGroupUtils").canSendToGroup(t)
            ? null
            : "send_error"
        : "not_plain_text";
    }
    function f(e, t, n) {
      var r;
      return o("WAWebEmployeePendingGroupMetadata").withGroupMetadata(
        (r = o("WAWebEmployeePendingSendAction")).waitForCreatedCard(
          r.getGroupChatMsgs(e),
          r.GROUP_READY_TIMEOUT_MS,
          n,
        ),
        t,
        r.GROUP_READY_TIMEOUT_MS,
        n,
      );
    }
    function g(e) {
      e != null &&
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebToast.react").Toast, {
            msg: h(
              o("WAWebEmployeePendingSendAction").shortenGroupName(e.title()),
            ),
          }),
        );
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    l.sendGroupMessageInBackground = m;
  },
  226,
);
