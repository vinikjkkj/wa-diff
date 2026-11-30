__d(
  "AdsLeadGenQualityFeatureRegistry",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "VERIFICATION_BUNDLE",
      u = "form_editor_verification_bundle_defaulting",
      c = Object.freeze([
        Object.freeze({
          chipLabel: s._(/*BTDS*/ ""),
          formField: "is_phone_sms_verify_enabled",
          gateTermKey: e,
          key: "PHONE_OTP",
          optOutCounterField: "bundlePhoneOtpOptOutCount",
          optOutUseCase: u,
          requiredQuestion: "PHONE",
          requiresAllowedCountry: !0,
          writeTarget: "FORM",
        }),
        Object.freeze({
          chipLabel: s._(/*BTDS*/ ""),
          formField: "should_enforce_work_email",
          gateTermKey: e,
          key: "WORK_EMAIL",
          optOutCounterField: "bundleWorkEmailOptOutCount",
          optOutUseCase: u,
          requiredQuestion: "WORK_EMAIL",
          requiresAllowedCountry: !1,
          writeTarget: "FORM",
        }),
      ]),
      d = Object.freeze(
        c.reduce(function (e, t) {
          return ((e[t.key] = t), e);
        }, {}),
      );
    function m(e, t) {
      return t === "PHONE" ? e.hasPhoneQuestion : e.hasWorkEmailQuestion;
    }
    function p(e) {
      return e === "PHONE" ? "NO_PHONE_QUESTION" : "NO_WORK_EMAIL_QUESTION";
    }
    function _(e, t) {
      return m(e, t.requiredQuestion)
        ? t.requiresAllowedCountry
          ? e.countryCode == null || e.countryPolicy === "UNKNOWN"
            ? "COUNTRY_UNKNOWN"
            : e.countryPolicy === "BLOCKED"
              ? "COUNTRY_BLOCKED"
              : "APPLICABLE"
          : "APPLICABLE"
        : p(t.requiredQuestion);
    }
    function f(e, t) {
      return (
        t === void 0 && (t = c),
        t.map(function (t) {
          var n = _(e, t);
          return {
            applicable: n === "APPLICABLE",
            feature: t.key,
            reason: n,
            writeTarget: t.writeTarget,
          };
        })
      );
    }
    ((l.VERIFICATION_BUNDLE_GATE_TERM_KEY = e),
      (l.QUALITY_FEATURE_REGISTRY = c),
      (l.QUALITY_FEATURE_BY_KEY = d),
      (l.resolveApplicableQualityFeatures = f));
  },
  226,
);
