__d(
  "WAWebCustomerManagerSaveQpl",
  ["WALogger", "WAWebCustomerManagerQplAttempt", "getErrorSafe", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6e4,
      u = {
        acquisitionSource: "source",
        address: "address",
        birthday: "birthday",
        confirmedAppointmentDate: "confirmed_appointment_date",
        customField: "custom_field",
        email: "email",
        lastOrderDescription: "last_order_date",
        leadStage: "lead_stage",
        orderPreferences: "order_preferences",
      };
    function c(e) {
      return o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
        r("qpl")._(450238534, "2670"),
        {
          action: "save",
          field: u[e],
          scope: "server_ack",
          writeOrigin: "manual",
        },
      );
    }
    function d(e) {
      var t = p();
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
    function m(e, t) {
      var n = t === void 0 ? p() : t;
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
    function p() {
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
    function _(e) {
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
    ((l.startCustomerManagerProfileSave = c),
      (l.startCustomerManagerNoteSave = d),
      (l.startCustomerManagerLeadSave = m),
      (l.captureCustomerManagerSaveTimestamp = p),
      (l.observeCustomerManagerSave = _));
  },
  98,
);
