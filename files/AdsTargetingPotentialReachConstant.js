__d(
  "AdsTargetingPotentialReachConstant",
  [
    "fbt",
    "$InternalEnum",
    "AHGUtils",
    "AdsHelpTrayUIActions",
    "AdsUniqueMetricsID",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = u.jsx(r("GeoLink.react"), {
        onClick: function () {
          return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
            o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
          );
        },
        children: s._(/*BTDS*/ ""),
      }),
      d = { message: s._(/*BTDS*/ "") },
      m = { message: s._(/*BTDS*/ "") },
      p = u.jsx(r("GeoLink.react"), {
        onClick: function () {
          return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
            o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
          );
        },
        children: s._(/*BTDS*/ ""),
      }),
      _ = u.jsx(r("GeoLink.react"), {
        onClick: function () {
          return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
            o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
          );
        },
        children: s._(/*BTDS*/ ""),
      }),
      f = function () {
        return u.jsx(r("GeoLink.react"), {
          display: "inline",
          href: o("AHGUtils").getHelpCenterURI(
            o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
          ),
          target: "_blank",
          children: d.message,
        });
      },
      g = function () {
        return u.jsx(r("GeoLink.react"), {
          display: "inline",
          href: o("AHGUtils").getHelpCenterURI(
            o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
          ),
          target: "_blank",
          children: m.message,
        });
      },
      h = s._(/*BTDS*/ "", [s._param("Accounts Center accounts", p)]),
      y = s._(/*BTDS*/ "", [s._param("Meta Accounts", _)]),
      C = s._(/*BTDS*/ "", [s._param("people", c)]),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      T = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      D = s._(/*BTDS*/ ""),
      x = n("$InternalEnum").Mirrored(["Overview", "Details"]),
      $ = [
        { label: s._(/*BTDS*/ ""), value: x.Overview },
        { label: s._(/*BTDS*/ ""), value: x.Details },
      ],
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ "", [s._param("Accounts Center accounts", p)]),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = s._(/*BTDS*/ "");
    ((l.LINK_TO_UNIQUE_METRICS_ARTICLE = c),
      (l.ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE = p),
      (l.META_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE = _),
      (l.ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE_NEW_TAB = f),
      (l.META_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE_NEW_TAB = g),
      (l.ESTIMATED_SIZE_EXPLANATION = h),
      (l.ESTIMATED_SIZE_EXPLANATION_META_ACCOUNTS = y),
      (l.ESTIMATED_SIZE_EXPLANATION_RANGES_MITIGATION = C),
      (l.ESTIMATED_SIZE_DISCLAIMER = b),
      (l.ESTIMATED_SIZE_PLACEMENT_TOOLTIP = v),
      (l.POTENTIAL_REACH_TITLE_IN_EDIT_FLOW = S),
      (l.POTENTIAL_REACH_TITLE_IN_EDIT_FLOW_REDESIGN = R),
      (l.MAX_LIFETIME_REACH_TITLE = L),
      (l.ESTIMATED_AUDIENCE_SIZE_TEXT = E),
      (l.ESTIMATED_AUDIENCE_SIZE_TITLE = k),
      (l.MAX_LIFETIME_REACH_CONTENT = I),
      (l.DEFAULT_CONTENT = T),
      (l.TITLE = D),
      (l.Tabs_Values = x),
      (l.TABS = $),
      (l.AUDIENCE_SIZE_UNAVAILABLE = P),
      (l.POTENTIAL_REACH_ESTIMATE_VARIATION_WARNING_BODY = N),
      (l.ESTIMATED_AUDIENCE_SIZE_NOTICE_BODY = M),
      (l.POTENTIAL_REACH_ESTIMATE_ADVANTAGE_VARIATION_WARNING_BODY = w),
      (l.ESTIMATED_AUDIENCE_SIZE_WARN_BODY = A),
      (l.ESTIMATED_AUDIENCE_SIZE_WARN_BODY_MARKETING_MESSAGES = F),
      (l.SAC_CAMPAIGN_INELIGIBILITY_INFO_HEADER = O),
      (l.SAC_CAMPAIGN_INELIGIBILITY_INFO_BODY = B),
      (l.AUDIENCE_DEFINITION_TOOLTIP_BODY_EAS_BETA = W),
      (l.EAS_REDESIGN_TOOLTIP_HEADING = q),
      (l.EAS_REDESIGN_TOOLTIP_BODY = U),
      (l.EAS_REDESIGN_TOOLTIP_DISCLAIMER = V),
      (l.EAS_REDESIGN_TOOLTIP_LINK_TEXT = H),
      (l.EAS_REDESIGN_UNAVAILABLE_TOOLTIP_HEADING = G),
      (l.EAS_REDESIGN_UNAVAILABLE_TOOLTIP_BODY = z),
      (l.EAS_REDESIGN_UNAVAILABLE_RATING_TOOLTIP_BODY = j),
      (l.AUDIENCE_DESCRIPTION = K));
  },
  226,
);
