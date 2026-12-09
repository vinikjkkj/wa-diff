__d(
  "WAWebCustomerManagerSaveQpl",
  ["WALogger", "WAWebCustomerManagerQplAttempt", "getErrorSafe", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e4;
    function u(e, t) {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        r("qpl")._(450238534, "2670"),
        {
          action: t ? "clear" : "save",
          field: e,
          scope: "server_ack",
          writeOrigin: "manual",
        },
      );
    }
    function c(e) {
      var t = m();
      return t == null
        ? null
        : o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
            r("qpl")._(450237950, "3015"),
            {
              action: e ? "clear" : "save",
              scope: "local_commit",
              writeOrigin: "manual",
            },
            s,
            t,
          );
    }
    function d(e, t) {
      var n = t === void 0 ? m() : t;
      return n == null
        ? null
        : o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
            r("qpl")._(450245642, "3444"),
            {
              action: "save",
              field: "lead_stage",
              scope: "local_commit",
              surface: e,
              writeOrigin: "manual",
            },
            s,
            n,
          );
    }
    function m() {
      try {
        return o(
          "WAWebCustomerManagerQplAttempt",
        ).captureCustomerManagerQplTimestamp();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[CustomerManager] Save acceptance clock failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("customer_manager_save_clock_failed"),
          null
        );
      }
    }
    function p(e) {
      var t = !1;
      function n(n, r) {
        t || ((t = !0), e == null || e.end(n, r));
      }
      function r(n) {
        if (!t) {
          ((t = !0),
            (n === "written" || n === "partial") &&
              (e == null || e.point("write_end")));
          var r = n === "written" ? "success" : n;
          e == null || e.end(r, n === "unknown" ? "unavailable" : void 0);
        }
      }
      return {
        onReceipt: r,
        finish: function () {
          return r("unknown");
        },
        fail: function (t) {
          return n("failure", t);
        },
        cancel: function () {
          return n("cancelled");
        },
      };
    }
    ((l.startCustomerManagerProfileSave = u),
      (l.startCustomerManagerNoteSave = c),
      (l.startCustomerManagerLeadSave = d),
      (l.captureCustomerManagerSaveTimestamp = m),
      (l.observeCustomerManagerSave = p));
  },
  98,
);
