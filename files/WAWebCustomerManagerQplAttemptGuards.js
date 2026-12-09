__d(
  "WAWebCustomerManagerQplAttemptGuards",
  ["WALogger", "WAWebWamEnumEntryPoint", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { bundle_end: "bundle_start", write_end: "write_start" },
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
        "dob",
        "confirmed_appointment_date",
        "last_order",
        "order_preferences",
        "acquisition_source",
        "lead_stage",
      ]),
      d = new Set([
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.BUSINESS_TOOLS,
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.NAV_BAR,
      ]);
    function m(e) {
      return {
        int: {
          entry_point:
            e.entryPoint != null && d.has(e.entryPoint) ? e.entryPoint : void 0,
        },
        string: {
          action: e.action,
          field: p(c, e.field),
          onboarding_step: e.onboardingStep,
          scope: e.scope,
          surface: p(u, e.surface),
          transition: e.transition,
          write_origin: e.writeOrigin,
        },
      };
    }
    function p(e, t) {
      return t != null && e.has(t) ? t : void 0;
    }
    function _(e) {
      return Number.isFinite(e) && e >= 0;
    }
    function f(e) {
      return Number.isFinite(e) && e > 0;
    }
    function g(e, t, n) {
      return (
        _(e) &&
        e >= t &&
        Array.from(n.values()).every(function (t) {
          return t <= e;
        })
      );
    }
    function h(e, t, n, r) {
      var o = s[e],
        a = o == null ? n : r.get(o);
      return a != null && t >= a;
    }
    function y(t) {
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
    ((l.contextAnnotations = m),
      (l.validTime = _),
      (l.validTimeout = f),
      (l.validEnd = g),
      (l.validPoint = h),
      (l.observeCustomerManagerQpl = y));
  },
  98,
);
