__d(
  "WAWebEmployeePendingSendWatch",
  [
    "Promise",
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebComposeBoxActions",
    "WAWebEmployeePendingSendAction",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e4;
    function c(t) {
      var r = o("WATimeUtils").unixTime() - 1;
      return new (s || (s = n("Promise")))(function (n) {
        var a = null,
          i = !1,
          l = function (t) {
            i || ((i = !0), n(t));
          },
          s = function () {
            var e;
            (window.clearTimeout(m),
              t.msgs.off("add", d),
              (e = a) == null || e.off("change:ack", c));
          },
          c = function () {
            var t;
            ((t = a) == null ? void 0 : t.ack) === o("WAWebAck").ACK.FAILED
              ? (s(),
                i &&
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[employee_pending_actions] first message failed after it showed as sent",
                        ])),
                    )
                    .sendLogs("employee-pending-send-failed-after-sent"),
                l(!1))
              : a != null && a.ack >= o("WAWebAck").ACK.SENT && s();
          },
          d = function (t) {
            a != null ||
              !o("WAWebEmployeePendingSendAction").isComposerSend(t, r) ||
              ((a = t), t.on("change:ack", c), c(), l(!0));
          },
          m = window.setTimeout(function () {
            (s(), l(!1));
          }, u);
        (t.msgs.on("add", d),
          o("WAWebComposeBoxActions").ComposeBoxActions.send(t));
      });
    }
    l.sendAndWatch = c;
  },
  98,
);
