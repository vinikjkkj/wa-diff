__d(
  "WAWebCustomerManagerQplAttemptGuards",
  ["WALogger", "WAWebWamEnumEntryPoint", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        bundle_end: "bundle_start",
        roster_end: "roster_start",
        write_end: "write_start",
      },
      u = new Set([
        "customer_manager_list",
        "customer_manager_pipeline",
        "customer_manager_profile_drawer",
        "customer_manager_add_dialog",
        "chat_thread",
      ]),
      c = new Set([
        "name",
        "email",
        "address",
        "birthday",
        "source",
        "acquisition_date",
        "last_order_date",
        "confirmed_appointment_date",
        "order_preferences",
        "lead_stage",
        "custom_field",
      ]),
      d = new Set([
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.BUSINESS_TOOLS,
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.NAV_BAR,
      ]),
      m = new Set([
        "lists",
        "notes",
        "email",
        "phone_number",
        "username",
        "address",
        "birthday",
        "last_order_date",
        "last_message_date",
        "source",
      ]);
    function p(e) {
      return {
        int: {
          entry_point:
            e.entryPoint != null && d.has(e.entryPoint) ? e.entryPoint : void 0,
          requested_count: h(e.requestedCount),
        },
        string: {
          action: e.action,
          enabled_fields: g(e.enabledFields),
          field: f(c, e.field),
          onboarding_step: e.onboardingStep,
          receipt_grain: e.receiptGrain,
          scope: e.scope,
          selection_type: e.selectionType,
          surface: f(u, e.surface),
          transition: e.transition,
          visibility_operation: e.visibilityOperation,
          write_origin: e.writeOrigin,
        },
      };
    }
    function _(e) {
      if (e != null)
        return {
          confirmed_count: h(e.confirmedCount),
          customer_count: h(e.customerCount),
          result_count: h(e.resultCount),
        };
    }
    function f(e, t) {
      return t != null && e.has(t) ? t : void 0;
    }
    function g(e) {
      return e != null &&
        (e === "" ||
          e.split(",").every(function (e) {
            return m.has(e);
          }))
        ? e
        : void 0;
    }
    function h(e) {
      return e != null && Number.isInteger(e) && e >= 0 ? e : void 0;
    }
    function y(e) {
      return Number.isFinite(e) && e >= 0;
    }
    function C(e) {
      return Number.isFinite(e) && e > 0;
    }
    function b(e, t, n) {
      return (
        y(e) &&
        e >= t &&
        Array.from(n.values()).every(function (t) {
          return t <= e;
        })
      );
    }
    function v(e, t, n, r) {
      var o = s[e],
        a = o == null ? n : r.get(o);
      return a != null && t >= a;
    }
    function S(t) {
      try {
        return t();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[CustomerManager] QPL observation failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("customer_manager_qpl_observation_failed"),
          null
        );
      }
    }
    ((l.contextAnnotations = p),
      (l.countAnnotations = _),
      (l.validTime = y),
      (l.validTimeout = C),
      (l.validEnd = b),
      (l.validPoint = v),
      (l.observeCustomerManagerQpl = S));
  },
  98,
);
