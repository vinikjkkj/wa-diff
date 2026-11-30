__d(
  "LeadAdsQualityFeatureGating",
  [
    "AdsLeadGenQualityFeatureRegistry",
    "LeadGenPreferredAnswerAllowlistConfig",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e = function (t, n) {
        return (t == null ? void 0 : t.is_phone_sms_verify_enabled) === !0 ||
          n === !0 ||
          r("gkx")("459") === !0
          ? !1
          : r("gkx")("20314") === !0
            ? !0
            : r("gkx")("8878") === !0;
      },
      s = function (t) {
        var e = (t == null ? void 0 : t.silent) === !0,
          n = e ? r("qex")._("73") : r("qex")._("5124"),
          o = r("gkx")("22891");
        return n === !0 && o !== !0;
      },
      u = function (t) {
        return r("gkx")("23066") !== !0 ? !1 : s(t);
      },
      c = function (t) {
        return (
          t === void 0 && (t = !0),
          (t ? r("qex")._("1269") : r("qex")._("1513")) === !0
        );
      };
    function d(e) {
      return (
        ((e == null ? void 0 : e.silent) === !0
          ? r("gkx")("26600")
          : r("gkx")("26601")) === !0
      );
    }
    function m(e) {
      return (e ? r("qex")._("3930") : r("qex")._("3995")) === !0;
    }
    var p = Object.freeze({ VERIFICATION_BUNDLE: m });
    function _(e) {
      var t =
        e == null
          ? o("AdsLeadGenQualityFeatureRegistry").QUALITY_FEATURE_REGISTRY
          : e.map(function (e) {
              return o("AdsLeadGenQualityFeatureRegistry")
                .QUALITY_FEATURE_BY_KEY[e];
            });
      return Array.from(
        new Set(
          t.map(function (e) {
            return e.gateTermKey;
          }),
        ),
      );
    }
    function f(e, t) {
      return _(t).map(function (t) {
        return p[t](e);
      });
    }
    function g() {
      var e = h(),
        t = f(!1, ["PHONE_OTP"]);
      return [e].concat(t).some(Boolean);
    }
    function h() {
      var e = r("gkx")("12751") === !0,
        t = d({ silent: !0 });
      return e || t;
    }
    function y() {
      var e = C(),
        t = f(!0, ["PHONE_OTP"]);
      return [e].concat(t).some(Boolean);
    }
    function C() {
      var e = r("gkx")("13166") === !0,
        t = d();
      return e || t;
    }
    var b = function (t) {
        return (
          (t != null &&
            r(
              "LeadGenPreferredAnswerAllowlistConfig",
            ).allowlisted_account_ids.includes(t)) ||
          r("qex")._("4980") === !0
        );
      },
      v = function (t) {
        var e, n;
        if (
          t == null ||
          (t == null ? void 0 : t.questions) == null ||
          t.should_enforce_work_email === !0
        )
          return !1;
        var o =
          ((e = t.questions) == null
            ? void 0
            : e.some(function (e) {
                return e.type === "WORK_EMAIL";
              })) === !0;
        if (o && r("gkx")("11679") === !0) return !1;
        var a =
          ((n = t.questions) == null
            ? void 0
            : n.some(function (e) {
                return e.type === "EMAIL";
              })) === !0;
        if ((!o && a && r("gkx")("11680") === !0) || (!o && !a)) return !1;
        var i = r("qex")._("97") === !0,
          l = r("gkx")("28702") === !0;
        return i || l;
      };
    ((l.isEligibleForOTPDuplicateRecommendations = e),
      (l.isEligibleForWorkEmailDefaulting = s),
      (l.isEligibleForFormLevelWorkEmailDefaulting = u),
      (l.isEligibleForWorkEmailEnforcementGuidance = c),
      (l.isEligibleForVerificationBundle = m),
      (l.qualityFeatureGateTermKeys = _),
      (l.evaluateQualityFeatureGateTerms = f),
      (l.isInOTPL1DefaultingTreatmentWithoutExposure = g),
      (l.isInExistingOTPDefaultingTreatmentWithoutExposure = h),
      (l.isInOTPL1DefaultingTreatmentWithExposure = y),
      (l.isInExistingOTPDefaultingTreatmentWithExposure = C),
      (l.canSeePreferredAnswerDropdownUI = b),
      (l.isEligibleForWorkEmailFormDuplicate = v));
  },
  98,
);
