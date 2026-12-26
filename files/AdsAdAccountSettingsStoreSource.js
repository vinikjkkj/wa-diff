__d(
  "AdsAdAccountSettingsStoreSource",
  [
    "AdsAdAccountSettingsStoreSourceServerQuery.graphql",
    "AdsVideoOptimizationVariants",
    "RelayHooks",
    "ReverseInteropStoreSourceWeakBase",
    "getErrorSafe",
    "multiMediaOptOutStatusFromRelay",
    "promiseDone",
    "readQueryToLoadObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("AdsAdAccountSettingsStoreSourceServerQuery.graphql")),
      u = (function (e) {
        function t() {
          var t = "ads_ad_account_settings_from_ad_account";
          return e.call(this, t) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getQuery = function () {
            return s;
          }),
          (n.__getVariables = function () {
            return { ad_account_id: "" };
          }),
          (n.__getGQLParams = function (t) {
            return { ad_account_id: t };
          }),
          (n.__fetchQuery = function (t, n) {
            var e = this,
              a = "ads_ad_account_settings_from_ad_account",
              i = "AdsAdAccountSettings",
              l = t[0],
              u = this.getRelayId(l);
            this.updateRecords([u], a, i);
            var c = this.__getGQLParams(l),
              d = o("RelayHooks")
                .fetchQuery(this.__environment, s, c)
                .toPromise()
                .then(function (t) {
                  return e.__toReturnType(t);
                })
                .catch(function (o) {
                  return e.handleFetchQueryError(t, n, r("getErrorSafe")(o));
                });
            r("promiseDone")(d, function () {
              return e.notifyDataChange();
            });
          }),
          (n.__getCached = function (t, n) {
            var e = this,
              o = t.map(function (t) {
                var n = r("readQueryToLoadObject")(
                  e.__environment,
                  s,
                  e.__getGQLParams(t),
                  function (t) {
                    return e.__toReturnType(t);
                  },
                );
                return { key: t, value: n };
              });
            return o;
          }),
          (n.__toReturnType = function (t) {
            var e,
              n,
              o,
              a,
              i,
              l,
              s,
              u,
              p,
              _,
              f,
              g,
              h,
              y,
              C,
              b =
                (e =
                  t == null ||
                  (n = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : n.feature_sticky_entries) != null
                  ? e
                  : [],
              v = {};
            for (var S of b)
              if (S != null && S.feature_name != null) {
                var R;
                v[S.feature_name] = {
                  status: m(S.status),
                  timestamp: (R = S.timestamp) != null ? R : 0,
                };
              }
            var L =
                (o =
                  t == null ||
                  (a = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : a.video_optimization_sticky_entries) != null
                  ? o
                  : [],
              E = {};
            for (var k of L) {
              var I = c(k == null ? void 0 : k.optimization);
              if (k != null && I != null) {
                var T;
                E[I] = {
                  status: d(k.status),
                  timestamp: (T = k.timestamp) != null ? T : 0,
                };
              }
            }
            var D =
                (i =
                  t == null ||
                  (l = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : l.l1ae_source_sticky_entries) != null
                  ? i
                  : [],
              x = {};
            for (var $ of D) {
              var P,
                N,
                M = $ == null ? void 0 : $.container,
                w = $ == null ? void 0 : $.source;
              if (!(M == null || w == null)) {
                var A = (P = x[M]) != null ? P : {};
                ((A[w] = {
                  status: d($ == null ? void 0 : $.status),
                  timestamp:
                    (N = $ == null ? void 0 : $.timestamp) != null ? N : 0,
                }),
                  (x[M] = A));
              }
            }
            var F =
                (s =
                  t == null ||
                  (u = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : u.multi_media_sticky_entries) != null
                  ? s
                  : [],
              O = {};
            for (var B of F) {
              var W,
                q = B == null ? void 0 : B.feature;
              q != null &&
                (O[q] = {
                  status: r("multiMediaOptOutStatusFromRelay")(
                    B == null ? void 0 : B.status,
                  ),
                  timestamp:
                    (W = B == null ? void 0 : B.timestamp) != null ? W : 0,
                });
            }
            return {
              aplusc_sticky_config: v,
              last_footer_click_action: (function (e) {
                return e === "EXPAND"
                  ? "expand"
                  : e === "COLLAPSE"
                    ? "collapse"
                    : "none";
              })(
                t == null ||
                  (p = t.ads_ad_account_settings_from_ad_account) == null
                  ? void 0
                  : p.last_footer_click_action,
              ),
              is_genai_adoption_survey_exhausted:
                (_ =
                  t == null ||
                  (f = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : f.is_genai_adoption_survey_exhausted) != null
                  ? _
                  : !1,
              is_publish_step_suppressed:
                (g =
                  t == null ||
                  (h = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : h.is_publish_step_suppressed) != null
                  ? g
                  : !1,
              is_video_gen_survey_exhausted:
                (y =
                  t == null ||
                  (C = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : C.is_video_gen_survey_exhausted) != null
                  ? y
                  : !1,
              l1ae_source_sticky_config: x,
              media_optimization_sticky_config: E,
              multi_media_sticky_config: O,
            };
          }),
          t
        );
      })(r("ReverseInteropStoreSourceWeakBase"));
    function c(e) {
      if (e == null) return null;
      switch (e) {
        case "AI_VIDEO_SHORTENING":
          return o("AdsVideoOptimizationVariants").AI_VIDEO_SHORTENING;
        case "AUTO_VIDEO_TRUNCATION":
          return o("AdsVideoOptimizationVariants").AUTO_VIDEO_TRUNCATION;
        default:
          return null;
      }
    }
    function d(e) {
      if (e == null) return "OPT_OUT";
      switch (e) {
        case "OPT_IN":
          return "OPT_IN";
        default:
          return "OPT_OUT";
      }
    }
    function m(e) {
      if (e == null) return "NONE";
      switch (e) {
        case "OPTED_IN":
          return "OPTED_IN";
        case "DEFAULT_OPTED_IN_FIRST_TIME":
          return "DEFAULT_OPTED_IN_FIRST_TIME";
        case "OPTED_OUT":
          return "OPTED_OUT";
        default:
          return "NONE";
      }
    }
    l.default = u;
  },
  98,
);
