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
          attempt_number: y(e.attemptNumber),
          entry_point:
            e.entryPoint != null && d.has(e.entryPoint) ? e.entryPoint : void 0,
          load_id: y(e.loadId),
          page_number: y(e.pageNumber),
          requested_count: y(e.requestedCount),
        },
        string: {
          action: e.action,
          enabled_fields: h(e.enabledFields),
          field: g(c, e.field),
          load_scope: e.loadScope,
          onboarding_step: e.onboardingStep,
          receipt_grain: e.receiptGrain,
          request_kind: e.requestKind,
          scope: e.scope,
          selection_type: e.selectionType,
          surface: g(u, e.surface),
          sync_domain: e.syncDomain,
          transition: e.transition,
          visibility_operation: e.visibilityOperation,
          write_origin: e.writeOrigin,
        },
      };
    }
    function _(e) {
      if (e != null)
        return {
          confirmed_count: y(e.confirmedCount),
          customer_count: y(e.customerCount),
          result_count: y(e.resultCount),
        };
    }
    function f(e) {
      return {
        bool: {
          accepted_current_generation: e.acceptedCurrentGeneration,
          has_more_pages: e.hasMorePages,
          is_last_requested_page: e.isLastRequestedPage,
        },
        int: { load_id: y(e.loadId), returned_count: y(e.returnedCount) },
        string: {
          landing_screen: e.landingScreen,
          response_completeness: e.responseCompleteness,
        },
      };
    }
    function g(e, t) {
      return t != null && e.has(t) ? t : void 0;
    }
    function h(e) {
      return e != null &&
        (e === "" ||
          e.split(",").every(function (e) {
            return m.has(e);
          }))
        ? e
        : void 0;
    }
    function y(e) {
      return e != null && Number.isInteger(e) && e >= 0 ? e : void 0;
    }
    function C(e) {
      return Number.isFinite(e) && e >= 0;
    }
    function b(e) {
      return Number.isFinite(e) && e > 0;
    }
    function v(e, t, n) {
      return (
        C(e) &&
        e >= t &&
        Array.from(n.values()).every(function (t) {
          return t <= e;
        })
      );
    }
    function S(e, t, n, r) {
      var o = s[e],
        a = o == null ? n : r.get(o);
      return a != null && t >= a;
    }
    function R(t) {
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
      (l.attemptAnnotations = f),
      (l.validTime = C),
      (l.validTimeout = b),
      (l.validEnd = v),
      (l.validPoint = S),
      (l.observeCustomerManagerQpl = R));
  },
  98,
);
