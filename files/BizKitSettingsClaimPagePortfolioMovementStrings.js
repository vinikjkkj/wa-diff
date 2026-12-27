__d(
  "BizKitSettingsClaimPagePortfolioMovementStrings",
  ["fbt", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/legal/commercial_terms",
      d = "https://www.facebook.com/policies/pages_groups_events",
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ "");
    function b(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("current_portfolio", e),
        s._param("page_name", t),
      ]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("destination_portfolio", e),
        s._param("page_name", t),
      ]);
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      return s._(/*BTDS*/ "", [
        s._param("business_name", e),
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            href: c,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
        s._implicitParam(
          "=m6",
          u.jsx(r("GeoLink.react"), {
            href: d,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    ((S.displayName = S.name + " [from " + i.id + "]"),
      (l.TRANSFER_CONTROL_TITLE = m),
      (l.NEW_ADD_CONTROL_TITLE = p),
      (l.LOSING_CONTROL_HEADER = _),
      (l.GAINING_CONTROL_HEADER = f),
      (l.YOUR_PAGE_HEADER = g),
      (l.WILL_BE_CONTROLLED_BY_HEADER = h),
      (l.BUSINESS_PORTFOLIO_LABEL = y),
      (l.FACEBOOK_PAGE_LABEL = C),
      (l.getTransferLegalText = b),
      (l.getNewAddLegalText = v),
      (l.getPortfolioMovementPageTerms = S));
  },
  226,
);
