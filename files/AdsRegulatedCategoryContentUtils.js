__d(
  "AdsRegulatedCategoryContentUtils",
  ["fbt", "AHGHelpTrayLink2.react", "AdsLearnMoreStrings", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ "");
    function d(e, t) {
      var n = t === "max" ? e + "+" : e;
      return s._(/*BTDS*/ "", [s._param("AgeLabel", n)]);
    }
    function m(e, t) {
      var n = e + "-" + t + "+";
      return s._(/*BTDS*/ "", [
        s._param("ageRange", n),
        s._param("link to Special Ad Category help content", u.jsx(_, {})),
      ]);
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p() {
      return s._(/*BTDS*/ "", [
        s._param("link to Special Ad Category help content", u.jsx(_, {})),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _() {
      var e = "2220749868045706";
      return u.jsx(r("AHGHelpTrayLink2.react"), {
        helpCenterID: e,
        label: o("AdsLearnMoreStrings").INLINE_LEARN_MORE,
        onClick: function () {},
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("AHGHelpTrayLink2.react"), {
            helpCenterID: "567423788405762",
            onClick: function () {},
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      return e ? s._(/*BTDS*/ "") : c;
    }
    function h(e) {
      return e ? s._(/*BTDS*/ "") : c;
    }
    ((l.SAFR_AGE_RANGE_DISABLED = c),
      (l.getRegulatedCategoryDisabledSelectorValueTooltip = d),
      (l.getAgeRangeSelectionText = m),
      (l.getVMASelectionText = p),
      (l.getFPSCampaignWizardFooterContent = f),
      (l.getMinAgeSelectorDisabledTooltip = g),
      (l.getMaxAgeSelectorDisabledTooltip = h));
  },
  226,
);
