__d(
  "AdsConversionGoalStrings",
  [
    "fbt",
    "AHGHelpTrayLink2.react",
    "AdCampaignDestination",
    "AdsAPIBidStrategies",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsBwIConstants",
    "AdsCampaignGroupSetAutoScrollDataAction",
    "AdsDeliveryOptimizationGoalDescriptionStrings",
    "AdsDeliveryOptimizationGoalTitleStrings",
    "AdsEngagedPageViewsUtils",
    "AdsFullFunnelCampaignGroupStrings",
    "AdsLandingPageViewsUtils",
    "AdsLearnMore.react",
    "AdsODAXConversionChannelsUtils",
    "AdsOptimizationGoalStrings",
    "AdsPERouterHelper",
    "AdsPromotedObjectTypeOmnichannelVariationUtils",
    "AdsPromotedObjectTypes",
    "AdsReachFrequencyGKUtils",
    "AdsValueOptimizationUtils",
    "AppAndWebLPVUtils",
    "FBLogger",
    "GeoBaseText.react",
    "GeoHintText.react",
    "GeoLink.react",
    "GeoPopover.react",
    "IsAppAdUtils",
    "URI",
    "XBusinessSettingsControllerRouteBuilder",
    "adsPostInteractionUtils",
    "geoMargin",
    "gkx",
    "isIABPInUPVMigration",
    "isRebranding6sVvWithThruPlayEnabledForAccount",
    "isSixSecondVideoViewsEnabledForAccount",
    "qex",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = "750785952855662",
      p = "622772416185967",
      _ = "667667545468864",
      f = "1996857684385071",
      g = "2051461368219124",
      h = "1925542547764376",
      y = "2051461368219124",
      C = "1668455666713472",
      b = "218841515201583",
      v = "675615482516035",
      S = "209304598797141";
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L() {
      return s._(/*BTDS*/ "");
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e) {
      var t = e.hasPartnerInfoFromCampaignGroup,
        n = e.isObjectiveProductCatalogSales,
        r = e.isPcaUnificationEnabled;
      return n && !(r && t) ? L() : R();
    }
    function k(t) {
      var n,
        o = { business_id: t, tab: "ad-accounts" };
      return new (e || (e = r("URI")))(
        (n = r("XBusinessSettingsControllerRouteBuilder")
          .buildUri(o)
          .setSubDomain("business")) == null
          ? void 0
          : n.addQueryParam("nav_ref", "ads_manager_l2_dataset_selector"),
      );
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
      return d.jsx(r("GeoPopover.react"), {
        content: [
          d.jsx(
            r("GeoHintText.react"),
            { children: s._(/*BTDS*/ "") },
            "dataset-attributes-desc",
          ),
        ],
        isSticky: !1,
      });
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      var t = function () {},
        n = function () {},
        o = function () {},
        a = s._(/*BTDS*/ ""),
        i =
          e != null
            ? d.jsx(r("GeoLink.react"), {
                href: k(e),
                target: "_blank",
                children: a,
              })
            : a;
      return d.jsx(r("GeoPopover.react"), {
        content: [
          d.jsx(
            r("GeoHintText.react"),
            { children: s._(/*BTDS*/ "") },
            "pixel-desc",
          ),
          d.jsx(
            r("GeoHintText.react"),
            {
              heading: s._(/*BTDS*/ ""),
              children: s._(/*BTDS*/ "", [
                s._param("business settings link", i),
              ]),
            },
            "pixel-text-more",
          ),
          d.createElement(
            "div",
            babelHelpers.extends(
              {},
              (u || (u = r("stylex"))).props(r("geoMargin").top12),
              { key: "related-articles" },
            ),
            d.jsx(r("GeoBaseText.react"), {
              color: "value",
              size: "valueDescription",
              xstyle: r("geoMargin").top12,
              children: s._(/*BTDS*/ ""),
            }),
          ),
          d.createElement(
            "div",
            babelHelpers.extends({}, u.props(r("geoMargin").top4), {
              key: "article-1",
            }),
            d.jsx(r("AHGHelpTrayLink2.react"), {
              helpCenterID: m,
              label: s._(/*BTDS*/ ""),
              onClick: n,
            }),
          ),
          d.createElement(
            "div",
            babelHelpers.extends({}, u.props(r("geoMargin").top8), {
              key: "article-2",
            }),
            d.jsx(r("AHGHelpTrayLink2.react"), {
              helpCenterID: p,
              label: s._(/*BTDS*/ ""),
              onClick: o,
            }),
          ),
        ],
        heading: s._(/*BTDS*/ ""),
        isSticky: !1,
        onToggle: t,
      });
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x() {
      return s._(/*BTDS*/ "");
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $() {
      return s._(/*BTDS*/ "");
    }
    $.displayName = $.name + " [from " + i.id + "]";
    function P() {
      return s._(/*BTDS*/ "");
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N() {
      var e = function () {};
      return d.jsx(r("GeoPopover.react"), {
        content: [
          d.jsx(
            r("GeoHintText.react"),
            { children: s._(/*BTDS*/ "") },
            "partner-platform-event-desc",
          ),
          d.createElement(
            "div",
            babelHelpers.extends(
              {},
              (u || (u = r("stylex"))).props(r("geoMargin").top4),
              { key: "article-1" },
            ),
            d.jsx(r("AHGHelpTrayLink2.react"), {
              helpCenterID: _,
              label: s._(/*BTDS*/ ""),
              onClick: function () {},
            }),
          ),
        ],
        heading: s._(/*BTDS*/ ""),
        isSticky: !1,
        onToggle: e,
      });
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M() {
      return s._(/*BTDS*/ "");
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w() {
      return s._(/*BTDS*/ "");
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A() {
      return s._(/*BTDS*/ "", [
        s._param(
          "link to Meta pixel help center",
          d.jsx(r("AdsLearnMore.react"), {
            cmsID: "964258670337005",
            label: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F() {
      return s._(/*BTDS*/ "");
    }
    F.displayName = F.name + " [from " + i.id + "]";
    function O() {
      return s._(/*BTDS*/ "");
    }
    O.displayName = O.name + " [from " + i.id + "]";
    function B(e, t) {
      return (
        t === void 0 && (t = !1),
        e === r("AdCampaignDestination").INSTAGRAM_PROFILE_AND_FACEBOOK_PAGE
          ? r("isIABPInUPVMigration")(t)
            ? Et
            : It
          : e === r("AdCampaignDestination").FACEBOOK_PAGE
            ? kt
            : Et
      );
    }
    var W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ "");
    function z() {
      return s._(/*BTDS*/ "", [
        s._implicitParam("=m0", d.jsx("b", { children: s._(/*BTDS*/ "") })),
        s._implicitParam("=m2", d.jsx("b", { children: s._(/*BTDS*/ "") })),
      ]);
    }
    z.displayName = z.name + " [from " + i.id + "]";
    function j() {
      return s._(/*BTDS*/ "", [
        s._implicitParam("=m0", d.jsx("b", { children: s._(/*BTDS*/ "") })),
        s._implicitParam("=m2", d.jsx("b", { children: s._(/*BTDS*/ "") })),
      ]);
    }
    j.displayName = j.name + " [from " + i.id + "]";
    var K = s._(/*BTDS*/ "");
    function Q(e) {
      return e
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "");
    }
    var X = s._(/*BTDS*/ "");
    function Y(e, t) {
      return e
        ? t === !0
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : r("gkx")("4169")
            ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
            : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : t === !0
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    var J = s._(/*BTDS*/ ""),
      Z = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      ee = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ ""),
      ne = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      le = s._(/*BTDS*/ "");
    function se() {
      return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    var ue = s._(/*BTDS*/ "");
    function ce() {
      return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function de(e) {
      return e
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "");
    }
    function me() {
      return r("gkx")("4169")
        ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
    }
    function pe() {
      return r("gkx")("4169")
        ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
    }
    var _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      he = s._(/*BTDS*/ ""),
      ye = s._(/*BTDS*/ "");
    function Ce(e) {
      return e
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "");
    }
    var be = s._(/*BTDS*/ ""),
      ve = s._(/*BTDS*/ "");
    function Se(e) {
      return e
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "");
    }
    var Re = s._(/*BTDS*/ ""),
      Le = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Ee = s._(/*BTDS*/ "");
    function ke(e) {
      return e
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
        : s._(/*BTDS*/ "");
    }
    var Ie = s._(/*BTDS*/ ""),
      Te = s._(/*BTDS*/ ""),
      De = s._(/*BTDS*/ ""),
      xe = s._(/*BTDS*/ ""),
      $e = function (t) {
        return t === !0
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Pe = function (t) {
        return t === !0
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Ne = o("AdsValueOptimizationUtils").genRenameToROASEnabled()
        ? Te
        : s._(/*BTDS*/ ""),
      Me = function (t) {
        return r("IsAppAdUtils").isInAppAdsEligible(
          r("AdsAPIObjectives").APP_INSTALLS,
          null,
          t,
          r("AdsAPIOptimizationGoals").VALUE,
        )
          ? r("gkx")("4169")
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
          : r("gkx")("4169")
            ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
            : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      we = s._(/*BTDS*/ ""),
      Ae = s._(/*BTDS*/ ""),
      Fe = s._(/*BTDS*/ ""),
      Oe = s._(/*BTDS*/ ""),
      Be = s._(/*BTDS*/ ""),
      We = s._(/*BTDS*/ ""),
      qe = s._(/*BTDS*/ ""),
      Ue = s._(/*BTDS*/ ""),
      Ve = s._(/*BTDS*/ "");
    function He(e) {
      return e === r("AdsAPIOptimizationGoals").REACH
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function Ge(e) {
      return o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding() ||
        o("AdsLandingPageViewsUtils").shouldUseLpvRebrandingAnnouncement() ||
        o("AppAndWebLPVUtils").shouldUseAppLpv()
        ? r("gkx")("4169")
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : e
          ? o("AdsLandingPageViewsUtils").shouldUseUnifiedTrafficProduct()
            ? r("gkx")("4169")
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : r("gkx")("4169")
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function ze() {
      return o(
        "AdsEngagedPageViewsUtils",
      ).canSeeEngagedPageViewOptimizationGoal()
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    var je = s._(/*BTDS*/ ""),
      Ke = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Qe = s._(/*BTDS*/ ""),
      Xe = function () {
        return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Ye = function () {
        return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Je = s._(/*BTDS*/ ""),
      Ze = function () {
        return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      et = s._(/*BTDS*/ ""),
      tt = function () {
        return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      nt = function () {
        return et;
      },
      rt = function () {
        return tt();
      },
      ot = s._(/*BTDS*/ ""),
      at = function () {
        return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      it = s._(/*BTDS*/ ""),
      lt = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      st = s._(/*BTDS*/ ""),
      ut = s._(/*BTDS*/ ""),
      ct = function (t) {
        return t === r("AdsPromotedObjectTypes").WHATSAPP
          ? s._(/*BTDS*/ "")
          : r("gkx")("4169")
            ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
            : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      dt = s._(/*BTDS*/ ""),
      mt = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      pt = s._(/*BTDS*/ ""),
      _t = s._(/*BTDS*/ ""),
      ft = s._(/*BTDS*/ ""),
      gt = s._(/*BTDS*/ ""),
      ht = s._(/*BTDS*/ ""),
      yt = s._(/*BTDS*/ ""),
      Ct = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      bt = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      vt = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      St = s._(/*BTDS*/ ""),
      Rt = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      Lt = s._(/*BTDS*/ ""),
      Et = s._(/*BTDS*/ ""),
      kt = s._(/*BTDS*/ ""),
      It = s._(/*BTDS*/ ""),
      Tt = s._(/*BTDS*/ ""),
      Dt = function () {
        return r("gkx")("4169")
          ? s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))])
          : s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
      },
      xt = s._(/*BTDS*/ ""),
      $t = s._(/*BTDS*/ ""),
      Pt = s._(/*BTDS*/ ""),
      Nt = r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      Mt = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: s._(/*BTDS*/ ""),
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").REACH,
          r("AdsAPIOptimizationGoals").IMPRESSIONS,
          r("AdsAPIOptimizationGoals").AD_RECALL_LIFT,
        ],
      },
      wt = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").LINK_CLICKS,
          r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS,
          r("AdsAPIOptimizationGoals").ENGAGED_PAGE_VIEWS,
        ],
      },
      At = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [r("AdsAPIOptimizationGoals").QUALITY_CALL],
      },
      Ft = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").VALUE,
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").LEAD_GENERATION,
          r("AdsAPIOptimizationGoals").QUALITY_LEAD,
        ],
      },
      Ot = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").POST_ENGAGEMENT,
          r("AdsAPIOptimizationGoals").EVENT_RESPONSES,
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").CONVERSATIONS,
          r("AdsAPIOptimizationGoals").MESSAGING_DEEP_CONVERSATION_AND_FOLLOW,
          r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION,
          r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT,
          r("AdsAPIOptimizationGoals").VALUE,
          r("AdsAPIOptimizationGoals").LEAD_GENERATION,
        ],
      },
      Bt = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").POST_ENGAGEMENT,
          r("AdsAPIOptimizationGoals").EVENT_RESPONSES,
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").CONVERSATIONS,
          r("AdsAPIOptimizationGoals").MESSAGING_DEEP_CONVERSATION_AND_FOLLOW,
          r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION,
          r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT,
          r("AdsAPIOptimizationGoals").VALUE,
          r("AdsAPIOptimizationGoals").LEAD_GENERATION,
          r("AdsAPIOptimizationGoals").THRUPLAY,
          r("AdsAPIOptimizationGoals").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS,
          r("AdsAPIOptimizationGoals").REMINDERS_SET,
          r("AdsAPIOptimizationGoals").LINK_CLICKS,
        ],
      },
      Wt = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").THRUPLAY,
          r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS,
          r("AdsAPIOptimizationGoals").CONSIDERATION,
          r("AdsAPIOptimizationGoals").POST_ENGAGEMENT,
          r("AdsAPIOptimizationGoals").EVENT_RESPONSES,
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").CONVERSATIONS,
          r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION,
          r("AdsAPIOptimizationGoals").VALUE,
          r("AdsAPIOptimizationGoals").LEAD_GENERATION,
        ],
      },
      qt = {
        mainSelectorGroupName: s._(/*BTDS*/ ""),
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").APP_INSTALLS,
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").VALUE,
          r("AdsAPIOptimizationGoals").IN_APP_VALUE,
          r("AdsAPIOptimizationGoals").APP_INSTALLS_AND_OFFSITE_CONVERSIONS,
        ],
      },
      Ut = function () {
        var e;
        return {
          mainSelectorGroupName: pt,
          otherSelectorGroupName: _t,
          mainSelectorGroupGoals: [
            (e = r("AdsAPIOptimizationGoals")).VALUE,
            e.OFFSITE_CONVERSIONS,
            e.CONVERSATIONS,
            e.MESSAGING_PURCHASE_CONVERSION,
            e.MEANINGFUL_CALL_ATTEMPT,
          ],
        };
      },
      Vt = {
        mainSelectorGroupName: ft,
        otherSelectorGroupName: _t,
        mainSelectorGroupGoals: [
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          r("AdsAPIOptimizationGoals").VALUE,
        ],
      },
      Ht = function (t, n) {
        return (
          n === r("AdsPromotedObjectTypes").MESSENGER &&
          (t === r("AdsAPIObjectives").OUTCOME_SALES ||
            t === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT)
        );
      },
      Gt = function (t, n, a) {
        return Ht(t, a)
          ? te
          : t === r("AdsAPIObjectives").APP_INSTALLS
            ? Ne
            : n
              ? o("AdsValueOptimizationUtils").genRenameToROASEnabled()
                ? Te
                : De
              : Ie;
      },
      zt = function (t, n, a, i, l) {
        return Ht(t, a)
          ? ne
          : t === r("AdsAPIObjectives").APP_INSTALLS
            ? Me(i)
            : n
              ? o("AdsValueOptimizationUtils").genRenameToROASEnabled()
                ? Pe(l)
                : $e(l)
              : xe;
      };
    function jt(e) {
      switch (e) {
        case r("AdsAPIOptimizationGoals").IMPRESSIONS:
          return Ee;
        case "OFFSITE_CONVERSIONS_CLO":
          return ue;
        case r("AdsAPIOptimizationGoals")
          .MESSAGING_DEEP_CONVERSATION_AND_FOLLOW:
          return ae;
        case r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION:
          return J;
        case r("AdsAPIOptimizationGoals").SUBSCRIBERS:
          return fe;
        case r("AdsAPIOptimizationGoals").AD_RECALL_LIFT:
          return je;
        case r("AdsAPIOptimizationGoals").THRUPLAY:
          return Qe;
        case r("AdsAPIOptimizationGoals").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS:
          return Je;
        case r("AdsAPIOptimizationGoals").CONSIDERATION:
          return ot;
        case r("AdsAPIOptimizationGoals").QUALITY_CALL:
          return it;
        case r("AdsAPIOptimizationGoals").QUALITY_LEAD:
          return dt;
        case r("AdsAPIOptimizationGoals").EVENT_RESPONSES:
          return St;
        case r("AdsAPIOptimizationGoals").PAGE_LIKES:
          return Lt;
        case r("AdsAPIOptimizationGoals").APP_INSTALLS:
          return Tt;
        case r("AdsAPIOptimizationGoals").VISIT_INSTAGRAM_PROFILE:
          return Et;
        case r("AdsAPIOptimizationGoals").REMINDERS_SET:
          return pn;
        case r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT:
          return fn;
        case r("AdsAPIOptimizationGoals").IN_APP_VALUE:
          return xt;
        case r("AdsAPIOptimizationGoals").APP_INSTALLS_AND_OFFSITE_CONVERSIONS:
          return Pt;
        case r("AdsAPIOptimizationGoals").ENGAGED_PAGE_VIEWS:
          return Ve;
        default:
          return null;
      }
    }
    function Kt(e, t, n, a, i, l, s, u) {
      u === void 0 && (u = !1);
      var c = o("AdsOptimizationGoalStrings").getEffectiveObjective(t, n),
        d = jt(e);
      if (d != null) return d;
      switch (e) {
        case r("AdsAPIOptimizationGoals").VALUE:
        case r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND:
          return Gt(t, a, n);
        case r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS:
          return o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding()
            ? Ae
            : we;
        case r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS:
          return s === !0
            ? le
            : o("AdsOptimizationGoalStrings").getOffsiteConversionsTitle(
                c,
                n,
                !0,
              );
        case r("AdsAPIOptimizationGoals").LINK_CLICKS:
          return o(
            "AdsODAXConversionChannelsUtils",
          ).shouldReplaceByInteractionsContent(n, t)
            ? ye
            : o("AdsOptimizationGoalStrings").getLinkClicksTitle(!0);
        case r("AdsAPIOptimizationGoals").REACH:
          return o("AdsOptimizationGoalStrings").getReachTitle(c, !0);
        case r("AdsAPIOptimizationGoals").CONVERSATIONS:
          return r("qex")._("316") === !0 ? oe : re;
        case r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS:
          return r("isRebranding6sVvWithThruPlayEnabledForAccount")() ? Qe : et;
        case r("AdsAPIOptimizationGoals").LEAD_GENERATION:
          return t === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ? ut : st;
        case r("AdsAPIOptimizationGoals").POST_ENGAGEMENT:
          return i === r("AdCampaignDestination").INSTAGRAM_LIVE ||
            i === r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE ||
            l === !0
            ? yt
            : ht;
        case r("AdsAPIOptimizationGoals").PROFILE_VISIT:
          return B(i, u);
        case r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT:
          return B(i, u);
        default:
          return e in r("AdsDeliveryOptimizationGoalTitleStrings")
            ? r("AdsDeliveryOptimizationGoalTitleStrings")[e]
            : (r("FBLogger")("ads").warn("Unexpected performance goal: %s", e),
              e);
      }
    }
    function Qt(e) {
      return e === r("AdCampaignDestination").FACEBOOK_PAGE
        ? yn()
        : e === r("AdCampaignDestination").INSTAGRAM_PROFILE
          ? Cn()
          : hn();
    }
    function Xt(e) {
      return e === r("AdCampaignDestination").INSTAGRAM_LIVE ||
        e === r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE
        ? vt()
        : o("adsPostInteractionUtils").getIsEnabledForPostInteractionContent()
          ? bt()
          : Ct();
    }
    function Yt() {
      return r("isSixSecondVideoViewsEnabledForAccount")() &&
        r("isRebranding6sVvWithThruPlayEnabledForAccount")()
        ? Ye()
        : Xe();
    }
    function Jt(e) {
      switch (e) {
        case "OFFSITE_CONVERSIONS_CLO":
          return ce();
        case r("AdsAPIOptimizationGoals")
          .MESSAGING_DEEP_CONVERSATION_AND_FOLLOW:
          return ie;
        case r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION:
          return Z;
        case r("AdsAPIOptimizationGoals").SUBSCRIBERS:
          return ge();
        case r("AdsAPIOptimizationGoals").AD_RECALL_LIFT:
          return Ke();
        case r("AdsAPIOptimizationGoals").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS:
          return Ze();
        case r("AdsAPIOptimizationGoals").CONSIDERATION:
          return at();
        case r("AdsAPIOptimizationGoals").QUALITY_CALL:
          return lt();
        case r("AdsAPIOptimizationGoals").QUALITY_LEAD:
          return mt();
        case r("AdsAPIOptimizationGoals").EVENT_RESPONSES:
          return Rt();
        case r("AdsAPIOptimizationGoals").APP_INSTALLS:
          return Dt();
        case r("AdsAPIOptimizationGoals").REMINDERS_SET:
          return _n();
        case r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT:
          return gn();
        case r("AdsAPIOptimizationGoals").IN_APP_VALUE:
          return $t;
        case r("AdsAPIOptimizationGoals").APP_INSTALLS_AND_OFFSITE_CONVERSIONS:
          return Nt;
        case r("AdsAPIOptimizationGoals").ENGAGED_PAGE_VIEWS:
          return ze();
        default:
          return null;
      }
    }
    function Zt(e, t, n, a, i, l, s, u, c) {
      var d = o("AdsOptimizationGoalStrings").getEffectiveObjective(t, n),
        m = Jt(e);
      if (m != null) return m;
      switch (e) {
        case r("AdsAPIOptimizationGoals").VALUE:
        case r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND:
          return zt(t, a, n, i, s);
        case r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS:
          return Ge(a);
        case r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS:
          return c === !0
            ? se()
            : o("AdsOptimizationGoalStrings").getOffsiteConversionsDescription(
                d,
                n,
                !0,
                a,
                t,
                s,
              );
        case r("AdsAPIOptimizationGoals").LINK_CLICKS:
          return o(
            "AdsODAXConversionChannelsUtils",
          ).shouldReplaceByInteractionsContent(n, t)
            ? o("AdsOptimizationGoalStrings").GROUP_JOINS_DESCRIPTION
            : Ce(a);
        case r("AdsAPIOptimizationGoals").REACH:
          return en(t, a);
        case r("AdsAPIOptimizationGoals").IMPRESSIONS:
          return ke(a);
        case r("AdsAPIOptimizationGoals").CONVERSATIONS:
          return de(a);
        case r("AdsAPIOptimizationGoals").THRUPLAY:
          return Yt();
        case r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS:
          return r("isRebranding6sVvWithThruPlayEnabledForAccount")()
            ? Ye()
            : tt();
        case r("AdsAPIOptimizationGoals").LEAD_GENERATION:
          return t === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ? ee : ct(n);
        case r("AdsAPIOptimizationGoals").POST_ENGAGEMENT:
          return Xt(l);
        case r("AdsAPIOptimizationGoals").PROFILE_AND_PAGE_ENGAGEMENT:
          return Qt(l);
        default:
          return e in r("AdsDeliveryOptimizationGoalDescriptionStrings")
            ? r("AdsDeliveryOptimizationGoalDescriptionStrings")[e]
            : (r("FBLogger")("ads").warn("Unexpected performance goal: %s", e),
              r("AdsDeliveryOptimizationGoalDescriptionStrings")[
                r("AdsAPIOptimizationGoals").NONE
              ]);
      }
    }
    var en = function (t, n) {
        return t === r("AdsAPIObjectives").OUTCOME_AWARENESS ||
          t === r("AdsAPIObjectives").OUTCOME_SALES
          ? Le()
          : Se(n);
      },
      tn = function (t, n, a, i, l, s) {
        switch ((l === void 0 && (l = !1), s === void 0 && (s = !1), t)) {
          case r("AdsAPIObjectives").OUTCOME_AWARENESS:
            return Mt;
          case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
            return l
              ? Wt
              : o(
                    "AdsReachFrequencyGKUtils",
                  ).isAccountEligibleForPostEngagementEnhancements2025()
                ? Bt
                : Ot;
          case r("AdsAPIObjectives").OUTCOME_SALES:
          case r("AdsAPIObjectives").CONVERSIONS:
            return a === r("AdsPromotedObjectTypes").PRODUCT_SET ? Vt : Ut();
          case r("AdsAPIObjectives").LINK_CLICKS:
            return n === r("AdsAPIOptimizationGoals").QUALITY_CALL
              ? At
              : o(
                    "AdsLandingPageViewsUtils",
                  ).shouldUseLPVToVisitsRebranding() &&
                  a !== r("AdsPromotedObjectTypes").MOBILE_APP
                ? babelHelpers.extends({}, wt, {
                    mainSelectorGroupGoals: wt.mainSelectorGroupGoals.filter(
                      function (e) {
                        return e !== r("AdsAPIOptimizationGoals").LINK_CLICKS;
                      },
                    ),
                  })
                : wt;
          case r("AdsAPIObjectives").OUTCOME_LEADS:
            return Ft;
          case r("AdsAPIObjectives").APP_INSTALLS:
            if (!i) return qt;
        }
      };
    function nn(e) {
      var t;
      return (t = o("AdsBwIConstants").AdsBwIPerformanceGoalDisabledSales(e)) !=
        null
        ? t
        : null;
    }
    function rn(e, t, n, a, i, l, s, u) {
      return u
        ? U
        : i
          ? V
          : e === r("AdsPromotedObjectTypes").WEB_AND_APP
            ? G
            : e === r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE ||
                e === "PRODUCT_SET_AND_IN_STORE"
              ? z()
              : e === r("AdsPromotedObjectTypes").WEBSITE_APP_AND_IN_STORE ||
                  e === "PRODUCT_SET_WEBSITE_APP_AND_INSTORE"
                ? j()
                : e === r("AdsPromotedObjectTypes").WEB_AND_SHOP
                  ? H
                  : t
                    ? nn(a)
                    : n
                      ? q
                      : l &&
                          Object.values(r("AdsPromotedObjectTypes")).includes(e)
                        ? an(
                            s != null ? s : "",
                            null,
                            e != null
                              ? o(
                                  "AdsPromotedObjectTypeOmnichannelVariationUtils",
                                ).getPromotedObjectType(e)
                              : null,
                            !1,
                            t,
                            a,
                            null,
                            r("AdsAPIBidStrategies").NONE,
                          )
                        : null;
    }
    function on(e, t, n, r) {
      if (r) return U;
      if (n) return V;
      if (e) {
        var o = nn(t);
        if (o != null) return o;
      }
      return q;
    }
    function an(e, t, n, a, i, l, u, c, d) {
      if (i) {
        var m = nn(l);
        if (m != null) return m;
      }
      var p = Kt(e, t, n, a, u);
      return c === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
        ? ln()
        : d === !0 && e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
          ? o("AdsFullFunnelCampaignGroupStrings")
              .CONVERSIONS_IS_THE_ONLY_PERFORMANCE_GOAL_AVAILABLE_FOR_FULL_FUNNEL
          : s._(/*BTDS*/ "", [s._param("available optimization goal", p)]);
    }
    an.displayName = an.name + " [from " + i.id + "]";
    function ln() {
      var e = function (t) {
        (r("AdsCampaignGroupSetAutoScrollDataAction").dispatch(
          { shouldAutoScroll: !0 },
          {
            line: "2461",
            module: "AdsConversionGoalStrings.js",
            moduleID: i.id,
          },
        ),
          r("AdsPERouterHelper").getRouteBuilder().section("L3").navigate());
      };
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          d.jsx(r("GeoLink.react"), { onClick: e, children: s._(/*BTDS*/ "") }),
        ),
      ]);
    }
    ln.displayName = ln.name + " [from " + i.id + "]";
    function sn() {
      return s._(/*BTDS*/ "");
    }
    sn.displayName = sn.name + " [from " + i.id + "]";
    function un(e, t, n, o, a) {
      if (o === !0) return null;
      if (e === r("AdsAPIObjectives").OUTCOME_LEADS)
        return t === r("AdsPromotedObjectTypes").PHONE_CALL
          ? s._(/*BTDS*/ "")
          : t === r("AdsPromotedObjectTypes").WHATSAPP &&
              a === r("AdCampaignDestination").WHATSAPP &&
              n === r("AdsAPIOptimizationGoals").CONVERSATIONS
            ? r("gkx")("4169")
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
      if (t === r("AdsPromotedObjectTypes").PAGE) return sn();
      if (t === r("AdsPromotedObjectTypes").REMINDER)
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      if (
        t === r("AdsPromotedObjectTypes").WEB_AND_APP &&
        n === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
      )
        return G;
      if (e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT) {
        if (t === r("AdsPromotedObjectTypes").PHONE_CALL)
          return s._(/*BTDS*/ "");
        if (t === r("AdsPromotedObjectTypes").IG_PROFILE_AND_FB_PAGE)
          return n === r("AdsAPIOptimizationGoals").PAGE_LIKES
            ? sn()
            : s._(/*BTDS*/ "");
      }
      return null;
    }
    function cn() {
      return s._(/*BTDS*/ "");
    }
    cn.displayName = cn.name + " [from " + i.id + "]";
    function dn() {
      return s._(/*BTDS*/ "", [s._param("link to people", s._(/*BTDS*/ ""))]);
    }
    dn.displayName = dn.name + " [from " + i.id + "]";
    var mn = s._(/*BTDS*/ ""),
      pn = s._(/*BTDS*/ ""),
      _n = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      fn = s._(/*BTDS*/ ""),
      gn = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      hn = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      yn = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      Cn = function () {
        return r("gkx")("4169") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      bn = function (t) {
        switch (t) {
          case r("AdsAPIOptimizationGoals").POST_ENGAGEMENT:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: f,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").THRUPLAY:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: g,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: h,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: y,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").EVENT_RESPONSES:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: C,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").LINK_CLICKS:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: S,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").REACH:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: b,
              label: s._(/*BTDS*/ ""),
            });
          case r("AdsAPIOptimizationGoals").IMPRESSIONS:
            return d.jsx(r("AdsLearnMore.react"), {
              cmsID: v,
              label: s._(/*BTDS*/ ""),
            });
          default:
            return null;
        }
      };
    ((l.getConversionSectionLabel = R),
      (l.getCatalogSalesSectionLabel = L),
      (l.getConversionGoalsSectionLabel = E),
      (l.getDatasetAttributesDescriptionString = I),
      (l.getDatasetAttributesTooltipContent = T),
      (l.getDatasetTooltipContent = D),
      (l.getPixelEventsLabel = x),
      (l.getPartnerPlatformEventsLabel = $),
      (l.getWebsiteAndAppEventsLabel = P),
      (l.getPartnerPlatformEventTooltipContent = N),
      (l.getIntegrationSectionLabel = M),
      (l.getIntegrationSectionSubheader = w),
      (l.getConversionEventHelpText = A),
      (l.getNewSEOConversionEventHelpText = F),
      (l.getConversionEventTypeLabel = O),
      (l.PERFORMANCE_GOAL_FIELD_PLACEHOLDER = W),
      (l.PERFORMANCE_GOAL_FIELD_DISABLED_MESSAGE_WEBSITE_AND_IN_STORE = z),
      (l.PERFORMANCE_GOAL_FIELD_DISABLED_MESSAGE_WEBSITE_APP_AND_IN_STORE = j),
      (l.MAXIMIZE_APP_EVENTS_TITLE = K),
      (l.getMaximizeAppEventsDescription = Q),
      (l.MAXIMIZE_CONVERSIONS_TITLE = X),
      (l.getMaximizeConversionsDescription = Y),
      (l.getMaximizeConversionsDescriptionForEngagement = me),
      (l.getMaximizeAppEventsDescriptionForEngagement = pe),
      (l.MAXIMIZE_CONVERSIONS_DESCRIPTION_SHORT_VERSION = _e),
      (l.MAXIMIZE_LINK_CLICKS_TITLE = he),
      (l.MAXIMIZE_GROUP_JOINS_TITLE = ye),
      (l.MAXIMIZE_DAILY_UNIQUE_REACH_TITLE = be),
      (l.POST_INTERACTION_TITLE = ve),
      (l.MAXIMIZE_REACH_TITLE = Re),
      (l.MAXIMIZE_LANDING_PAGE_VIEWS_TITLE = we),
      (l.MAXIMIZE_VISITS_TITLE = Ae),
      (l.MAXIMIZE_LANDING_PAGE_VIEWS_TITLE_SHORT = Fe),
      (l.MAXIMIZE_VISITS_TITLE_SHORT = Oe),
      (l.MAXIMIZE_LANDING_PAGE_VIEWS_TITLE_INSIGHT_LED = Be),
      (l.MAXIMIZE_VISITS_TITLE_INSIGHT_LED = We),
      (l.MAXIMIZE_LANDING_PAGE_VIEWS_TITLE_LONG = qe),
      (l.MAXIMIZE_VISITS_TITLE_LONG = Ue),
      (l.getReachImpressionsDisabledUnderPostEngagementMessage = He),
      (l.getMaximizeThruPlayDescription = Xe),
      (l.getMaximizeThruPlayRebrandedDescription = Ye),
      (l.getSixSecondVideoViewsTitle = nt),
      (l.getSixSecondVideoViewsDescription = rt),
      (l.PAGE_LABEL_FOR_WHATSAPP_PAGE_SELECTOR = gt),
      (l.MAXIMIZE_INTERACTIONS = yt),
      (l.getTitle = Kt),
      (l.getDescription = Zt),
      (l.getPerformanceGoalDropdownSpecByObjective = tn),
      (l.getDisabledPerformanceGoalTooltip = rn),
      (l.getDisabledPerformanceGoalTooltipForPublishedCampaign = on),
      (l.getDisabledPerformanceGoalToolTipForSingleOptimizationGoalAvailable =
        an),
      (l.getDisabledPerformanceGoalText = un),
      (l.getIneligibleCatalogSaleVOHoverCardContent = cn),
      (l.getProductCatalogSalesDescription = dn),
      (l.APP_PROMO_TITLE_FOR_KPI_EXPRESSION = mn),
      (l.getProfileVisitFollowPerformanceGoalMultiDestinationDescription = hn),
      (l.getProfileVisitFollowPerformanceGoalFBDestinationDescription = yn),
      (l.getProfileVisitFollowPerformanceGoalIGDestinationDescription = Cn),
      (l.getEngagementGoalsHelperDocs = bn));
  },
  226,
);
