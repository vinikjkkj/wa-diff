__d(
  "AdsUnificationConversionContent",
  [
    "fbt",
    "AHGLink.react",
    "AdCampaignConversionMultiEventProducts",
    "AdsLearnMore.react",
    "AdsModeBasedBiddingStrings",
    "AdsUnificationContentUtils",
    "AdsVolumeROASUtils",
    "SequencedEventConversionsContent",
    "geoMargin",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = "272336376749096";
    function m(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function p(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function _(t, n) {
      return (
        n === void 0 && (n = !1),
        n
          ? o("AdsUnificationContentUtils").getStringOrDefault(
              s._(/*BTDS*/ "", [
                s._param(
                  "learn more",
                  c.jsx(
                    "div",
                    babelHelpers.extends(
                      {},
                      (e || (e = r("stylex"))).props(r("geoMargin").top8),
                      {
                        children: c.jsx(r("AdsLearnMore.react"), {
                          cmsID: "2035196646663270",
                          label: g(),
                        }),
                      },
                    ),
                  ),
                ),
              ]),
              t,
            )
          : o("AdsUnificationContentUtils").getStringOrDefault(
              s._(/*BTDS*/ ""),
              t,
            )
      );
    }
    function f(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e, t) {
      return (
        e === void 0 && (e = !1),
        t === void 0 && (t = !0),
        e
          ? s._(/*BTDS*/ "", [
              s._param(
                "link to help center for performance goals",
                c.jsx(r("AdsLearnMore.react"), {
                  cmsID: "355670007911605",
                  label: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : t
            ? s._(/*BTDS*/ "", [
                s._param(
                  "link to help center for performance goals",
                  c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "355670007911605",
                    label: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._param(
                  "link to help center for performance goals",
                  c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "355670007911605",
                    label: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
      );
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y() {
      return s._(/*BTDS*/ "");
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C() {
      return s._(/*BTDS*/ "");
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e, t, n, a) {
      return (
        n === void 0 && (n = !1),
        a === void 0 && (a = !1),
        a ||
        (e &&
          t ===
            r("AdCampaignConversionMultiEventProducts")
              .BANKING_AND_CREDIT_CARDS)
          ? o("SequencedEventConversionsContent")
              .CONVERSION_EVENT_SEQUENCED_EVENT_SUBTITLE
          : n
            ? s._(/*BTDS*/ "", [
                s._param(
                  "link to Meta pixel help center",
                  c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "964258670337005",
                    label: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._param(
                  "link to Meta pixel help center",
                  c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "964258670337005",
                    label: s._(/*BTDS*/ ""),
                  }),
                ),
              ])
      );
    }
    function v(t) {
      return o("AdsVolumeROASUtils").isVolumeROASEnabled()
        ? o("AdsModeBasedBiddingStrings").getBiddingGoalsHelpText()
        : o("AdsUnificationContentUtils").getStringOrDefault(
            s._(/*BTDS*/ "", [
              s._param(
                "learn more",
                c.jsx(
                  "div",
                  babelHelpers.extends(
                    {},
                    (e || (e = r("stylex"))).props(r("geoMargin").top8),
                    {
                      children: c.jsx(r("AdsLearnMore.react"), {
                        cmsID: d,
                        label: S(),
                      }),
                    },
                  ),
                ),
              ),
            ]),
            t,
          );
    }
    function S() {
      return s._(/*BTDS*/ "");
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R(t) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "learn more",
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (e || (e = r("stylex"))).props(r("geoMargin").top8),
                {
                  children: c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "1055388958765938",
                    label: E(),
                  }),
                },
              ),
            ),
          ),
        ]),
        t,
      );
    }
    function L(t) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "learn more",
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (e || (e = r("stylex"))).props(r("geoMargin").top8),
                {
                  children: c.jsx(r("AdsLearnMore.react"), {
                    cmsID: "1055388958765938",
                    label: E(),
                  }),
                },
              ),
            ),
          ),
        ]),
        t,
      );
    }
    function E() {
      return s._(/*BTDS*/ "");
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function I(t, n) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "explanation about conversion goal payments by impression",
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (e || (e = r("stylex"))).props(r("geoMargin").top8),
                { children: s._(/*BTDS*/ "") },
              ),
            ),
          ),
          s._param(
            "explanation about conversion goal payments by action",
            c.jsx(
              "div",
              babelHelpers.extends({}, e.props(r("geoMargin").top8), {
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ),
          s._param(
            "learn more",
            c.jsx(
              "div",
              babelHelpers.extends({}, e.props(r("geoMargin").top8), {
                children: c.jsx(r("AdsLearnMore.react"), {
                  cmsID: n,
                  label: T(),
                }),
              }),
            ),
          ),
        ]),
        t,
      );
    }
    function T() {
      return s._(/*BTDS*/ "");
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(t, n) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "explanation about pacing",
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (e || (e = r("stylex"))).props(r("geoMargin").top8),
                { children: s._(/*BTDS*/ "") },
              ),
            ),
          ),
          s._param(
            "explanation about accelerated delivery",
            c.jsx(
              "div",
              babelHelpers.extends({}, e.props(r("geoMargin").top8), {
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ),
          s._param(
            "learn more",
            c.jsx(
              "div",
              babelHelpers.extends({}, e.props(r("geoMargin").top8), {
                children: c.jsx(r("AdsLearnMore.react"), {
                  cmsID: n,
                  label: x(),
                }),
              }),
            ),
          ),
        ]),
        t,
      );
    }
    function x() {
      return s._(/*BTDS*/ "");
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $() {
      return s._(/*BTDS*/ "");
    }
    $.displayName = $.name + " [from " + i.id + "]";
    function P(e, t) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param("=Learn more", c.jsx(r("AHGLink.react"), { href: t })),
        ]),
        e,
      );
    }
    function N() {
      return s._(/*BTDS*/ "");
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function w() {
      return s._(/*BTDS*/ "");
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A() {
      return s._(/*BTDS*/ "");
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function O(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    function B() {
      return s._(/*BTDS*/ "", [
        s._param(
          "learn more",
          c.jsx(
            "div",
            babelHelpers.extends(
              {},
              (e || (e = r("stylex"))).props(r("geoMargin").top8),
              {
                children: c.jsx(r("AdsLearnMore.react"), {
                  cmsID: "1816962591668838",
                  label: W(),
                }),
              },
            ),
          ),
        ),
      ]);
    }
    B.displayName = B.name + " [from " + i.id + "]";
    function W() {
      return s._(/*BTDS*/ "");
    }
    W.displayName = W.name + " [from " + i.id + "]";
    function q() {
      return s._(/*BTDS*/ "");
    }
    q.displayName = q.name + " [from " + i.id + "]";
    function U(e) {
      return o("AdsUnificationContentUtils").getStringOrDefault(
        s._(/*BTDS*/ ""),
        e,
      );
    }
    ((l.COST_PER_RESULT_GOAL_CMS_ID = d),
      (l.getConversionLocationSalesDescriptionStringOrDefault = m),
      (l.getConversionLocationLeadsDescriptionStringOrDefault = p),
      (l.getConversionLocationTrafficDescriptionStringOrDefault = _),
      (l.getConversionLocationEngagementDescriptionStringOrDefault = f),
      (l.getConversionLocationLearnMoreString = g),
      (l.getPerformanceGoalDescriptionString = h),
      (l.getLeadSearchPerformanceGoalDescriptionString = y),
      (l.getPixelDescriptionString = C),
      (l.getConversionEventDescriptionString = b),
      (l.getCostPerResultTooltipStringOrDefault = v),
      (l.getClickThroughTooltipStringOrDefault = R),
      (l.getClickThroughTooltipStringOrDefaultWithMM = L),
      (l.getClickThroughTooltipLearnMoreString = E),
      (l.getViewThroughTooltipStringOrDefault = k),
      (l.getWhenYouGetChargedTooltipStringOrDefault = I),
      (l.getDeliveryTypeTooltipStringOrDefault = D),
      (l.getAppDescriptionString = $),
      (l.getAppTooltipStringOrDefault = P),
      (l.getAppEventTooltipLearnMoreString = N),
      (l.getMessagingAppsFacebookDescriptionStringOrDefault = M),
      (l.getMessagingAppsFacebookPageTooltipPart1String = w),
      (l.getMessagingAppsFacebookPageTooltipPart2String = A),
      (l.getMessagingAppsMessageDestinationTitleStringOrDefault = F),
      (l.getMessagingAppsMessageDestinationDescriptionStringOrDefault = O),
      (l.getMessagingAppsDestinationTooltipString = B),
      (l.getCallsFacebookPageDescriptionString = q),
      (l.getCallsFacebookPageTooltipStringOrDefault = U));
  },
  226,
);
