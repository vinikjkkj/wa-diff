__d(
  "CAPIFreeCapigUpsellCopy",
  ["fbt", "CAPIStudyDetailsFbt", "GeoHintText.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ "");
    function m() {
      var e;
      return [
        u.jsx((e = r("GeoHintText.react")), { children: d }, "heading"),
        u.jsx(e, { children: s._(/*BTDS*/ "") }, "description"),
        u.jsxs(
          "div",
          {
            style: { marginTop: 12 },
            children: [
              u.jsx(e, { children: s._(/*BTDS*/ "") }),
              u.jsx(e, { children: s._(/*BTDS*/ "") }),
            ],
          },
          "howUsed",
        ),
        u.jsxs(
          "div",
          {
            style: { marginTop: 12 },
            children: [
              u.jsx(e, { children: s._(/*BTDS*/ "") }),
              u.jsx(e, { children: s._(/*BTDS*/ "") }),
            ],
          },
          "howCalculated",
        ),
        u.jsx(
          "div",
          {
            style: { marginTop: 12 },
            children: u.jsx(e, {
              children: o(
                "CAPIStudyDetailsFbt",
              ).getCAPIUpdatedStudyDetailsFbt(),
            }),
          },
          "studyDetails",
        ),
      ];
    }
    ((l.SEE_TERMS_LABEL = c),
      (l.CPA_VALUE_PROP_HEADING = d),
      (l.getCAPICPAValuePropTooltipContent = m));
  },
  226,
);
