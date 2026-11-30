__d(
  "AdsGovernedCreativeFeaturesMutators",
  [
    "AdCreativeFormatTransformationDataSourceType",
    "AdCreativeFormatTransformationFormatType",
    "AdsAdgroupRecordAccessors",
    "AdsAppExperienceEnrollmentReplyUtils",
    "AdsAssetFeedSpecEnrollmentReplyUtils",
    "AdsMediaSourcingSpecEnrollmentReplyUtils",
    "ApiDynamicCreativeOptimizationTypes",
    "areEqual",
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
          h = E(i, _.slice(1));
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
        var k = function () {
            var t = T[0],
              n = T[1];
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
                p = g(E(i, d.slice(1)));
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
          I;
        for (var T of [
          ["catalog", "product_extensions"],
          ["site_links", "site_extensions"],
        ])
          if (((I = k()), I !== 0 && I)) return I.v;
      }
      if (n === "da_collection" && u) {
        var D,
          x,
          $,
          P =
            (D =
              (x = L.creative) == null || (x = x.asset_feed_spec) == null
                ? void 0
                : x.toJS()) != null
              ? D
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
        return o != null && E(o, t) == null
          ? e
          : e.getIn(i) != null
            ? e.deleteIn(i)
            : e;
      if (o != null && E(o, t) != null && e.getIn(i) == null) return e;
      var l =
          o == null
            ? n
            : g(h((a = e.getIn(i)) == null ? void 0 : a.toJS(), E(o, t), n)),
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
          E(l, a),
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
    function L(t, n, a, i, l, c, p, _) {
      p === void 0 && (p = !1);
      var f = t;
      return (
        n == null ||
          n.forEach(function (t, n) {
            var h,
              y =
                (h = i == null ? void 0 : i.get(n)) != null
                  ? h
                  : [].concat(s.slice(1), [n]),
              L = ["creative"].concat(y);
            if (y[0] === "app_experience_spec") {
              var k;
              if (!d() || a == null || t == null) return;
              var I = (k = f.getIn(L)) == null ? void 0 : k.toJS(),
                T = E(a, y),
                D =
                  y.length === 3
                    ? o(
                        "AdsAppExperienceEnrollmentReplyUtils",
                      ).mergeAppExperienceLeafReply(I, T, t)
                    : o(
                        "AdsAppExperienceEnrollmentReplyUtils",
                      ).mergeAppExperienceReply(
                        I,
                        T,
                        t,
                        _ == null ? void 0 : _.get(n),
                      );
              if (!(e || (e = r("areEqual")))(I, D)) {
                var x = f.getSubRecordClass(L);
                f = f.setIn(L, x != null ? new x(D) : r("immutable").fromJS(D));
              }
              return;
            }
            if (y[0] === "media_sourcing_spec") {
              var $;
              if (!u() || a == null || t == null) return;
              var P = ($ = f.getIn(L)) == null ? void 0 : $.toJS(),
                N = o(
                  "AdsMediaSourcingSpecEnrollmentReplyUtils",
                ).mergeMediaSourcingSpecReply(P, E(a, y), t);
              N !== P && (f = f.setIn(L, r("immutable").fromJS(N)));
              return;
            }
            if (y[0] === "asset_feed_spec") {
              f = R(f, L, y, t, a);
              return;
            }
            if (y[0] === "format_transformation_spec") {
              var M, w, A, F, O;
              if (!m()) return;
              var B = y[1],
                W =
                  B === "carousel" ||
                  B === "sa_collection" ||
                  B === "da_collection" ||
                  B === "video_slideshow",
                q =
                  (M = f.getIn(["creative", "format_transformation_spec"])) !=
                  null
                    ? M
                    : r("immutable").List(),
                U = q.findIndex(function (e) {
                  return e.get("format") === B;
                }),
                V = U === -1 ? null : q.get(U).toJS(),
                H = g(a).format_transformation_spec,
                G =
                  Array.isArray(H) &&
                  (w = H.find(function (e) {
                    return g(e).format === B;
                  })) != null
                    ? w
                    : null;
              if (
                t == null ||
                g(t).format !== B ||
                q.filter(function (e) {
                  return e.get("format") === B;
                }).size > 1 ||
                (!W && a != null && !(e || (e = r("areEqual")))(V, G))
              )
                return;
              var z = C(t),
                j =
                  B === "video_slideshow" &&
                  ((A = C(V)) == null ? void 0 : A.length) === 0 &&
                  ((F = C(G)) == null ? void 0 : F.length) === 0 &&
                  z != null &&
                  z.length > 0 &&
                  !z.includes("manual_uploads") &&
                  l != null &&
                  (O = l.get(n)) != null &&
                  O.includes("manual_uploads")
                    ? c == null
                      ? void 0
                      : c.find(function (e) {
                          var t, r, o;
                          return (
                            e.feature === n &&
                            e.intent === "APPLY_DEFAULT_IF_REGISTERED" &&
                            ((t = e.format_data_sources) == null
                              ? void 0
                              : t.includes("manual_uploads")) &&
                            ((r =
                              (o = e.eligible_format_data_sources) == null
                                ? void 0
                                : o.length) != null
                              ? r
                              : 0) > 0
                          );
                        })
                    : null,
                K = j == null ? void 0 : j.eligible_format_data_sources,
                Q = W
                  ? b(
                      K == null
                        ? V
                        : babelHelpers.extends({}, g(V), { data_source: K }),
                      K == null
                        ? G
                        : babelHelpers.extends({}, g(G), { data_source: K }),
                      t,
                      l == null ? void 0 : l.get(n),
                      a != null,
                    )
                  : t;
              if (
                Q == null ||
                (e || (e = r("areEqual")))(V, Q) ||
                (W &&
                  Array.isArray(H) &&
                  H.filter(function (e) {
                    return g(e).format === B;
                  }).length > 1)
              )
                return;
              var X = v(f, B, V, Q, a, c, p);
              if (X == null) return;
              if (((f = X), q.isEmpty())) {
                var Y = g(Q).data_source;
                if (Array.isArray(Y) && Y.includes("none")) return;
                q = r("immutable").List(
                  Object.values(r("AdCreativeFormatTransformationFormatType"))
                    .filter(function (e) {
                      return e !== B;
                    })
                    .map(function (e) {
                      return r("immutable").fromJS({
                        format: e,
                        data_source: ["none"],
                      });
                    }),
                );
              }
              var J = r("immutable").fromJS(Q);
              f = f.setIn(
                ["creative", "format_transformation_spec"],
                U === -1 ? q.push(J) : q.set(U, J),
              );
              return;
            }
            f = S(f, y, t, a);
          }),
        f
      );
    }
    function E(e, t) {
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
      (l.mutateAdgroupForGovernedCreativeFeatures = L));
  },
  98,
);
