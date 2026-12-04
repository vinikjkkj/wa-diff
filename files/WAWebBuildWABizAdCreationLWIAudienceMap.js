__d(
  "WAWebBuildWABizAdCreationLWIAudienceMap",
  [
    "fbt",
    "WAWebBizAdCreationTargetingModalApplyTargetingAutomation",
    "parseWAWebBizAdCreationJSON",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {},
      u = {};
    function c(t) {
      if (t == null) return e;
      var n = {},
        o = s._(/*BTDS*/ "").toString();
      return (
        t.forEach(function (e) {
          var t,
            a,
            i = e == null ? void 0 : e.audience_key,
            l = e == null ? void 0 : e.audience_option;
          if (!(i == null || l == null)) {
            var s = l === "NCPP",
              c = babelHelpers.extends(
                {},
                r("parseWAWebBizAdCreationJSON")(
                  String(
                    (t =
                      e == null
                        ? void 0
                        : e.target_spec_string_without_placements) != null
                      ? t
                      : "{}",
                  ),
                  u,
                ),
              );
            (s &&
              ((a = c.targeting_automation) == null
                ? void 0
                : a.advantage_audience) !== 1 &&
              r("WAWebBizAdCreationTargetingModalApplyTargetingAutomation")(
                c,
                !0,
              ),
              (n[l] = {
                audienceID: i,
                audienceOption: l,
                clientEditable: !!(e != null && e.client_editable),
                name: s ? o : String(e == null ? void 0 : e.name),
                subjectToDSA: !!(e != null && e.subject_to_dsa),
                targetSpec: c,
              }));
          }
        }),
        n
      );
    }
    l.default = c;
  },
  226,
);
