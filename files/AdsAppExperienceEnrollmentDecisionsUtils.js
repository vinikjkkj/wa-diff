__d(
  "AdsAppExperienceEnrollmentDecisionsUtils",
  [
    "AdsCreativeEnrollmentOperationUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "AdsGovernedEnrollmentDecisionsResources",
    "AdsUEditorHostIDs",
    "AppExperienceDataSourceFeatureName",
    "areEqual",
    "castToEnum",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map(),
      u = 0;
    function c(e) {
      return e.hostID + ":" + e.adgroupID + ":" + e.experience;
    }
    function d(e) {
      return e === "website_summary"
        ? "app_experience:website_summary"
        : e === "reveal_details"
          ? "app_experience:reveal_details"
          : e === "show_spotlights"
            ? "app_experience:show_spotlights"
            : null;
    }
    function m(e) {
      return e.intent === "USER_ENABLE" || e.intent === "USER_DISABLE";
    }
    function p(e, t, n, r, a) {
      if (!t && a != null && m(a)) return null;
      var i = o(
        "AdsCreativeEnrollmentOperationUtils",
      ).createCreativeEnrollmentOperation(
        e,
        t
          ? n === "OPT_IN"
            ? "USER_ENABLE"
            : "USER_DISABLE"
          : "APPLY_DEFAULT_IF_REGISTERED",
        "ADS_MANAGER",
      );
      return r == null
        ? i
        : babelHelpers.extends({}, i, { app_experience_source: r });
    }
    function _(e, t, n) {
      var r;
      if (t === "website_summary") {
        var o;
        return e == null || (o = e.website_summary) == null
          ? void 0
          : o.selling_points;
      }
      var a =
        t === "reveal_details"
          ? e == null
            ? void 0
            : e.reveal_details
          : e == null
            ? void 0
            : e.show_spotlights;
      return a == null || (r = a.data_sources) == null
        ? void 0
        : r.find(function (e) {
            return e.feature_name === n;
          });
    }
    function f(e, t, n) {
      var o,
        a,
        i,
        l =
          t === "reveal_details"
            ? e == null || (o = e.reveal_details) == null
              ? void 0
              : o.data_sources
            : e == null || (a = e.show_spotlights) == null
              ? void 0
              : a.data_sources,
        s = new Set(
          t === "website_summary"
            ? ["selling_points"]
            : (i =
                  l == null
                    ? void 0
                    : l.map(function (e) {
                        return String(e.feature_name);
                      })) != null
              ? i
              : [],
        );
      n == null ||
        n.forEach(function (e) {
          return s.add(e);
        });
      for (var u of Array.from(s)) {
        var c =
          t === "website_summary"
            ? u === "selling_points"
            : r("castToEnum")(
                u,
                r("AppExperienceDataSourceFeatureName"),
                null,
              ) != null;
        c || s.delete(u);
      }
      return s;
    }
    function g(e, t) {
      var n = function () {
        var e = a[0],
          n = a[1],
          i = function (t) {
            var e = n.get(t);
            return e != null &&
              o(
                "AdsGovernedCreativeFeaturesMutators",
              ).isCreativeSetupGovernanceEnabled() &&
              s.get(c(e)) === e
              ? {
                  hostID: e.hostID,
                  appExperienceSources: new Map([
                    [e.feature, Array.from(e.operations.keys())],
                  ]),
                }
              : null;
          };
        r("promiseDone")(
          o("AdsGovernedEnrollmentDecisionsResources")
            .getCreativeEnrollmentDecisionsUtilsResource()
            .load()
            .then(async function (r) {
              var o = Array.from(n.values()).filter(function (e) {
                return i(e.adgroupID) != null;
              });
              o.length !== 0 &&
                (await r.requestCreativeEnrollmentDecisionsForCreatives(
                  e,
                  t,
                  new Map(
                    o.map(function (e) {
                      return [e.adgroupID, e.creative];
                    }),
                  ),
                  new Map(
                    o.map(function (e) {
                      return [e.adgroupID, Array.from(e.operations.values())];
                    }),
                  ),
                  i,
                  new Map(
                    o.map(function (e) {
                      return [e.adgroupID, e.initial];
                    }),
                  ),
                ));
            })
            .finally(function () {
              for (var e of n.values()) s.get(c(e)) === e && s.delete(c(e));
            }),
        );
      };
      for (var a of e) n();
    }
    function h(t, n, a, i, l, m) {
      var h = d(l);
      if (
        !(
          h == null ||
          !o(
            "AdsGovernedCreativeFeaturesMutators",
          ).isCreativeSetupGovernanceEnabled()
        )
      ) {
        var y = new Map();
        for (var C of i) {
          var b,
            v,
            S,
            R,
            L,
            E,
            k,
            I,
            T = (b = n.get(C)) == null ? void 0 : b.getValue();
          if (T != null) {
            var D = (v = T.creative) == null ? void 0 : v.app_experience_spec,
              x =
                (S = t.get(C)) == null ||
                (S = S.getValue()) == null ||
                (S = S.creative) == null
                  ? void 0
                  : S.app_experience_spec;
            if (
              !(
                ((R = m == null ? void 0 : m.length) != null ? R : 0) === 0 &&
                D === x
              )
            ) {
              var $ = D == null ? void 0 : D.toJS(),
                P = void 0,
                N = f($, l, m),
                M = {
                  adgroupID: C,
                  creative: { app_experience_spec: $ != null ? $ : {} },
                  experience: l,
                  feature: h,
                  hostID: a,
                  initial: {},
                  operations: new Map(),
                  sessionID: u,
                },
                w = s.get(c(M));
              M.operations = new Map(
                (L = w == null ? void 0 : w.operations) != null ? L : [],
              );
              var A = !1;
              for (var F of N) {
                var O =
                    l === "website_summary"
                      ? null
                      : r("castToEnum")(
                          F,
                          r("AppExperienceDataSourceFeatureName"),
                          null,
                        ),
                  B = _($, l, F),
                  W = B == null ? void 0 : B.enroll_status;
                if (!(W !== "OPT_IN" && W !== "OPT_OUT")) {
                  var q = (m == null ? void 0 : m.includes(F)) === !0;
                  if (!q) {
                    var U, V;
                    if (
                      W !== "OPT_IN" ||
                      ((B == null || (U = B.action_metadata) == null
                        ? void 0
                        : U.type) !== "DEFAULT" &&
                        (B == null || (V = B.action_metadata) == null
                          ? void 0
                          : V.type) !== "STICKY") ||
                      (P != null || (P = x == null ? void 0 : x.toJS()),
                      (e || (e = r("areEqual")))(B, _(P, l, F)))
                    )
                      continue;
                  }
                  A = !0;
                  var H = p(h, q, W, O, M.operations.get(F));
                  H != null && M.operations.set(F, H);
                }
              }
              if (!(!A || M.operations.size === 0)) {
                (D !== x && (P != null || (P = x == null ? void 0 : x.toJS())),
                  (M.initial =
                    (E = w == null ? void 0 : w.initial) != null
                      ? E
                      : {
                          app_experience_spec:
                            (k = D === x ? $ : P) != null ? k : {},
                        }),
                  s.set(c(M), M));
                var G = (I = y.get(T.account_id)) != null ? I : new Map();
                (G.set(C, M), y.set(T.account_id, G));
              }
            }
          }
        }
        g(y, a);
      }
    }
    function y() {
      b();
      var e = ++u;
      return function () {
        for (var t of s) {
          var n = t[0],
            o = t[1];
          o.hostID === r("AdsUEditorHostIDs").EDITING_CREATIVE_CONTAINER &&
            o.sessionID === e &&
            s.delete(n);
        }
      };
    }
    function C(e, t) {
      var n = new Set(
        e.map(function (e) {
          return e.id;
        }),
      );
      for (var o of s) {
        var a = o[0],
          i = o[1];
        i.hostID === r("AdsUEditorHostIDs").EDITING_CREATIVE_CONTAINER &&
          n.has(i.adgroupID) &&
          (s.delete(a), (i.hostID = t), s.set(c(i), i));
      }
    }
    function b(e) {
      for (var t of s) {
        var n = t[0],
          o = t[1];
        o.hostID === r("AdsUEditorHostIDs").EDITING_CREATIVE_CONTAINER &&
          (e == null || e.includes(o.adgroupID)) &&
          s.delete(n);
      }
    }
    ((l.isAppExperienceGovernanceEnabled = o(
      "AdsGovernedCreativeFeaturesMutators",
    ).isCreativeSetupGovernanceEnabled),
      (l.requestAppExperienceDecisionsForState = h),
      (l.beginAppExperienceEnrollmentSession = y),
      (l.commitAppExperienceDecisions = C),
      (l.discardAppExperienceDecisions = b));
  },
  98,
);
