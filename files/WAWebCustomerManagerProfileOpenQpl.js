__d(
  "WAWebCustomerManagerProfileOpenQpl",
  [
    "WAWebCustomerManagerProfileReceipt",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerQplDrawReceipt",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s =
        '[data-testid="customer-manager-profile-panel"] [data-testid="customer-info-footer"]',
      u = {
        list_row: "customer_manager_list",
        pipeline_card: "customer_manager_pipeline",
        view_existing_contact: null,
      },
      c = null;
    function d(t, n) {
      var a;
      m();
      var i = u[n];
      if (i != null) {
        var l = o(
          "WAWebCustomerManagerQplAttempt",
        ).startCustomerManagerQplAttempt(
          r("qpl")._(450244192, "3818"),
          {
            action: "open",
            entryPoint:
              (a = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                .originalEntryPoint) != null
                ? a
                : void 0,
            scope: "ui_ready",
            surface: i,
          },
          e,
        );
        l != null &&
          ((c = { attempt: l, chatJid: t, stopDraw: null }),
          o(
            "WAWebCustomerManagerProfileReceipt",
          ).listenForCustomerManagerProfileReceipt(_));
      }
    }
    function m() {
      f("cancelled");
    }
    function p(e) {
      var t;
      ((t = c) == null ? void 0 : t.chatJid) === e && f("failure");
    }
    function _(e, t) {
      var n = c;
      if (!(n == null || n.chatJid !== e || n.stopDraw != null))
        e: {
          if (t === "ready") {
            n.stopDraw = o(
              "WAWebCustomerManagerQplDrawReceipt",
            ).awaitCustomerManagerQplDraw(n.attempt, function () {
              return document.querySelector(s);
            });
            break e;
          }
          if (t === "blocked") {
            f("blocked");
            break e;
          }
          if (t === "failed") {
            f("failure", "request_failed");
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
    }
    function f(e, t) {
      var n = c;
      n != null &&
        ((c = null),
        o(
          "WAWebCustomerManagerProfileReceipt",
        ).listenForCustomerManagerProfileReceipt(null),
        n.stopDraw == null || n.stopDraw(),
        n.attempt.end(e, t));
    }
    ((l.startCustomerManagerProfileOpen = d),
      (l.cancelCustomerManagerProfileOpen = m),
      (l.failCustomerManagerProfileOpen = p));
  },
  98,
);
