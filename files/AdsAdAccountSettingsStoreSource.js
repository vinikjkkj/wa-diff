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
              h =
                (e =
                  t == null ||
                  (n = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : n.feature_sticky_entries) != null
                  ? e
                  : [],
              y = {};
            for (var C of h)
              if (C != null && C.feature_name != null) {
                var b;
                y[C.feature_name] = {
                  status: m(C.status),
                  timestamp: (b = C.timestamp) != null ? b : 0,
                };
              }
            var v =
                (o =
                  t == null ||
                  (a = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : a.video_optimization_sticky_entries) != null
                  ? o
                  : [],
              S = {};
            for (var R of v) {
              var L = c(R == null ? void 0 : R.optimization);
              if (R != null && L != null) {
                var E;
                S[L] = {
                  status: d(R.status),
                  timestamp: (E = R.timestamp) != null ? E : 0,
                };
              }
            }
            var k =
                (i =
                  t == null ||
                  (l = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : l.l1ae_source_sticky_entries) != null
                  ? i
                  : [],
              I = {};
            for (var T of k) {
              var D,
                x,
                $ = T == null ? void 0 : T.container,
                P = T == null ? void 0 : T.source;
              if (!($ == null || P == null)) {
                var N = (D = I[$]) != null ? D : {};
                ((N[P] = {
                  status: d(T == null ? void 0 : T.status),
                  timestamp:
                    (x = T == null ? void 0 : T.timestamp) != null ? x : 0,
                }),
                  (I[$] = N));
              }
            }
            var M =
                (s =
                  t == null ||
                  (u = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : u.multi_media_sticky_entries) != null
                  ? s
                  : [],
              w = {};
            for (var A of M) {
              var F,
                O = A == null ? void 0 : A.feature;
              O != null &&
                (w[O] = {
                  status: r("multiMediaOptOutStatusFromRelay")(
                    A == null ? void 0 : A.status,
                  ),
                  timestamp:
                    (F = A == null ? void 0 : A.timestamp) != null ? F : 0,
                });
            }
            return {
              aplusc_sticky_config: y,
              is_genai_adoption_survey_exhausted:
                (p =
                  t == null ||
                  (_ = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : _.is_genai_adoption_survey_exhausted) != null
                  ? p
                  : !1,
              is_video_gen_survey_exhausted:
                (f =
                  t == null ||
                  (g = t.ads_ad_account_settings_from_ad_account) == null
                    ? void 0
                    : g.is_video_gen_survey_exhausted) != null
                  ? f
                  : !1,
              l1ae_source_sticky_config: I,
              media_optimization_sticky_config: S,
              multi_media_sticky_config: w,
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
