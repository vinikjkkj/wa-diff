__d(
  "AdsEventsManagerTaskCenterEventCoverageAssets",
  ["fbt", "ix", "ConversionsAPICostPerResultFbts", "react"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d =
        "https://www.facebook.com/business/help/823677331451951?id=1205376682832142",
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ "");
    function f(e) {
      return e <
        o("ConversionsAPICostPerResultFbts").CPA_LOW_PERCENTAGE_THRESHOLD
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [
            s._param(
              "CPA percentage",
              c.jsx("strong", { children: e.toFixed(1) }),
            ),
          ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = u("840833"),
      C = u("837673"),
      b = u("842598");
    function v(e, t) {
      return (
        t === void 0 && (t = !1),
        t
          ? s._(/*BTDS*/ "", [
              s._param(
                "Event with incremental conversions",
                c.jsx("strong", { children: e }),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._param(
                "Event with incremental conversions",
                c.jsx("strong", { children: e }),
              ),
            ])
      );
    }
    function S(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Event with incremental conversions",
          c.jsx("strong", { children: e }),
        ),
      ]);
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R(e) {
      return e <
        o("ConversionsAPICostPerResultFbts").CPA_LOW_PERCENTAGE_THRESHOLD
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("cpa percentage", e.toFixed(1))]);
    }
    ((R.displayName = R.name + " [from " + i.id + "]"),
      (l.DEDUP_BUSINESS_HELP_LINK = d),
      (l.EVENT_COVERAGE_GUIDANCE_CARD_CPA_HEADER = m),
      (l.EVENT_COVERAGE_VALUE_PROP = p),
      (l.ALY_EVENT_COVERAGE_GUIDANCE_HEADER = _),
      (l.getALYEventCoverageGuidanceCPAHeader = f),
      (l.EVENT_COVERAGE_GUIDANCE_CARD_CTA_BUTTON_NEW_LABEL = g),
      (l.EVENT_COVERAGE_GUIDANCE_VIEW_DETAILS_BUTTON_LABEL = h),
      (l.EVENT_COVERAGE_ILLUSTRATION = y),
      (l.EVENT_COVERAGE_ILLUSTRATION_IMAGE = C),
      (l.EVENT_COVERAGE_MODAL_IMAGE = b),
      (l.getALYEventCoverageGuidanceShortDescriptionPrefix = v),
      (l.getALYEventCoverageCPAGuidanceShortDescriptionPrefix = S),
      (l.getALYCPAValueProp = R));
  },
  226,
);
