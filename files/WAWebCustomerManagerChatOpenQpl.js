__d(
  "WAWebCustomerManagerChatOpenQpl",
  [
    "WAWebCustomerManagerChatOpenUiAction",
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
    function d(e) {
      p(e, !0);
    }
    function m(e) {
      document.querySelector(u) == null &&
        p(e, document.querySelector(s) == null);
    }
    function p(t, n) {
      (h(),
        n &&
          o(
            "WAWebCustomerManagerChatOpenUiAction",
          ).beginCustomerManagerChatOpenUiAction());
      var a = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450236561, "3835"),
        { action: "open", scope: "ui_ready", surface: "customer_manager_" + t },
        e,
      );
      a != null && (c = { attempt: a, stopDraw: null });
    }
    function _(e) {
      e ||
        o(
          "WAWebCustomerManagerChatOpenUiAction",
        ).discardCustomerManagerChatOpenUiAction();
      var t = c;
      if (!(t == null || t.stopDraw != null)) {
        if (!e) {
          y("failure", "chat_unavailable");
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
    function f() {
      o(
        "WAWebCustomerManagerChatOpenUiAction",
      ).restartCustomerManagerChatOpenUiActionTimer();
    }
    function g() {
      (o(
        "WAWebCustomerManagerChatOpenUiAction",
      ).discardCustomerManagerChatOpenUiAction(),
        y("failure", "chat_unavailable"));
    }
    function h() {
      (o(
        "WAWebCustomerManagerChatOpenUiAction",
      ).discardCustomerManagerChatOpenUiAction(),
        y("cancelled"));
    }
    function y(e, t) {
      var n = c;
      n != null &&
        ((c = null), n.stopDraw == null || n.stopDraw(), n.attempt.end(e, t));
    }
    ((l.startCustomerManagerChatOpen = d),
      (l.startCustomerManagerChatTabOpen = m),
      (l.reportCustomerManagerChatTabReady = _),
      (l.resolveCustomerManagerChatOpen = f),
      (l.failCustomerManagerChatOpen = g),
      (l.cancelCustomerManagerChatOpen = h));
  },
  98,
);
