__d(
  "BAIUptimeErrorClassifier",
  ["errorCode", "BAIErrorUtility", "SecuredActionUtils", "XHRHttpError"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new Set([
        2859009, 2859042, 2136001, 1357001, 1357032, 1357004, 1752238, 1752226,
        4832002, 1690090, 1690091, 1690062, 1690012, 1690214, 1690024, 1675004,
        1752089, 1690114, 1752190, 1752298, 1752297, 2825001, 2825012, 1373074,
        2455022, 2455029, 2825045, 2825053, 1373034, 2825059, 1752197, 1818164,
        1605008, 1752010, 1752052, 1690212, 1690088, 1690221, 1752065, 1690227,
        2455020, 2810034, 2810035, 2810036, 2810037, 3345033, 2455031, 3345033,
        1752236, 1752290, 1690258, 3922001, 1357008, 3922002, 1373107, 1690019,
        1752214, 1752002, 1752005, 1752038, 2455010, 1752140, 1752004, 2455008,
        1752141, 1752088, 2507001, 2859039, 1690050, 1690059, 1690060, 1690061,
        1690144, 1690148, 1690113, 1690123, 1690124, 1752338, 2198014, 1690094,
        1690181, 1772090, 3151011, 1752344, 2361125, 2382124, 1690179, 1690131,
        1690130, 1752039, 2310029, 2494091, 1752272, 1752149,
      ]),
      u = new Set([
        3359001, 2859015, 2859030, 2859031, 2859038, 4832001, 1690203, 1690038,
        1404163, 2455027, 2825051, 1373098, 2455030, 1357053, 2446325, 3858570,
        2859043, 2859046, 2455033, 2859047, 2859029, 1690218, 1690140, 2859017,
        2859050, 1752014, 1752069, 1340044, 1373108, 2424007, 2859034,
      ]),
      c = new Set([
        2859015, 2859043, 2446325, 3858570, 2859034, 1373074, 1752297, 1752197,
        2455022, 2825035, 1899002, 2825001, 2825012, 1690212, 1690088, 1690221,
        1752065, 1690227, 2455020, 1752089, 1752190, 1605008, 1818164, 2859046,
        1373098, 2825051, 2859047, 2859029, 2859042, 2310029, 2494091, 1752272,
        1752149,
      ]),
      d = new Set([
        "account_is_in_current_business",
        "account_is_in_current_business_but_user_not_permitted_user",
        "account_is_not_in_current_business",
        "account_not_match_page_linked_ig_biz_account",
        "instagram_account_is_already_linked_with_commerce_account",
        "instagram_account_is_linked",
        "incorrect_username_or_password",
        "invalid_phone_number",
        "user_is_not_business_admin",
        "user_is_not_page_admin",
        "page_is_linked",
        "profesional_instagram_account_needed_for_pageless_ctd",
        "two_factor_is_not_supported",
        "wrong_instagram_account_logged_in",
      ]),
      m = new Set([
        "account_is_checkpointed",
        "business_is_high_value_compromised",
        "fb_user_is_banhammered",
        "owner_account_is_banhammered",
        "sensitive_action_review_required",
        "target_account_is_banhammered",
      ]);
    function p(e) {
      return f(e.code);
    }
    function _(e) {
      if (e != null) {
        if (d.has(e)) return "user";
        if (m.has(e)) return "integrity";
      }
      return "system";
    }
    function f(t) {
      if (t != null) {
        if (e.has(t)) return "user";
        if (u.has(t)) return "integrity";
      }
      return "system";
    }
    function g(e) {
      return !!(e != null && c.has(e));
    }
    function h(e) {
      return g(e.code);
    }
    function y(e) {
      var t,
        n,
        r,
        o = e;
      if (o == null || ((t = o.source) == null ? void 0 : t.is_silent) === !0)
        return null;
      var a =
        (n = (r = o.source) == null ? void 0 : r.description) != null
          ? n
          : o.description;
      return a == null || a === "" ? null : a;
    }
    function C(e) {
      var t,
        n = e;
      return (
        e.name === "NetworkRequestError" &&
        (n == null || (t = n.source) == null ? void 0 : t.errorCode) ===
          o("XHRHttpError").HTTP_CLIENT_ERROR
      );
    }
    function b(e, t) {
      var n,
        r = o("BAIErrorUtility").parseError(e),
        a = f(r.errorCode),
        i = e;
      ((e.name === "NetworkTransportError" ||
        e.name === "NetworkTimeoutError" ||
        C(e)) &&
        (a = "user"),
        o("SecuredActionUtils").isSecuredActionError(e) && (a = "user"));
      var l = e == null ? void 0 : e.source;
      return (
        a === "system" &&
          r.errorCode != null &&
          ((l == null ? void 0 : l.is_not_critical) === !0 ||
            (l == null ? void 0 : l.isNotCritical) === 1) &&
          (a = "user"),
        {
          int: { error_code: r.errorCode },
          string: {
            error_category: a,
            error_description: i == null ? void 0 : i.description,
            error_exception_message: r.errorExceptionMessage,
            error_message: r.errorMessage,
            error_name: e.name,
            error_summary: r.errorSummary,
            exception_class:
              i == null || (n = i.source) == null || (n = n.exception) == null
                ? void 0
                : n.class,
            http_error_code: l == null ? void 0 : l.errorCode,
            is_gracefully_handled: g(r.errorCode) ? "true" : "false",
            source: t,
          },
          string_array: { mids: l == null ? void 0 : l.mids },
        }
      );
    }
    function v(e, t) {
      return e instanceof Error
        ? b(e, t)
        : {
            string: {
              error_category: "system",
              error_message: typeof e == "string" ? e : "unknown error",
              is_gracefully_handled: "false",
              source: t,
            },
          };
    }
    ((l.classifyError = p),
      (l.classifyInstagramAuthError = _),
      (l.classifyErrorCode = f),
      (l.isGracefullyHandledCode = g),
      (l.isGracefullyHandled = h),
      (l.getUserFacingErrorDescription = y),
      (l.getUptimeErrorAnnotations = b),
      (l.getUptimeErrorAnnotationsFromMixed = v));
  },
  98,
);
