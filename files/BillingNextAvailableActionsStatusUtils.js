__d(
  "BillingNextAvailableActionsStatusUtils",
  [
    "fbt",
    "BillingNextActionsAdCreationActionFunction",
    "BillingNextBestActionAdCreationBanner",
    "BillingNextBestActionApplyDSLBoostBanner",
    "BillingNextBestActionAutoReloadBanner",
    "BillingNextBestActionBackupPMBanner",
    "BillingNextBestActionBusinessVerificationBanner",
    "BillingNextBestActionUpdateASLBanner",
    "BillingNextBestActionUpgradeToPostpayBanner",
    "XMDSImage.react",
    "react",
    "react-strict-dom",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = {
        bannerStyle: {
          borderStartStartRadius: "x1obq294",
          borderStartEndRadius: "x5a5i1n",
          borderEndEndRadius: "xde0f50",
          borderEndStartRadius: "x15x8krk",
          $$css: !0,
        },
      };
    function d(e, t) {
      switch (e) {
        case "COMPLETE_BUSINESS_VERIFICATION":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionBusinessVerificationBanner")(t),
            ),
          );
        case "CREATE_AD":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionAdCreationBanner")(t),
            ),
          );
        case "ENABLE_AUTO_RELOAD":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionAutoReloadBanner")(t),
            ),
          );
        case "ADD_BACKUP_PAYMENT_METHOD":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionBackupPMBanner")(t),
            ),
          );
        case "UPDATE_ACCOUNT_SPEND_LIMIT":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionUpdateASLBanner")(t),
            ),
          );
        case "INCREASE_ACCOUNT_SPEND_LIMIT":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionUpdateASLBanner")(t),
            ),
          );
        case "TURN_ON_MONTHLY_RESETS":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionUpdateASLBanner")(t),
            ),
          );
        case "APPLY_DSL_BOOST":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionApplyDSLBoostBanner")(t),
            ),
          );
        case "UPGRADE_TO_POSTPAY":
          return u.jsx(
            r("XMDSImage.react"),
            babelHelpers.extends(
              { isDecorative: !0, xstyle: c.bannerStyle },
              r("BillingNextBestActionUpgradeToPostpayBanner")(t),
            ),
          );
        default:
          return null;
      }
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e, t, n) {
      var r = t.asl_usage_percent,
        o = t.dsl_usage_percent;
      switch ((n === void 0 && (n = !1), e)) {
        case "COMPLETE_BUSINESS_VERIFICATION":
          return s._(/*BTDS*/ "");
        case "CREATE_AD":
          return s._(/*BTDS*/ "");
        case "ENABLE_AUTO_RELOAD":
          return n ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case "ADD_BACKUP_PAYMENT_METHOD":
          return s._(/*BTDS*/ "");
        case "UPDATE_ACCOUNT_SPEND_LIMIT":
          return r === "100%" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case "INCREASE_ACCOUNT_SPEND_LIMIT":
          return s._(/*BTDS*/ "");
        case "TURN_ON_MONTHLY_RESETS":
          return s._(/*BTDS*/ "");
        case "APPLY_DSL_BOOST":
          return o === "100%" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case "UPGRADE_TO_POSTPAY":
          return s._(/*BTDS*/ "");
        default:
          return;
      }
    }
    function p(e, t) {
      var n = t.asl,
        r = t.asl_usage_percent,
        a = t.dsl,
        i = t.dsl_usage_percent;
      switch (e) {
        case "COMPLETE_BUSINESS_VERIFICATION":
          if (a != null)
            return s._(/*BTDS*/ "", [s._param("daily spending limit", a)]);
          break;
        case "CREATE_AD":
          return s._(/*BTDS*/ "");
        case "ENABLE_AUTO_RELOAD":
          return s._(/*BTDS*/ "");
        case "ADD_BACKUP_PAYMENT_METHOD":
          return s._(/*BTDS*/ "");
        case "UPDATE_ACCOUNT_SPEND_LIMIT":
          return r === "100%"
            ? s._(/*BTDS*/ "", [s._param("account spending limit", n)])
            : s._(/*BTDS*/ "", [
                s._param("account spend limit used percentage", r),
                s._param("account spending limit", n),
              ]);
        case "INCREASE_ACCOUNT_SPEND_LIMIT":
          return s._(/*BTDS*/ "");
        case "TURN_ON_MONTHLY_RESETS":
          return s._(/*BTDS*/ "");
        case "APPLY_DSL_BOOST":
          return i === "100%"
            ? s._(/*BTDS*/ "", [
                s._param("daily spending limit", a),
                s._param("newline", u.jsx(o("react-strict-dom").html.br, {})),
              ])
            : s._(/*BTDS*/ "", [s._param("daily spending limit", a)]);
        case "UPGRADE_TO_POSTPAY":
          return s._(/*BTDS*/ "");
        default:
          return;
      }
    }
    function _(e, t) {
      return e === !0
        ? t === !0
          ? {
              actionProps: { configName: "BUSINESS_VERIFICATION_XFAC" },
              event: "onWizard",
              label: s._(/*BTDS*/ ""),
            }
          : null
        : {
            actionProps: { configName: "BUSINESS_VERIFICATION" },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
    }
    function f(e, t) {
      var n = t.is_mobile_app_or_msite,
        r = t.passes_mobile_bv_gating;
      switch (e) {
        case "COMPLETE_BUSINESS_VERIFICATION":
          return _(n, r);
        case "CREATE_AD":
          return {
            actionProps: { actionName: "CREATE_AD" },
            event: "onDone",
            label: s._(/*BTDS*/ ""),
          };
        case "ENABLE_AUTO_RELOAD":
          return {
            actionProps: { configName: "AUTO_RELOAD", shouldTurnOn: !0 },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "ADD_BACKUP_PAYMENT_METHOD":
          return {
            actionProps: { configName: "ADD_PM" },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "UPDATE_ACCOUNT_SPEND_LIMIT":
          return {
            actionProps: { configName: "UPDATE_ACCOUNT_SPEND_LIMIT" },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "INCREASE_ACCOUNT_SPEND_LIMIT":
          return {
            actionProps: {
              configName: "UPDATE_ACCOUNT_SPEND_LIMIT",
              increaseSpendLimit: !0,
            },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "TURN_ON_MONTHLY_RESETS":
          return {
            actionProps: {
              configName: "UPDATE_ACCOUNT_SPEND_LIMIT",
              increaseSpendLimit: !1,
              turnOnMonthlyResets: !0,
            },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "APPLY_DSL_BOOST":
          return {
            actionProps: {
              configName: "RESOLVE_SDC_FRICTION",
              paymentMethodID: null,
              verificationIntent: "DSL_BOOST",
            },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        case "UPGRADE_TO_POSTPAY":
          return {
            actionProps: { configName: "INTRO_AUTOMATIC_BILLING" },
            event: "onWizard",
            label: s._(/*BTDS*/ ""),
          };
        default:
          return;
      }
    }
    function g(e, t, n, r) {
      if ((r === void 0 && (r = !1), e.length === 0)) return null;
      var o = e[0],
        a = d(o, n),
        i = p(o, t),
        l = m(o, t, r),
        u = f(o, t),
        c = s._(/*BTDS*/ "");
      return a != null && i != null && l != null && u != null
        ? {
            banner: a,
            body: i,
            headline: l,
            primaryButtonProps: u,
            secondaryButtonLabel: c,
          }
        : null;
    }
    function h(e, t) {
      if (e != null) {
        var n = e.primaryButtonProps.actionProps;
        if (n.configName !== void 0)
          return function () {
            return t(e.primaryButtonProps.event, {
              configName: n.configName,
              increaseSpendLimit: n.increaseSpendLimit,
              paymentIntent: "OTHER",
              paymentMethodID: n.paymentMethodID,
              shouldTurnOn: n.shouldTurnOn,
              turnOnMonthlyResets: n.turnOnMonthlyResets,
              verificationIntent: n.verificationIntent,
            });
          };
        switch (n.actionName) {
          case "CREATE_AD":
            return function () {
              return (
                r("BillingNextActionsAdCreationActionFunction")(),
                t(e.primaryButtonProps.event)
              );
            };
        }
      }
      return null;
    }
    ((l.getNextActionContent = g), (l.getNextActionFunctionBody = h));
  },
  226,
);
