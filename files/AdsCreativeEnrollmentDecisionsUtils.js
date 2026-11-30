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
    async function h(e, t, n, r, o) {
      var a = _(r, o);
      a.length !== 0 &&
        (await R(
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
    async function y(e, t, n, r, o) {
      var a = _(r, o);
      a.length !== 0 &&
        (await k(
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
    function C(e) {
      return e.some(function (e) {
        return typeof e != "string" || e === "";
      })
        ? !1
        : e.length === 3 &&
            e[0] === "degrees_of_freedom_spec" &&
            e[1] === "creative_features_spec"
          ? !0
          : e.length === 2 &&
            (e[0] === "creative_sourcing_spec" || e[0] === "asset_feed_spec");
    }
    function b(t, n, o) {
      if (o == null || n == null || !C(n)) return !1;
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
    function v(t, n) {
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
    function S(e, t) {
      return e + ":" + t;
    }
    async function R(e, t, n, r, o) {
      await T(
        e,
        t,
        new Map(
          n.map(function (e) {
            var t;
            return [e.id, L(e, (t = r.get(e.id)) != null ? t : [], !1)];
          }),
        ),
        r,
        void 0,
        o == null
          ? void 0
          : new Map(
              o.map(function (e) {
                var t;
                return [e.id, L(e, (t = r.get(e.id)) != null ? t : [], !0)];
              }),
            ),
      );
    }
    function L(e, t, n) {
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
            creative_features_spec: n ? E(a, t) : a != null ? a : {},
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
    function E(e, t) {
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
    async function k(e, t, n, r) {
      await T(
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
    function I(e, t, n, o) {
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
                line: "607",
                module: "AdsCreativeEnrollmentDecisionsUtils.js",
                moduleID: i.id,
              },
            ));
        }
      });
    }
    async function T(t, n, a, l, c, d) {
      var p = ++u,
        _ = [],
        f = new Map(),
        g = [];
      for (var h of a) {
        var y,
          C = h[0],
          R = h[1],
          L = (y = l.get(C)) != null ? y : [];
        if (L.length !== 0) {
          if (c == null)
            for (var E of L) {
              var k = E.feature,
                T = E.media_sourcing_spec_field,
                D = S(C, T == null ? k : k + ":" + T);
              (s.set(D, p), _.push(D));
            }
          var x = r("nullthrows")(JSON.stringify(R));
          f.set(C, JSON.parse(x));
          var $ = d == null ? void 0 : d.get(C);
          g.push({
            key: C,
            creative: x,
            initial_creative: $ == null ? void 0 : JSON.stringify($),
            operations: L,
          });
        }
      }
      if (g.length !== 0)
        try {
          if (
            c == null &&
            g.every(function (e) {
              return v(r("nullthrows")(f.get(e.key)), e.operations);
            }) &&
            o(
              "AdsGovernedCreativeFeaturesMutators",
            ).isCreativeSetupGovernanceEnabled()
          )
            return;
          var P = await new (r("AsyncTypedRequest"))(
              r(
                "XAdsCreativeEnrollmentDecisionsControllerRouteBuilder",
              ).buildUri({ ad_account_id: t }),
            )
              .setMethod("POST")
              .setData({ items: JSON.stringify(g) })
              .promisePayload(),
            N = new Map(),
            M = new Map();
          (P.results.forEach(function (t, n) {
            var o = new Map();
            (t.features.forEach(function (a, i) {
              var l = m.get(i);
              if (
                !(
                  l != null &&
                  !(e || (e = r("areEqual")))(t.paths.get(i), [
                    "asset_feed_spec",
                    l,
                  ])
                ) &&
                (c != null || s.get(S(n, i)) === p)
              ) {
                var u = a == null ? null : JSON.parse(a),
                  d = f.get(n);
                (d == null || !b(d, t.paths.get(i), u)) && o.set(i, u);
              }
            }),
              o.size > 0 && (N.set(n, o), M.set(n, t.paths)));
          }),
            c != null
              ? I(N, M, f, c)
              : N.size > 0 &&
                r(
                  "AdsUEditorAdgroupSetGovernedCreativeFeaturesAction",
                ).dispatch(
                  {
                    adgroupIDs: Array.from(N.keys()),
                    featuresByAdgroupID: N,
                    hostID: n,
                    pathsByAdgroupID: M,
                    sentCreativeByAdgroupID: f,
                  },
                  {
                    line: "749",
                    module: "AdsCreativeEnrollmentDecisionsUtils.js",
                    moduleID: i.id,
                  },
                ));
        } catch (e) {
        } finally {
          for (var w of _) s.get(w) === p && s.delete(w);
        }
    }
    ((l.createGovernedUserEnrollmentOperations = _),
      (l.createGovernedDefaultEnrollmentOperations = f),
      (l.createGovernedSpecEnrollmentOperations = g),
      (l.requestGovernedToggleDecisions = h),
      (l.requestGovernedToggleDecisionsForSpecs = y),
      (l.requestCreativeEnrollmentDecisions = R),
      (l.requestCreativeEnrollmentDecisionsForCreatives = T));
  },
  98,
);
