__d(
  "AdsGovernedCreativeFeaturesMutators",
  [
    "AdCreativeFormatTransformationDataSourceType",
    "AdCreativeFormatTransformationFormatType",
    "AdsAdgroupRecordAccessors",
    "AdsAppExperienceEnrollmentReplyUtils",
    "AdsAssetFeedSpecEnrollmentReplyUtils",
    "AdsCreativeEnrollmentOperationUtils",
    "AdsMediaSourcingSpecEnrollmentReplyUtils",
    "ApiDynamicCreativeOptimizationTypes",
    "ContextualMultiAdsActionMetadataType",
    "areEqual",
    "castToEnum",
    "gkx",
    "ifRequired",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["creative", "degrees_of_freedom_spec", "creative_features_spec"];
    function u() {
      return r("gkx")("29119");
    }
    function c() {
      return u();
    }
    function d() {
      return u();
    }
    function m() {
      return u();
    }
    function p(e) {
      var t = [];
      return (
        r("ifRequired")("AdsCreativeOptimizationToolsPlugins", function (n) {
          var r = n.getByMixed(e),
            o = r == null ? void 0 : r.creativeFeatureName;
          if (
            (r == null ? void 0 : r.isCreativeEnrollmentGoverned) === !0 &&
            o != null
          ) {
            var a;
            t = [o].concat(
              (a = r.cascadedCreativeFeatureNames) != null ? a : [],
            );
          }
        }),
        t
      );
    }
    function _(e, t) {
      return e
        .filter(function (e) {
          return !t.has(e);
        })
        .flatMap(p);
    }
    function f(e, t, n) {
      var r = t;
      for (var o of n) {
        var a = [].concat(s, [o, "action_metadata"]),
          i = e.getIn(a);
        i != null && (r = r.setIn(a, i));
      }
      return r;
    }
    function g(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function h(t, n, o) {
      if (o == null || typeof o != "object" || Array.isArray(o)) return o;
      var a = g(n),
        i = babelHelpers.extends({}, g(t));
      for (var l of Object.keys(a)) a[l] != null && o[l] == null && delete i[l];
      for (var s of Object.keys(o)) {
        var u, c;
        (e || (e = r("areEqual")))(
          (u = a[s]) != null ? u : null,
          (c = o[s]) != null ? c : null,
        ) || (i[s] = h(i[s], a[s], o[s]));
      }
      return i;
    }
    var y = new Set(
      Object.values(r("AdCreativeFormatTransformationDataSourceType"))
        .filter(function (e) {
          return typeof e == "string";
        })
        .map(function (e) {
          return String(e);
        }),
    );
    function C(e) {
      var t = g(e).data_source;
      if (!Array.isArray(t)) return null;
      var n = t.map(function (e) {
        return typeof e == "string" ? e : "";
      });
      return n.some(function (e) {
        return !y.has(e);
      }) ||
        new Set(n).size !== n.length ||
        (n.includes("none") && n.length !== 1)
        ? null
        : n;
    }
    function b(t, n, o, a, i) {
      var l = C(t),
        s = C(n),
        u = C(o);
      if (
        u == null ||
        (t != null && l == null) ||
        (i && n != null && s == null)
      )
        return null;
      if (!i && a == null) return o;
      if (a != null) {
        if (
          !i ||
          l == null ||
          s == null ||
          a.length === 0 ||
          a.some(function (e) {
            return e === "none" || !y.has(e);
          })
        )
          return null;
        var c = function (t, n) {
            return t.length === 0 || t.includes(n);
          },
          d = new Set(
            a.filter(function (e) {
              return c(s, e) !== c(u, e);
            }),
          );
        if (d.size === 0) return g(t);
        if (
          l.length === 0 ||
          (l.includes("none") &&
            !s.includes("none") &&
            Array.from(d).some(function (e) {
              return c(u, e);
            }))
        )
          return null;
        var m = l.filter(function (e) {
          return e !== "none" && (!d.has(e) || c(u, e));
        });
        for (var p of d) c(u, p) && !m.includes(p) && m.push(p);
        return babelHelpers.extends({}, g(t), {
          data_source: m.length > 0 ? m : ["none"],
        });
      }
      return i &&
        !(e || (e = r("areEqual")))(
          l == null ? null : [].concat(l).sort(),
          s == null ? null : [].concat(s).sort(),
        )
        ? null
        : babelHelpers.extends({}, g(t != null ? t : o), { data_source: u });
    }
    function v(t, n, o, a, i, l, u) {
      if (n === "video_slideshow") {
        var c,
          d =
            l == null
              ? void 0
              : l.find(function (e) {
                  var t;
                  return (
                    e.feature === "format:video_slideshow" &&
                    e.intent === "APPLY_DEFAULT_IF_REGISTERED" &&
                    ((t = e.format_data_sources) == null
                      ? void 0
                      : t.includes("manual_uploads"))
                  );
                }),
          m = C(o),
          p = C(a);
        if (
          d == null ||
          m == null ||
          p == null ||
          (m.length === 0 || m.includes("manual_uploads")) ===
            (p.length === 0 || p.includes("manual_uploads"))
        )
          return t;
        var _ = [].concat(s, ["carousel_to_video"]),
          f = (c = t.getIn(_)) == null ? void 0 : c.toJS(),
          h = D(i, _.slice(1));
        if (!(e || (e = r("areEqual")))(f, h)) return null;
        var y = p.length === 0 || p.includes("manual_uploads"),
          b = babelHelpers.extends({}, g(f), {
            enroll_status: y ? "OPT_IN" : "OPT_OUT",
            action_metadata: babelHelpers.extends({}, g(g(f).action_metadata), {
              type: "DEFAULT",
            }),
          }),
          v = t.getSubRecordClass(_);
        return t.setIn(_, v != null ? new v(b) : r("immutable").fromJS(b));
      }
      if (n !== "sa_collection" && n !== "da_collection") return t;
      var S = C(o),
        R = C(a);
      if (R == null) return null;
      var L = t;
      if (n === "sa_collection" && S != null && l != null) {
        var E = function () {
            var t = I[0],
              n = I[1];
            {
              var o,
                a = S.length === 0 || S.includes(t),
                u = R.length === 0 || R.includes(t);
              if (a === u) return 0;
              var c = []
                .concat(l)
                .reverse()
                .find(function (e) {
                  return (
                    e.feature === "format:sa_collection" &&
                    (e.format_data_sources == null ||
                      e.format_data_sources.includes(t))
                  );
                });
              if (c == null) return 0;
              var d = [].concat(s, [n]),
                m = g((o = L.getIn(d)) == null ? void 0 : o.toJS()),
                p = g(D(i, d.slice(1)));
              if (
                !(e || (e = r("areEqual")))(m.enroll_status, p.enroll_status) ||
                !(e || (e = r("areEqual")))(
                  m.action_metadata,
                  p.action_metadata,
                )
              )
                return { v: null };
              var _ = c.intent === "USER_ENABLE" || c.intent === "USER_DISABLE",
                f = babelHelpers.extends({}, m, {
                  enroll_status: u ? "OPT_IN" : "OPT_OUT",
                  action_metadata: babelHelpers.extends(
                    {},
                    g(m.action_metadata),
                    { type: _ ? "MANUAL" : u ? "DEFAULT" : "DEFAULT_OFF" },
                  ),
                }),
                h = L.getSubRecordClass(d);
              L = L.setIn(d, h != null ? new h(f) : r("immutable").fromJS(f));
            }
          },
          k;
        for (var I of [
          ["catalog", "product_extensions"],
          ["site_links", "site_extensions"],
        ])
          if (((k = E()), k !== 0 && k)) return k.v;
      }
      if (n === "da_collection" && u) {
        var T,
          x,
          $,
          P =
            (T =
              (x = L.creative) == null || (x = x.asset_feed_spec) == null
                ? void 0
                : x.toJS()) != null
              ? T
              : null,
          N = ($ = g(i).asset_feed_spec) != null ? $ : null;
        if (!(e || (e = r("areEqual")))(P, N)) return null;
        L = R.includes("none")
          ? r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(L)
          : r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.ad_formats.set(
              r("immutable").List(["CAROUSEL", "COLLECTION"]),
            )(
              r(
                "AdsAdgroupRecordAccessors",
              ).creative.asset_feed_spec.optimization_type.set(
                r("ApiDynamicCreativeOptimizationTypes").FORMAT_AUTOMATION,
              )(L),
            );
      }
      return L;
    }
    function S(e, t, n, o) {
      var a,
        i = ["creative"].concat(t);
      if (n == null)
        return o != null && D(o, t) == null
          ? e
          : e.getIn(i) != null
            ? e.deleteIn(i)
            : e;
      if (o != null && D(o, t) != null && e.getIn(i) == null) return e;
      var l =
          o == null
            ? n
            : g(h((a = e.getIn(i)) == null ? void 0 : a.toJS(), D(o, t), n)),
        s = e.getSubRecordClass(i),
        u = s != null ? new s(l) : r("immutable").fromJS(l);
      return r("immutable").is(e.getIn(i), u) ? e : e.setIn(i, u);
    }
    function R(t, n, a, i, l) {
      var s, c;
      if (!u() || l == null || a.length !== 2) return t;
      var d = a[1],
        m = (s = t.getIn(n)) == null ? void 0 : s.toJS(),
        p = o("AdsAssetFeedSpecEnrollmentReplyUtils").mergeAssetFeedSpecReply(
          d,
          m,
          D(l, a),
          i,
        );
      if (p == null || (e || (e = r("areEqual")))(p, m != null ? m : null))
        return t;
      var _ = ["creative", "asset_feed_spec"];
      if (t.getIn(_) != null) return t.setIn(n, r("immutable").fromJS(p));
      var f = t.getSubRecordClass(_),
        g = ((c = {}), (c[d] = r("immutable").fromJS(p)), c);
      return t.setIn(_, f != null ? new f(g) : r("immutable").Map(g));
    }
    function L(t, n, a, i, l, s, u) {
      var c;
      if (!d() || l == null || i == null) return t;
      var m = (c = t.getIn(n)) == null ? void 0 : c.toJS(),
        p = D(l, a),
        _ =
          a.length === 3
            ? o(
                "AdsAppExperienceEnrollmentReplyUtils",
              ).mergeAppExperienceLeafReply(m, p, i)
            : o("AdsAppExperienceEnrollmentReplyUtils").mergeAppExperienceReply(
                m,
                p,
                i,
                s == null ? void 0 : s.get(u),
              );
      if (!(e || (e = r("areEqual")))(m, _)) {
        var f = t.getSubRecordClass(n);
        return t.setIn(n, f != null ? new f(_) : r("immutable").fromJS(_));
      }
      return t;
    }
    function E(e, t, n, o) {
      var a,
        i =
          (a = e.getIn(["creative", "format_transformation_spec"])) != null
            ? a
            : r("immutable").List();
      if (i.isEmpty()) {
        var l = g(o).data_source;
        if (Array.isArray(l) && l.includes("none")) return e;
        i = r("immutable").List(
          Object.values(r("AdCreativeFormatTransformationFormatType"))
            .filter(function (e) {
              return e !== t;
            })
            .map(function (e) {
              return r("immutable").fromJS({
                format: e,
                data_source: ["none"],
              });
            }),
        );
      }
      var s = r("immutable").fromJS(o);
      return e.setIn(
        ["creative", "format_transformation_spec"],
        n === -1 ? i.push(s) : i.set(n, s),
      );
    }
    function k(t, n, o, a, i, l, s, u) {
      var c, d, p, _, f;
      if (!m()) return t;
      var h = n[1],
        y =
          h === "carousel" ||
          h === "sa_collection" ||
          h === "da_collection" ||
          h === "video_slideshow" ||
          h === "single_media" ||
          h === "catalog_single_media",
        S =
          (c = t.getIn(["creative", "format_transformation_spec"])) != null
            ? c
            : r("immutable").List(),
        R = S.findIndex(function (e) {
          return e.get("format") === h;
        }),
        L = R === -1 ? null : S.get(R).toJS(),
        k = g(a).format_transformation_spec,
        I =
          Array.isArray(k) &&
          (d = k.find(function (e) {
            return g(e).format === h;
          })) != null
            ? d
            : null;
      if (
        o == null ||
        g(o).format !== h ||
        S.filter(function (e) {
          return e.get("format") === h;
        }).size > 1 ||
        (!y && a != null && !(e || (e = r("areEqual")))(L, I))
      )
        return t;
      var T = C(o),
        D =
          h === "video_slideshow" &&
          ((p = C(L)) == null ? void 0 : p.length) === 0 &&
          ((_ = C(I)) == null ? void 0 : _.length) === 0 &&
          T != null &&
          T.length > 0 &&
          !T.includes("manual_uploads") &&
          l != null &&
          (f = l.get(i)) != null &&
          f.includes("manual_uploads")
            ? s == null
              ? void 0
              : s.find(function (e) {
                  var t, n, r;
                  return (
                    e.feature === i &&
                    e.intent === "APPLY_DEFAULT_IF_REGISTERED" &&
                    ((t = e.format_data_sources) == null
                      ? void 0
                      : t.includes("manual_uploads")) &&
                    ((n =
                      (r = e.eligible_format_data_sources) == null
                        ? void 0
                        : r.length) != null
                      ? n
                      : 0) > 0
                  );
                })
            : null,
        x = D == null ? void 0 : D.eligible_format_data_sources,
        $ = y
          ? b(
              x == null
                ? L
                : babelHelpers.extends({}, g(L), { data_source: x }),
              x == null
                ? I
                : babelHelpers.extends({}, g(I), { data_source: x }),
              o,
              l == null ? void 0 : l.get(i),
              a != null,
            )
          : o;
      if (
        $ == null ||
        (e || (e = r("areEqual")))(L, $) ||
        (y &&
          Array.isArray(k) &&
          k.filter(function (e) {
            return g(e).format === h;
          }).length > 1)
      )
        return t;
      var P = v(t, h, L, $, a, s, u);
      return P == null ? t : E(P, h, R, $);
    }
    function I(e, t, n) {
      var a;
      if (t == null || !u()) return e;
      var i = g(
          D(
            n,
            o("AdsCreativeEnrollmentOperationUtils")
              .BIZ_AI_PROMPTS_ENROLLMENT_PATH,
          ),
        ),
        l =
          (a = e.creative) == null ||
          (a = a.biz_ai) == null ||
          (a = a.capabilities) == null
            ? void 0
            : a.prompts,
        s = g(t).enroll_status;
      if (
        l == null ||
        l.enroll_status !== i.enroll_status ||
        l.action_metadata !== i.action_metadata ||
        (s !== "OPT_IN" && s !== "OPT_OUT")
      )
        return e;
      var c = r("castToEnum")(
        g(t).action_metadata,
        r("ContextualMultiAdsActionMetadataType"),
        null,
      );
      if (c == null) return e;
      var d = r("AdsAdgroupRecordAccessors").creative.biz_ai.capabilities
          .prompts,
        m = e;
      if (l.enroll_status !== s) {
        var p;
        m = d.enroll_status.set(s, m);
        var _ =
          (p = e.creative) == null ||
          (p = p.degrees_of_freedom_spec) == null ||
          (p = p.creative_features_spec) == null
            ? void 0
            : p.biz_ai;
        i.action_metadata === "MANUAL" &&
          _ != null &&
          _.enroll_status === i.enroll_status &&
          (m = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.biz_ai.enroll_status.set(
            s,
          )(m));
      }
      return l.action_metadata !== c ? d.action_metadata.set(c, m) : m;
    }
    function T(t, n, a, i, l, c, d, m, p, _) {
      d === void 0 && (d = !1);
      var f = t;
      return (
        n == null ||
          n.forEach(function (t, n) {
            var h,
              y =
                (h = i == null ? void 0 : i.get(n)) != null
                  ? h
                  : [].concat(s.slice(1), [n]),
              C = ["creative"].concat(y);
            if (y[0] === "biz_ai" || n === "biz_ai:prompts") {
              n === "biz_ai:prompts" &&
                (e || (e = r("areEqual")))(
                  y,
                  o("AdsCreativeEnrollmentOperationUtils")
                    .BIZ_AI_PROMPTS_ENROLLMENT_PATH,
                ) &&
                (f = I(f, t, a));
              return;
            }
            if (
              y[0] === "contextual_multi_ads" ||
              n === "contextual_multi_ads"
            ) {
              n === "contextual_multi_ads" &&
                (e || (e = r("areEqual")))(
                  y,
                  o("AdsCreativeEnrollmentOperationUtils")
                    .MULTI_ADVERTISER_ADS_ENROLLMENT_PATH,
                ) &&
                r("ifRequired")(
                  "AdsMultiAdvertiserAdsEnrollmentMutators",
                  function (e) {
                    f = e.applyMultiAdvertiserAdsReply(f, t, a);
                  },
                );
              return;
            }
            if (
              y[0] === "destination_spec" ||
              n === "destination:product_browsing" ||
              n === "destination:website_optimization"
            ) {
              (n === "destination:product_browsing" &&
                (e || (e = r("areEqual")))(
                  y,
                  o("AdsCreativeEnrollmentOperationUtils")
                    .PRODUCT_BROWSING_CTA_ENROLLMENT_PATH,
                ) &&
                t != null &&
                _ != null &&
                r("ifRequired")(
                  "AdsProductBrowsingCTAEnrollmentDecisions",
                  function (e) {
                    f = e.applyProductBrowsingCTAReply(f, g(D(a, y)), g(t), _);
                  },
                ),
                n === "destination:website_optimization" &&
                  (e || (e = r("areEqual")))(
                    y,
                    o("AdsCreativeEnrollmentOperationUtils")
                      .WEBSITE_DESTINATION_OPTIMIZATION_ENROLLMENT_PATH,
                  ) &&
                  t != null &&
                  p != null &&
                  r("ifRequired")(
                    "AdsWebsiteDestinationOptimizationEnrollmentMutators",
                    function (e) {
                      f = e.applyWebsiteDestinationOptimizationReply(
                        f,
                        g(D(a, y)),
                        g(t),
                        p,
                      );
                    },
                  ));
              return;
            }
            if (n === "promotions") {
              r("ifRequired")("AdsStaticPromotionsSpecMutators", function (n) {
                u() &&
                  (e || (e = r("areEqual")))(y, n.PROMOTIONS_ENROLLMENT_PATH) &&
                  (f = n.applyStaticPromotionsReply(f, t, g(D(a, y))));
              });
              return;
            }
            if (y[0] === "app_experience_spec") {
              f = L(f, C, y, t, a, m, n);
              return;
            }
            if (y[0] === "media_sourcing_spec") {
              var b;
              if (!u() || a == null || t == null) return;
              var v = (b = f.getIn(C)) == null ? void 0 : b.toJS(),
                E = o(
                  "AdsMediaSourcingSpecEnrollmentReplyUtils",
                ).mergeMediaSourcingSpecReply(v, D(a, y), t);
              E !== v && (f = f.setIn(C, r("immutable").fromJS(E)));
              return;
            }
            if (y[0] === "asset_feed_spec") {
              f = R(f, C, y, t, a);
              return;
            }
            if (y[0] === "format_transformation_spec") {
              f = k(f, y, t, a, n, l, c, d);
              return;
            }
            f = S(f, y, t, a);
          }),
        f
      );
    }
    function D(e, t) {
      return t.reduce(function (e, t) {
        return g(e)[t];
      }, e);
    }
    ((l.isCreativeEnrollmentGovernanceEnabled = u),
      (l.isSiteLinksGovernanceEnabled = c),
      (l.isCreativeSetupGovernanceEnabled = d),
      (l.isFDOGovernanceEnabled = m),
      (l.getGovernedCreativeFeatureNames = p),
      (l.getUneditedGovernedCreativeFeatures = _),
      (l.mutateAdgroupToKeepGovernedFeatureReasons = f),
      (l.mutateAdgroupForGovernedCreativeFeatures = T));
  },
  98,
);
