__d(
  "WAWebCustomerManagerChatOpenQpl",
  [
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerQplDrawReceipt",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s =
        '[data-testid="customer-manager-profile-panel"] [data-testid="contact-info-chat-tab-full"]',
      u =
        '[data-testid="customer-manager-profile-panel"] [data-testid="contact-info-tab-chat"][aria-selected="true"]',
      c = null;
    function d(t) {
      f();
      var n = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450236561, "3835"),
        { action: "open", scope: "ui_ready", surface: "customer_manager_" + t },
        e,
      );
      n != null && (c = { attempt: n, stopDraw: null });
    }
    function m(e) {
      document.querySelector(u) == null && d(e);
    }
    function p(e) {
      var t = c;
      if (!(t == null || t.stopDraw != null)) {
        if (!e) {
          g("failure", "chat_unavailable");
          return;
        }
        t.stopDraw = o(
          "WAWebCustomerManagerQplDrawReceipt",
        ).awaitCustomerManagerQplDraw(
          t.attempt,
          function () {
            return document.querySelector(s);
          },
          function () {
            c === t && (c = null);
          },
        );
      }
    }
    function _() {
      g("failure", "chat_unavailable");
    }
    function f() {
      g("cancelled");
    }
    function g(e, t) {
      var n = c;
      n != null &&
        ((c = null), n.stopDraw == null || n.stopDraw(), n.attempt.end(e, t));
    }
    ((l.startCustomerManagerChatOpen = d),
      (l.startCustomerManagerChatTabOpen = m),
      (l.reportCustomerManagerChatTabReady = p),
      (l.failCustomerManagerChatOpen = _),
      (l.cancelCustomerManagerChatOpen = f));
  },
  98,
);
