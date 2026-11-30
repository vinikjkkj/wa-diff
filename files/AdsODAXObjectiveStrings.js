__d(
  "AdsODAXObjectiveStrings",
  [
    "fbt",
    "AHGHelpTrayLink2.react",
    "AdsAPIObjectives",
    "ads-objectives",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        case o("ads-objectives").KPIObjectives.MIXED:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function d(e, t, n) {
      switch ((t === void 0 && (t = !0), n === void 0 && (n = !1), e)) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return n === !0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case o("ads-objectives").KPIObjectives.MIXED:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function m(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function p(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        default:
          return d(e);
      }
    }
    function _(e, t, n, a) {
      if (
        !t ||
        n !== o("AdsAPIObjectives").OUTCOME_SALES ||
        !r("gkx")("21436") ||
        a
      )
        return null;
      var i = s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]),
        l = e
          ? s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                u.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: "742478679120153",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                u.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: "742478679120153",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]);
      return u.jsxs(u.Fragment, { children: [i, u.jsx("br", {}), l] });
    }
    ((_.displayName = _.name + " [from " + i.id + "]"),
      (l.getObjectiveNameLowerCase = c),
      (l.getObjectiveName = d),
      (l.getGuidedOnboardingObjectiveName = m),
      (l.getLWIGraduationObjectiveName = p),
      (l.getThaiMissingPixelWarning = _));
  },
  226,
);
