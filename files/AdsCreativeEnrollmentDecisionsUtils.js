__d(
  "AdsCreativeEnrollmentDecisionsUtils",
  [
    "AdsAdgroupRecordAccessors",
    "AdsCreativeEnrollmentDefaultOnStoreUtils",
    "AdsCreativeEnrollmentOperationUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "AdsUEditorAdgroupSetGovernedCreativeFeaturesAction",
    "AsyncTypedRequest",
    "XAdsCreativeEnrollmentDecisionsControllerRouteBuilder",
    "areEqual",
    "ifRequired",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map(),
      u = 0,
      c = ["creative", "degrees_of_freedom_spec", "creative_features_spec"],
      d = new Set(["DEFAULT", "DEFAULT_OFF", "STICKY"]),
      m = new Map([["audio", "audios"]]);
    function p(e) {
      return (
        e !== "enable_ncs_testimonials" ||
        o(
          "AdsGovernedCreativeFeaturesMutators",
        ).isCreativeSetupGovernanceEnabled()
      );
    }
    function _(e, t) {
      var n = [],
        a = new Set();
      return (
        r("ifRequired")("AdsCreativeOptimizationToolsPlugins", function (r) {
          e.forEach(function (e, i) {
            var l,
              s,
              u = r.getByMixed(i);
            if (u != null) {
              var c = u.creativeFeatureName,
                d =
                  (l =
                    u.getGovernedUserCreativeFeatureNames == null
                      ? void 0
                      : u.getGovernedUserCreativeFeatureNames()) != null
                    ? l
                    : u.isCreativeEnrollmentGoverned === !0 && c != null
                      ? [c].concat(
                          (s = u.cascadedCreativeFeatureNames) != null ? s : [],
                        )
                      : [];
              if (d.length !== 0) {
                var m =
                  u.getOptInStatusFromChangeSet == null
                    ? void 0
                    : u.getOptInStatusFromChangeSet(t);
                d.forEach(function (r) {
                  if (p(r)) {
                    var i = o(
                      "AdsCreativeEnrollmentOperationUtils",
                    ).createUserEnrollmentOperation(
                      r,
                      e,
                      m,
                      r === c
                        ? u.getCustomizationsFromChangeSet == null
                          ? void 0
                          : u.getCustomizationsFromChangeSet(t)
                        : null,
                    );
                    i != null && !a.has(r) && (a.add(r), n.push(i));
                  }
                });
              }
            }
          });
        }),
        n
      );
    }
    function f(e, t, n, a) {
      var i = [],
        l = new Set();
      return (
        r("ifRequired")("AdsCreativeOptimizationToolsPlugins", function (r) {
          e.forEach(function (e, s) {
            var u;
            if (a.has(s)) {
              var c = r.getByMixed(s),
                m = c == null ? void 0 : c.creativeFeatureName,
                _ =
                  e.optInSource === "DEFAULT_OFF" &&
                  m != null &&
                  o(
                    "AdsCreativeEnrollmentDefaultOnStoreUtils",
                  ).isCreativeEnrollmentDefaultOnVetoedForSelectedAccount(m),
                f =
                  (e.optInSource === "DEFAULT" ||
                    e.optInSource === "default_for_account") &&
                  (c == null || c.getOptInStatusFromChangeSet == null
                    ? void 0
                    : c.getOptInStatusFromChangeSet(n)) === "OPT_IN",
                g = t.get(s);
              (c == null ? void 0 : c.isCreativeEnrollmentGoverned) !== !0 ||
                m == null ||
                l.has(m) ||
                (g != null && !d.has(g)) ||
                (!_ && !f) ||
                [m]
                  .concat((u = c.cascadedCreativeFeatureNames) != null ? u : [])
                  .forEach(function (e) {
                    l.has(e) ||
                      !p(e) ||
                      (l.add(e),
                      i.push(
                        o(
                          "AdsCreativeEnrollmentOperationUtils",
                        ).createCreativeEnrollmentOperation(
                          e,
                          "APPLY_DEFAULT_IF_REGISTERED",
                          "ADS_MANAGER",
                        ),
                      ));
                  });
            }
          });
        }),
        i
      );
    }
    function g(e, t) {
      var n = [];
      return (
        r("ifRequired")("AdsCreativeOptimizationToolsPlugins", function (r) {
          e.forEach(function (e) {
            var o = r.getByMixed(e),
              a = o == null ? void 0 : o.creativeFeatureName;
            if (
              !t.has(e) &&
              (o == null ? void 0 : o.isCreativeEnrollmentGoverned) === !0 &&
              a != null
            ) {
              var i;
              n.push.apply(
                n,
                [a].concat(
                  (i = o.cascadedCreativeFeatureNames) != null ? i : [],
                ),
              );
            }
          });
        }),
        n
      );
    }
    function h(e, t) {
      var n = [];
      return (
        t.forEach(function (t) {
          if (p(t)) {
            var r = [].concat(c, [t]),
              a = e.getIn([].concat(r, ["enroll_status"])),
              i = e.getIn([].concat(r, ["action_metadata", "type"]));
            i === "MANUAL" && (a === "OPT_IN" || a === "OPT_OUT")
              ? n.push(
                  o(
                    "AdsCreativeEnrollmentOperationUtils",
                  ).createCreativeEnrollmentOperation(
                    t,
                    a === "OPT_IN" ? "USER_ENABLE" : "USER_DISABLE",
                    "ADS_MANAGER",
                  ),
                )
              : i === "DEFAULT" &&
                a === "OPT_IN" &&
                n.push(
                  o(
                    "AdsCreativeEnrollmentOperationUtils",
                  ).createCreativeEnrollmentOperation(
                    t,
                    "APPLY_DEFAULT_IF_REGISTERED",
                    "ADS_MANAGER",
                  ),
                );
          }
        }),
        n
      );
    }
    async function y(e, t, n, r, o) {
      var a = _(r, o);
      a.length !== 0 &&
        (await L(
          e,
          t,
          n,
          new Map(
            n.map(function (e) {
              return [e.id, a];
            }),
          ),
        ));
    }
    async function C(e, t, n, r, o) {
      var a = _(r, o);
      a.length !== 0 &&
        (await I(
          e,
          t,
          n,
          new Map(
            Array.from(n.keys(), function (e) {
              return [e, a];
            }),
          ),
        ));
    }
    function b(e) {
      return e.some(function (e) {
        return typeof e != "string" || e === "";
      })
        ? !1
        : e.length === 3 &&
            e[0] === "degrees_of_freedom_spec" &&
            e[1] === "creative_features_spec"
          ? !0
          : e.length === 2 &&
            (e[0] === "creative_sourcing_spec" ||
              e[0] === "asset_feed_spec" ||
              (e[0] === "media_sourcing_spec" &&
                (e[1] === "bodies" || e[1] === "titles")));
    }
    function v(t, n, o) {
      if (o == null || n == null || !b(n)) return !1;
      var a = n.reduce(function (e, t) {
        return e != null && typeof e == "object" && !Array.isArray(e)
          ? e[t]
          : null;
      }, t);
      if ((e || (e = r("areEqual")))(a != null ? a : null, o)) return !0;
      var i = o;
      return a == null ||
        typeof a != "object" ||
        Array.isArray(a) ||
        i == null ||
        typeof i != "object" ||
        Array.isArray(i)
        ? !1
        : Array.from(new Set([].concat(Object.keys(a), Object.keys(i)))).every(
            function (t) {
              var n, o;
              return (
                t === "action_metadata" ||
                (e || (e = r("areEqual")))(
                  (n = a[t]) != null ? n : null,
                  (o = i[t]) != null ? o : null,
                )
              );
            },
          );
    }
    function S(t, n) {
      var o;
      return (
        n.length === 1 &&
        (e || (e = r("areEqual")))(n[0], {
          feature: "media_type_automation",
          intent: "USER_ENABLE",
          origin: "ADS_MANAGER",
        }) &&
        (e || (e = r("areEqual")))(t, {
          degrees_of_freedom_spec: {
            creative_features_spec:
              ((o = {}),
              (o.media_type_automation = {
                enroll_status: "OPT_IN",
                action_metadata: { type: "MANUAL" },
                customizations: { video_crop_style: "AUTO" },
              }),
              o),
          },
        })
      );
    }
    function R(e, t) {
      return e + ":" + t;
    }
    async function L(e, t, n, r, o) {
      await x(
        e,
        t,
        new Map(
          n.map(function (e) {
            var t;
            return [e.id, E(e, (t = r.get(e.id)) != null ? t : [], !1)];
          }),
        ),
        r,
        void 0,
        o == null
          ? void 0
          : new Map(
              o.map(function (e) {
                var t;
                return [e.id, E(e, (t = r.get(e.id)) != null ? t : [], !0)];
              }),
            ),
      );
    }
    function E(e, t, n) {
      var o,
        a =
          (o = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.get(e)) ==
          null
            ? void 0
            : o.toJS(),
        i = {
          degrees_of_freedom_spec: {
            creative_features_spec: n ? k(a, t) : a != null ? a : {},
          },
        },
        l = {};
      return (
        t.forEach(function (t) {
          var n,
            r = t.feature,
            o = m.get(r),
            a =
              o == null
                ? null
                : (n = e.getIn(["creative", "asset_feed_spec", o])) == null
                  ? void 0
                  : n.toJS();
          o != null && a != null && (l[o] = a);
        }),
        Object.keys(l).length > 0 && (i.asset_feed_spec = l),
        i
      );
    }
    function k(e, t) {
      if (e == null || typeof e != "object") return {};
      var n = new Set(
        t.map(function (e) {
          var t = e.feature;
          return t;
        }),
      );
      return Object.fromEntries(
        Object.entries(e).filter(function (e) {
          var t = e[0];
          return n.has(t);
        }),
      );
    }
    async function I(e, t, n, r) {
      await x(
        e,
        t,
        new Map(
          Array.from(n, function (e) {
            var t = e[0],
              n = e[1];
            return [
              t,
              {
                degrees_of_freedom_spec: {
                  creative_features_spec: n != null ? n : {},
                },
              },
            ];
          }),
        ),
        r,
      );
    }
    function T(e, t, n, o) {
      e.forEach(function (e, a) {
        var l = o(a);
        if (l != null) {
          var s = babelHelpers.extends(
            {
              adgroupIDs: [a],
              featuresByAdgroupID: new Map([[a, e]]),
              hostID: l.hostID,
            },
            l.formatDataSources == null
              ? {}
              : {
                  formatDataSourcesByAdgroupID: new Map([
                    [a, l.formatDataSources],
                  ]),
                },
            {
              pathsByAdgroupID: new Map([[a, r("nullthrows")(t.get(a))]]),
              sentCreativeByAdgroupID: new Map([
                [a, r("nullthrows")(n.get(a))],
              ]),
            },
          );
          (l.appExperienceSources != null &&
            (s.appExperienceSourcesByAdgroupID = new Map([
              [a, l.appExperienceSources],
            ])),
            l.formatOperations != null &&
              ((s.formatOperations = l.formatOperations),
              (s.syncDACollectionAssetFeedSpec =
                l.syncDACollectionAssetFeedSpec)),
            r("AdsUEditorAdgroupSetGovernedCreativeFeaturesAction").dispatch(
              s,
              {
                line: "645",
                module: "AdsCreativeEnrollmentDecisionsUtils.js",
                moduleID: i.id,
              },
            ));
        }
      });
    }
    function D(t, n, o, a) {
      var i = new Map(),
        l = new Map();
      return (
        t.results.forEach(function (t, u) {
          var c = new Map();
          (t.features.forEach(function (i, l) {
            var d = m.get(l);
            if (
              !(
                d != null &&
                !(e || (e = r("areEqual")))(t.paths.get(l), [
                  "asset_feed_spec",
                  d,
                ])
              ) &&
              (a || s.get(R(u, l)) === o)
            ) {
              var p = i == null ? null : JSON.parse(i),
                _ = n.get(u);
              (_ == null || !v(_, t.paths.get(l), p)) && c.set(l, p);
            }
          }),
            c.size > 0 && (i.set(u, c), l.set(u, t.paths)));
        }),
        { featuresByAdgroupID: i, pathsByAdgroupID: l }
      );
    }
    async function x(e, t, n, a, l, c) {
      var d = ++u,
        m = [],
        p = new Map(),
        _ = [];
      for (var f of n) {
        var g,
          h = f[0],
          y = f[1],
          C = (g = a.get(h)) != null ? g : [];
        if (C.length !== 0) {
          if (l == null)
            for (var b of C) {
              var v = b.feature,
                L = b.media_sourcing_spec_field,
                E = R(h, L == null ? v : v + ":" + L);
              (s.set(E, d), m.push(E));
            }
          var k = r("nullthrows")(JSON.stringify(y));
          p.set(h, JSON.parse(k));
          var I = c == null ? void 0 : c.get(h);
          _.push({
            key: h,
            creative: k,
            initial_creative: I == null ? void 0 : JSON.stringify(I),
            operations: C,
          });
        }
      }
      if (_.length !== 0)
        try {
          if (
            l == null &&
            _.every(function (e) {
              return S(r("nullthrows")(p.get(e.key)), e.operations);
            }) &&
            o(
              "AdsGovernedCreativeFeaturesMutators",
            ).isCreativeSetupGovernanceEnabled()
          )
            return;
          var x = await new (r("AsyncTypedRequest"))(
              r(
                "XAdsCreativeEnrollmentDecisionsControllerRouteBuilder",
              ).buildUri({ ad_account_id: e }),
            )
              .setMethod("POST")
              .setData({ items: JSON.stringify(_) })
              .promisePayload(),
            $ = D(x, p, d, l != null),
            P = $.featuresByAdgroupID,
            N = $.pathsByAdgroupID;
          l != null
            ? T(P, N, p, l)
            : P.size > 0 &&
              r("AdsUEditorAdgroupSetGovernedCreativeFeaturesAction").dispatch(
                {
                  adgroupIDs: Array.from(P.keys()),
                  featuresByAdgroupID: P,
                  hostID: t,
                  pathsByAdgroupID: N,
                  sentCreativeByAdgroupID: p,
                },
                {
                  line: "805",
                  module: "AdsCreativeEnrollmentDecisionsUtils.js",
                  moduleID: i.id,
                },
              );
        } catch (e) {
        } finally {
          for (var M of m) s.get(M) === d && s.delete(M);
        }
    }
    ((l.createGovernedUserEnrollmentOperations = _),
      (l.createGovernedDefaultEnrollmentOperations = f),
      (l.getUntouchedToolFeatures = g),
      (l.createGovernedSpecEnrollmentOperations = h),
      (l.requestGovernedToggleDecisions = y),
      (l.requestGovernedToggleDecisionsForSpecs = C),
      (l.requestCreativeEnrollmentDecisions = L),
      (l.requestCreativeEnrollmentDecisionsForCreatives = x));
  },
  98,
);
