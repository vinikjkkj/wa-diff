__d(
  "BillingTrySDCAuthState",
  [
    "BillingRiskCheckUtils",
    "BillingRiskUtils",
    "BillingTrySDCAuthStateQuery.graphql",
    "BillingWizardDecisionState",
    "BillingWizardRootUPLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("BillingTrySDCAuthStateQuery.graphql")),
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "try_sdc_auth_state_decision"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDecide = async function (t, n) {
            var e,
              a,
              i,
              l,
              u,
              c = n.qe,
              d = n.relay,
              m = t.isSinglePMFlow,
              p = t.paymentAccountID,
              _ = t.paymentMethodID,
              f = t.riskInfo,
              g = t.verificationIntent,
              h = g === void 0 ? "SFI" : g;
            o("BillingRiskCheckUtils").logCVCOVerificationRedesignExposure(
              c,
              h,
            );
            var y = o("BillingRiskCheckUtils").isCVCOVerificationRedesignOn(
                c,
                h,
              ),
              C = await d.fetchQuery(
                {
                  options:
                    h === "SFI" ? { fetchPolicy: "network-only" } : void 0,
                  query: s,
                  queryName: s.params.name,
                  variables: {
                    paymentAccountID: p,
                    paymentMethodID: _ != null ? _ : "",
                  },
                },
                {},
                function (e) {
                  var t,
                    n,
                    r =
                      (t =
                        e == null || (n = e.pay_payment_account) == null
                          ? void 0
                          : n.billing_payment_methods) != null
                        ? t
                        : [],
                    o = r.map(function (e) {
                      var t, n;
                      return (t =
                        e == null || (n = e.credential) == null
                          ? void 0
                          : n.credential_id) != null
                        ? t
                        : "";
                    }),
                    a = o.toString();
                  return { extra_data: { credential_id: a } };
                },
              ),
              b = o("BillingRiskUtils").sendSDCAuthWithNonBlockingError(),
              v =
                (e =
                  C == null || (a = C.pay_payment_account) == null
                    ? void 0
                    : a.billing_payment_methods) != null
                  ? e
                  : [],
              S =
                v == null
                  ? void 0
                  : v.filter(function (e) {
                      var t;
                      return (
                        (e == null || (t = e.credential) == null
                          ? void 0
                          : t.__typename) === "ExternalCreditCard"
                      );
                    }),
              R =
                S == null
                  ? void 0
                  : S.find(function (e) {
                      var t;
                      return (
                        (e == null || (t = e.credential) == null
                          ? void 0
                          : t.credential_id) === _
                      );
                    }),
              L =
                C == null || (i = C.pay_payment_account) == null
                  ? void 0
                  : i.billable_account;
            if (
              h === "SFI" &&
              (L == null
                ? void 0
                : L.requires_top_up_3ds_for_credential_verification) === !0
            ) {
              var E,
                k =
                  L == null ||
                  (E = L.specific_credential_required_risk_verification_info) ==
                    null
                    ? void 0
                    : E.resolvable_type;
              return k === "TOP_UP_3DS"
                ? { event: "onTopUp3DS", newProps: babelHelpers.extends({}, t) }
                : {
                    event: "onError",
                    newProps: babelHelpers.extends({}, t, {
                      errorStatus: "UNVERIFIABLE",
                    }),
                  };
            }
            var I =
                R != null ||
                (!!(f != null && f.useForVerification) &&
                  (f == null ? void 0 : f.paymentMethodID) === _ &&
                  (f == null || (l = f.verification_info) == null
                    ? void 0
                    : l.use_case) === "CVCO"),
              T =
                ((u = t.skipAuthScreen) != null ? u : !1) ||
                (y && m === !0 && I);
            if (T) {
              var D = R == null ? void 0 : R.credential,
                x = !1,
                $ = !1;
              switch (h) {
                case "DSL_BOOST": {
                  var P,
                    N,
                    M =
                      R == null || (P = R.credential) == null
                        ? void 0
                        : P.dsl_boost_eligibility;
                  ((x =
                    (N = M == null ? void 0 : M.has_sent_sdc_auth) != null
                      ? N
                      : !1),
                    ($ =
                      (M == null ? void 0 : M.eligible_type) ===
                      "SOFT_DESCRIPTOR"));
                  break;
                }
                case "CAMPAIGN_DSL": {
                  var w,
                    A,
                    F =
                      R == null || (w = R.credential) == null
                        ? void 0
                        : w.campaign_dsl_verification_eligibility_info;
                  ((x =
                    (A = F == null ? void 0 : F.has_sent_sdc_auth) != null
                      ? A
                      : !1),
                    ($ =
                      (F == null ? void 0 : F.eligible_type) ===
                      "SOFT_DESCRIPTOR"));
                  break;
                }
                case "ACCOUNT_DSL": {
                  var O;
                  $ =
                    (R == null || (O = R.credential) == null
                      ? void 0
                      : O.account_dsl_eligible_verification_type) ===
                    "SOFT_DESCRIPTOR";
                  break;
                }
                case "PROACTIVE_CVCO": {
                  var B;
                  $ =
                    (R == null || (B = R.credential) == null
                      ? void 0
                      : B.proactive_cvco_eligible_verification_type) ===
                    "SOFT_DESCRIPTOR";
                  break;
                }
                default: {
                  var W,
                    q,
                    U =
                      (R == null ? void 0 : R.usability) ===
                        "PENDING_VERIFICATION" ||
                      (R == null ? void 0 : R.usability) ===
                        "UNVERIFIED_OR_PENDING_AUTH",
                    V =
                      U &&
                      (c == null ||
                      (W = c.fi_cvco_sdc_fixes_v2) == null ||
                      (W = W.enable_fixes) == null
                        ? void 0
                        : W.read({
                            do_not_log_exposure_iknowwhatimdoing: !0,
                          })) === !0;
                  (V
                    ? ($ = !0)
                    : ((x =
                        (R == null ? void 0 : R.usability) ===
                        "PENDING_VERIFICATION"),
                      ($ =
                        (R == null ? void 0 : R.usability) ===
                        "UNVERIFIED_OR_PENDING_AUTH")),
                    !$ &&
                      f != null &&
                      f.useForVerification &&
                      (f == null ? void 0 : f.paymentMethodID) === _ &&
                      (f == null || (q = f.verification_info) == null
                        ? void 0
                        : q.use_case) === "CVCO" &&
                      ($ = !0));
                }
              }
              if (x)
                return (
                  r("BillingWizardRootUPLogger").logClickEvent(
                    "sdc_skip_sending_auth",
                  ),
                  { event: "onVerify", newProps: babelHelpers.extends({}, t) }
                );
              if ($) {
                var H, G;
                r("BillingWizardRootUPLogger").logClickEvent(
                  "sdc_send_peding_auth",
                  {
                    credential_id:
                      (H = D == null ? void 0 : D.credential_id) != null
                        ? H
                        : "",
                  },
                );
                var z = {
                    billable_account_payment_legacy_account_id: p,
                    credential_id:
                      (G = D == null ? void 0 : D.credential_id) != null
                        ? G
                        : "",
                    intent: h,
                  },
                  j = await b(d, z, T);
                return {
                  event: j !== !0 ? "onError" : "onVerify",
                  newProps: babelHelpers.extends({}, t),
                };
              } else {
                var K, Q;
                return (
                  r("BillingWizardRootUPLogger").logClickEvent(
                    "sdc_send_auth",
                    {
                      credential_id:
                        (K =
                          R == null || (Q = R.credential) == null
                            ? void 0
                            : Q.credential_id) != null
                          ? K
                          : "",
                    },
                  ),
                  {
                    event: "onError",
                    newProps: babelHelpers.extends({}, t, {
                      isUnverifiable: !0,
                    }),
                  }
                );
              }
            }
            return (R == null ? void 0 : R.usability) === "UNVERIFIABLE" ||
              (R == null ? void 0 : R.usability) === "UNUSABLE"
              ? {
                  event: "onError",
                  newProps: babelHelpers.extends({}, t, {
                    errorStatus: R == null ? void 0 : R.usability,
                  }),
                }
              : { event: "onNext", newProps: babelHelpers.extends({}, t) };
          }),
          t
        );
      })(o("BillingWizardDecisionState").DecisionState);
    l.default = u;
  },
  98,
);
