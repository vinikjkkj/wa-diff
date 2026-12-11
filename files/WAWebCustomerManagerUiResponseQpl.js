__d(
  "WAWebCustomerManagerUiResponseQpl",
  [
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerQplDrawReceipt",
    "WAWebCustomerManagerUiQplGeometry",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = '[data-testid="customer-manager-panel"]',
      u = s + ' [data-testid="customer-manager-list-table"]',
      c = [
        ["list", "lists"],
        ["notes", "notes"],
        ["email", "email"],
        ["phone", "phone_number"],
        ["username", "username"],
        ["address", "address"],
        ["birthday", "birthday"],
        ["lastOrder", "last_order_date"],
        ["lastMessage", "last_message_date"],
        ["acquisitionSource", "source"],
      ],
      d = { selection: !1, settings: !0 },
      m = new Map(),
      p = new Map();
    function _() {
      v("settings", {});
    }
    function f(e) {
      v("selection", e ? { selectionType: "single" } : {});
    }
    function g(e) {
      var t = c
        .filter(function (t) {
          var n = t[0];
          return e.includes(n);
        })
        .map(function (e) {
          var t = e[1];
          return t;
        })
        .join(",");
      S("settings", r("qpl")._(450245745, "3843"), { enabledFields: t });
    }
    function h() {
      S("selection", r("qpl")._(450234624, "3846"), {});
    }
    function y() {
      (p.delete("selection"), C("selection", "cancelled"));
    }
    function C(e, t) {
      var n = m.get(e);
      n != null && (m.delete(e), n.stop(), n.attempt.end(t));
    }
    function b() {
      (p.clear(),
        C(
          "settings",
          document.querySelector(s) == null ? "unknown" : "cancelled",
        ),
        C("selection", "cancelled"));
    }
    function v(e, t) {
      var n = o(
        "WAWebCustomerManagerQplAttempt",
      ).captureCustomerManagerQplTimestamp();
      n == null ? p.delete(e) : p.set(e, { context: t, timestamp: n });
    }
    function S(e, t, n) {
      var r = p.get(e);
      (p.delete(e),
        r != null &&
          R(e, t, babelHelpers.extends({}, r.context, n), r.timestamp));
    }
    function R(t, n, r, a) {
      var i;
      C(t, "cancelled");
      var l = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        n,
        babelHelpers.extends({}, r, {
          action: "apply",
          entryPoint:
            (i = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
              .originalEntryPoint) != null
              ? i
              : void 0,
          scope: "ui_ready",
          surface: "customer_manager_list",
        }),
        e,
        a,
      );
      if (l != null) {
        var s = o(
            "WAWebCustomerManagerQplDrawReceipt",
          ).awaitCustomerManagerQplFrame(l, E),
          u = d[t] ? L(t, l) : null;
        m.set(t, {
          attempt: l,
          stop: function () {
            (s(), u == null || u());
          },
        });
      }
    }
    function L(e, t) {
      function n() {
        t.isActive() ? document.hidden && C(e, "unknown") : r();
      }
      function r() {
        document.removeEventListener("visibilitychange", n);
      }
      return (document.addEventListener("visibilitychange", n), r);
    }
    function E() {
      if (
        !o(
          "WAWebCustomerManagerUiQplGeometry",
        ).isCustomerManagerPanelDrawReady()
      )
        return "waiting";
      var e = document.querySelector(u);
      return e != null &&
        o(
          "WAWebCustomerManagerUiQplGeometry",
        ).isCustomerManagerElementDrawReady(e)
        ? "drawn"
        : "gone";
    }
    ((l.stageCustomerManagerSettingsApply = _),
      (l.stageCustomerManagerSelectionApply = f),
      (l.commitCustomerManagerSettingsApply = g),
      (l.commitCustomerManagerSelectionApply = h),
      (l.cancelCustomerManagerSelectionApply = y),
      (l.finishCustomerManagerUiResponse = C),
      (l.endCustomerManagerListUiResponses = b));
  },
  98,
);
