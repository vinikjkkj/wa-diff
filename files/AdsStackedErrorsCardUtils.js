__d(
  "AdsStackedErrorsCardUtils",
  [
    "errorCode",
    "fbt",
    "$InternalEnum",
    "AdsCCLogContextValue",
    "AdsErrorCTAClickLoggingUtils",
    "AdsLearnMore.react",
    "AdsLearnMoreStrings",
    "AdsLoginAs",
    "GeoLink.react",
    "GeoText.react",
    "JSResourceForInteraction",
    "adsFormatErrorMessage",
    "cr:242",
    "promiseDone",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = e.useContext,
      m = n("$InternalEnum")({
        MODAL: "modal",
        ONE_CLICK: "one-click-apply",
        LINK: "link",
        PATH: "path",
        OTHER: "other",
      });
    function p(e) {
      return e.key === 4469002 ? e.message : r("adsFormatErrorMessage")(e);
    }
    function _(e, t, n) {
      n === void 0 && (n = "link");
      var o = d(r("AdsCCLogContextValue"));
      return function () {
        return o.onLogCTAClick(t, e.key.toString(), "cta", n, 0, e.fragmentID);
      };
    }
    var f = [5015033, 5015035],
      g = r("JSResourceForInteraction")(
        "AYMTPredictedTeenAdvertisingLimitedEnforcementModalOpen",
      ).__setRef("AdsStackedErrorsCardUtils");
    function h(e) {
      var t = e.error,
        n = p(t),
        a = u._(/*BTDS*/ ""),
        i = _(t, a);
      return f.includes(Number(t.key))
        ? c.jsxs(r("GeoText.react"), {
            overflowWrap: "break-word",
            children: [
              n,
              " ",
              c.jsx(r("GeoLink.react"), {
                "data-testid": void 0,
                onClick: function () {
                  (i(),
                    o("AdsErrorCTAClickLoggingUtils").logErrorCardCTAClick(
                      t,
                      "bau",
                    ),
                    r("promiseDone")(
                      g.load().then(function (e) {
                        return e();
                      }),
                    ));
                },
                children: a,
              }),
            ],
          })
        : c.jsx(r("GeoText.react"), {
            overflowWrap: "break-word",
            children: n,
          });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.error,
        n = _(t, o("AdsLearnMoreStrings").STANDALONE_LEARN_MORE);
      return t.help_center_id == null
        ? null
        : c.jsx(r("AdsLearnMore.react"), {
            cmsID: String(t.help_center_id),
            isStandalone: !1,
            onClick: function () {
              (n(),
                o("AdsErrorCTAClickLoggingUtils").logErrorCardCTAClick(
                  t,
                  "bau",
                ));
            },
          });
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t = e.error;
      if (
        !o("AdsLoginAs").isEmployeeContingentOrUsingLoginAs() ||
        (t == null ? void 0 : t.www_request_id) == null
      )
        return null;
      var n =
        "http://www.internalfb.com/intern/ads_interface/log_viewer/?query_type=requestID&www_request_id=" +
        t.www_request_id;
      return c.jsx("div", {
        children: c.jsx("a", {
          href: n,
          target: "_blank",
          children: u._(/*BTDS*/ ""),
        }),
      });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t,
        r = e.adObjectID,
        a = e.adObjectLevel,
        i = e.error;
      if (!o("AdsLoginAs").isEmployeeContingentOrUsingLoginAs() || !n("cr:242"))
        return null;
      var l = i.key ? String(i.key) : null,
        s = (t = i.fragmentID) != null ? t : null;
      return i.isDeliveryIssue
        ? c.jsx(n("cr:242").AdsManagerGuidedInvestigationAndOpesMidComponent, {
            adObjectID: r,
            adObjectLevel: a,
            errorCode: l,
            fragmentID: s,
            postProcessingOpesMid: i.opes_mid,
          })
        : c.jsx(n("cr:242").AdsManagerGuidedInvestigationAndOpesMidComponent, {
            adObjectID: r,
            adObjectLevel: a,
            errorCode: l,
            fragmentID: s,
            validationOpesMid: i.opes_mid,
          });
    }
    ((b.displayName = b.name + " [from " + i.id + "]"),
      (l.AdsErrorCustomCTAType = m),
      (l.getErrorText = p),
      (l.AdsStackedErrorText = h),
      (l.HelpLink = y),
      (l.AdlogLink = C),
      (l.AdsPublishingGuidedInvestigation = b));
  },
  226,
);
