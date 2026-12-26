__d(
  "adsDraftGetAdsErrorFromDraftError",
  [
    "errorCode",
    "errorDesc",
    "AdsAPIAdgroupPaths",
    "AdsError",
    "AdsErrorsCTAStrings",
    "UsabilityFlow63Utils",
    "adsDraftClassifyActionablePublishError",
    "emptyObject",
    "getAdsErrorExtraData",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e) {
      var t,
        n,
        r = (
          (t = (n = e.error_description) != null ? n : e.error_message) != null
            ? t
            : ""
        ).toString();
      return (
        r.includes("omnichannel_link_spec['web']['url']") &&
        o("UsabilityFlow63Utils").is3COWebURLErrorImprovementsEnabled()
      );
    }
    function c(t, n) {
      var a, i;
      if ((n === void 0 && (n = {}), e(t)))
        return r("AdsError").createError(
          2446458,
          u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {}),
          babelHelpers.extends({}, n, {
            cta: r("AdsErrorsCTAStrings").ADD_URL_CTA,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OMNICHANNEL_LINK_SPEC.WEB
              .URL,
            isServerError: !0,
            helpCenterID: t.help_center_id,
            wwwRequestID: t.www_request_id,
            errorPlacementType: t.error_placement,
            opesMid: t.opes_mid,
          }),
        );
      var l = Number(t.error_code),
        s = t.error_description || t.error_message || "?",
        c = t.blame_field_spec == null ? null : [t.blame_field_spec],
        d = r("adsDraftClassifyActionablePublishError")({
          blameFieldSpecs: c,
          code: l,
        }),
        m =
          (d == null ? void 0 : d.cause) === "WEBSITE_URL"
            ? [].concat(d.path)
            : null,
        p = m != null && r("qex")._("4966") === !0,
        _ =
          (a = o("getAdsErrorExtraData").getAdsErrorExtraData(l)) != null
            ? a
            : r("emptyObject"),
        f =
          t.help_center_id == null &&
          _.helpCenterID != null &&
          r("qex")._("3935") === !0,
        g = babelHelpers.extends({}, n, _, {
          path: t.blame_field_spec || _.path || null,
          helpCenterID:
            (i = t.help_center_id) != null ? i : f ? _.helpCenterID : null,
          isServerError: !0,
          wwwRequestID: t.www_request_id,
          errorPlacementType: t.error_placement,
          opesMid: t.opes_mid,
        });
      return p
        ? r("AdsError").createError(
            2501341,
            u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            babelHelpers.extends({}, g, {
              cta: r("AdsErrorsCTAStrings").ADD_URL_CTA,
              level: r("AdsError").Level.WARN,
              path: m,
            }),
          )
        : t.error_severity === "warning"
          ? r("AdsError").createNotice(t.error_code, s.toString(), g)
          : t.error_severity === "quiet"
            ? r("AdsError").createError(
                t.error_code,
                s.toString(),
                babelHelpers.extends({}, g, {
                  level: r("AdsError").Level.QUIET,
                }),
              )
            : r("AdsError").createError(t.error_code, s.toString(), g);
    }
    l.default = c;
  },
  226,
);
