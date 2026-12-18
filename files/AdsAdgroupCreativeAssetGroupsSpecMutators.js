__d(
  "AdsAdgroupCreativeAssetGroupsSpecMutators",
  [
    "AdCreativeFormatTransformationDataSourceType",
    "AdsAMFixCAGMediaEditOptoutExperiment",
    "AdsAPIAdgroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPlusCSCJUtils",
    "AdsAPlusCStickyOptOutUtils",
    "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
    "AdsAdgroupFormatTransformationMutators",
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupSemanticFields",
    "AdsAssetFeedMutationUtils",
    "AdsCreativeEnrollmentDefaultOnStoreUtils",
    "AdsCreativeEnrollmentDefaultOnUtils",
    "AdsGovernedDefaultWriteMarks",
    "AdsIGIDv2MigrationAccessors",
    "AdsInstagramActorIDUtils",
    "AdsMutators",
    "AdsPWMFormatChange",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupMultiPostSpecUtils",
    "AdsUEditorCTXDestinationUtils",
    "AdsUEditorCTXFlexibleFormatUtils",
    "AdsUnifiedCreativeAPIFields",
    "AdsWebsiteExtensionTypeUtils",
    "ApiAdObjectTypes",
    "ApiDynamicCreativeOptimizationTypes",
    "ProductBrowsingAdsUtils",
    "SEFunnelLogger",
    "WebToIGDPageStoreUtils",
    "WebToXFeatureGating",
    "WebToXFlexibleFormatGating",
    "adsCallToActionGetDefaultCallToActionType",
    "cr:21326",
    "gkx",
    "immutable",
    "isFalsey",
    "isTruthy",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["image_crops"];
    function s(e, t) {
      var n,
        r,
        o =
          (n =
            (r = e.creative_asset_groups_spec) == null || (r = r.toJS()) == null
              ? void 0
              : r.groups) != null
            ? n
            : [];
      return o[t];
    }
    function u(e, t, n, o) {
      var a,
        i = s(e, t);
      if (i == null) return e;
      var l = babelHelpers.extends({}, i, ((a = {}), (a[o] = n), a)),
        u = r("immutable").Map(l);
      return r("AdsAdgroupRecordAccessors")
        .creative_asset_groups_spec.groups.at(t)
        .set(u, e);
    }
    function c(e, t) {
      var n, r;
      return (n = (r = s(e, t)) == null ? void 0 : r.posts) != null ? n : [];
    }
    function d(e, t, n) {
      return c(e, t).find(function (e) {
        return (
          o(
            "AdsUEditorAdgroupMultiPostSpecUtils",
          ).getPostIdentityKeyFromCagPost(e) === n
        );
      });
    }
    function m(e, t, n, r) {
      if (d(e, t, n) == null) return e;
      var a = c(e, t).map(function (e) {
        return o(
          "AdsUEditorAdgroupMultiPostSpecUtils",
        ).getPostIdentityKeyFromCagPost(e) === n
          ? babelHelpers.extends({}, e, r)
          : e;
      });
      return u(e, t, a, "posts");
    }
    function p(e) {
      var t = r(
        "AdsAdgroupRecordAccessors",
      ).creative.source_instagram_media_id.get(e);
      return t != null
        ? o("AdsUEditorAdgroupMultiPostSpecUtils").getPostIdentityKey(
            !0,
            String(t),
          )
        : o("AdsUEditorAdgroupMultiPostSpecUtils").getPostIdentityKey(
            !1,
            r("AdsAdgroupRecordAccessors").creative.object_story_id.get(e),
          );
    }
    function _(e, t) {
      var n = c(e, 0);
      if (n.length > 0)
        return o(
          "AdsUEditorAdgroupMultiPostSpecUtils",
        ).getMultiPostCustomizationsFromCagSpec(n);
      var a = new Map();
      if (t) return a;
      var i = p(e);
      if (i == null) return a;
      var l = r("AdsAdgroupRecordAccessors").creative.call_to_action.get(e),
        s = l == null ? void 0 : l.value;
      return (
        a.set(i, {
          body: r("AdsAdgroupRecordAccessors").creative.body.get(e),
          call_to_action:
            l == null
              ? void 0
              : {
                  type: l.type,
                  value: {
                    app_destination: s == null ? void 0 : s.app_destination,
                    app_link: s == null ? void 0 : s.app_link,
                    link: s == null ? void 0 : s.link,
                    link_caption: s == null ? void 0 : s.link_caption,
                  },
                },
          title: r(
            "AdsAdgroupRecordAccessors",
          ).creative.existing_post_title.get(e),
        }),
        a
      );
    }
    function f(e, t, n) {
      var o,
        a = s(e, t);
      if (a == null) return e;
      var i = babelHelpers.extends({}, a, ((o = {}), (o[n] = void 0), o)),
        l = r("immutable").Map(i);
      return r("AdsAdgroupRecordAccessors")
        .creative_asset_groups_spec.groups.at(t)
        .set(l, e);
    }
    function g(e, t) {
      var n,
        a,
        i =
          (n =
            (a = e.creative_asset_groups_spec) == null || (a = a.toJS()) == null
              ? void 0
              : a.groups) != null
            ? n
            : [],
        l = r("immutable")
          .List(
            i.map(function (e) {
              return r("immutable").Map(e);
            }),
          )
          .push(r("immutable").Map({ images: [] }));
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative_asset_groups_spec.groups.set(l),
        function (e) {
          return o(
            "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
          ).setOrigins(e, [t]);
        },
      )(e);
    }
    function h(e, t, n, a) {
      var i = [],
        l;
      return (
        n > 0
          ? (l = r("immutable").List([
              r("immutable").Map({ images: i }),
              r("immutable").Map(a),
            ]))
          : (l = r("immutable").List([r("immutable").Map({ images: i })])),
        o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative_asset_groups_spec.groups.set(
            l,
          ),
          function (e) {
            return o(
              "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
            ).setOrigins(e, [t]);
          },
        )(e)
      );
    }
    function y(e, t, n, r, a, i) {
      var l = s(e, t);
      if (l == null) return e;
      var c = $(l.texts),
        d = c.descriptionList,
        m = c.headlineList,
        p = c.messageList,
        _ = !1;
      switch (a) {
        case "primary_text":
          r >= 0 && r <= p.length && ((p[r] = n), (_ = !0));
          break;
        case "headline":
          r >= 0 && r <= m.length && ((m[r] = n), (_ = !0));
          break;
        case "description":
          r >= 0 && r <= d.length && ((d[r] = n), (_ = !0));
          break;
      }
      var f = o(
          "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
        ).hasSpecificOrigin(e, "pca_unification_alpha_experiment_full_format"),
        g = l.group_type === "dynamic" && f;
      _ = g ? !1 : _;
      var h = p.concat(m).concat(d),
        y = u(e, t, h, "texts");
      return (t === 0 && _ && (y = N(y, i)), y);
    }
    function C(e, t, n) {
      var o = s(e, t);
      if (o == null) return e;
      var a = r("immutable").Map(o).set("group_type", n);
      return r("AdsAdgroupRecordAccessors")
        .creative_asset_groups_spec.groups.at(t)
        .set(a, e);
    }
    function b(e, t) {
      var n = s(e, t);
      if (n == null) return e;
      var o = r("immutable").Map(n).delete("images");
      return r("AdsAdgroupRecordAccessors")
        .creative_asset_groups_spec.groups.at(t)
        .set(o, e);
    }
    function v(e, t, n, r, o) {
      var a = s(e, t);
      if (a == null) return e;
      var i = $(a.texts),
        l = i.descriptionList,
        c = i.headlineList,
        d = i.messageList,
        m = !1;
      switch (r) {
        case "primary_text":
          P(n, d) && (d.splice(n, 1), (m = !0));
          break;
        case "headline":
          P(n, c) && (c.splice(n, 1), (m = !0));
          break;
        case "description":
          P(n, l) && (l.splice(n, 1), (m = !0));
          break;
      }
      var p = d.concat(c).concat(l),
        _ = u(e, t, p, "texts");
      return (t === 0 && m && (_ = N(_, o)), _);
    }
    function S(t, n, r, o, a) {
      var i,
        l = s(t, n);
      if (l == null) return t;
      var c = "images",
        d = (i = l[c]) != null ? i : [];
      if (r >= d.length) return t;
      var m = [].concat(d),
        p = m[r],
        _ = p.image_crops,
        f = babelHelpers.objectWithoutPropertiesLoose(p, e),
        g = {};
      (o != null && (g.image_crops = o),
        (m[r] = babelHelpers.extends({}, f, g)));
      var h = u(t, n, m, c);
      return (n === 0 && r === 0 && (h = A(h, a, !0)), h);
    }
    function R(e, t, n, r, o, a, i) {
      var l,
        c = s(e, t);
      if (c == null) return e;
      var d = "videos",
        m = (l = c[d]) != null ? l : [];
      if (n >= m.length) return e;
      var p = [].concat(m);
      p[n] = babelHelpers.extends({}, p[n], {
        thumbnail_id: r,
        thumbnail_source: o,
        image_url: a,
      });
      var _ = u(e, t, p, d);
      return (t === 0 && n === 0 && (_ = A(_, i, !0)), _);
    }
    function L(e, t, n, r, o) {
      var a,
        i = s(e, t);
      if (i == null) return e;
      var l = "videos",
        c = (a = i[l]) != null ? a : [];
      if (n >= c.length) return e;
      var d = [].concat(c);
      d[n] = r;
      var m = u(e, t, d, l);
      return (t === 0 && n === 0 && (m = A(m, o, !0)), m);
    }
    function E(e, t, n, r, o) {
      var a,
        i = s(e, t);
      if (i == null) return e;
      var l = (a = i[r]) != null ? a : [];
      l.length > 0 && l.splice(n, 1);
      var c = u(e, t, l, r);
      return (t === 0 && n === 0 && (c = A(c, o, !0)), c);
    }
    function k(e, t, n, r, o) {
      var a,
        i,
        l,
        c = s(e, t);
      if (c == null) return e;
      var d = (a = c.call_to_action) != null ? a : {},
        m =
          (i = (l = c.call_to_action) == null ? void 0 : l.value) != null
            ? i
            : {};
      switch (r) {
        case "app_link":
          m.app_link = n;
          break;
        case "link_caption":
          m.link_caption = n;
          break;
        case "link":
          m.link = n;
          break;
        case "app_destination":
          m.app_destination = n;
          break;
        default:
      }
      d.value = m;
      var p = u(e, t, d, "call_to_action");
      return ((p = M(p, o)), p);
    }
    function I(e, t, n, r) {
      var o,
        a =
          (o = e.creative_asset_groups_spec) == null || (o = o.toJS()) == null
            ? void 0
            : o.groups;
      if (a == null) return e;
      for (var i = e, l = 0; l < a.length; l++) i = k(i, l, t, n, r);
      return i;
    }
    function T(e, t) {
      var n,
        r =
          (n = e.creative_asset_groups_spec) == null || (n = n.toJS()) == null
            ? void 0
            : n.groups;
      if (
        r == null ||
        !o("AdsAPIAdgroupRecordUtils").isCreativeAssetGroupingsAd(e)
      )
        return e;
      for (var a = e, i = 0; i < r.length; i++) {
        var l,
          s = (l = r[i].call_to_action) != null ? l : {};
        ((s.type = t), (a = u(a, i, s, "call_to_action")));
      }
      return a;
    }
    function D(e, t) {
      var n,
        r =
          (n = e.creative_asset_groups_spec) == null || (n = n.toJS()) == null
            ? void 0
            : n.groups;
      if (r == null || t == null) return e;
      for (var o = e, a = 0; a < r.length; a++) {
        var i,
          l = (i = r[a].message_extensions) != null ? i : [],
          s = [].concat(l);
        ((s[0] = { type: t }), (o = u(o, a, s, "message_extensions")));
      }
      return o;
    }
    function x(e, t, n) {
      var o,
        a,
        i,
        l =
          (o =
            (a = e.creative_asset_groups_spec) == null || (a = a.toJS()) == null
              ? void 0
              : a.groups) != null
            ? o
            : [],
        s = l[t];
      if (r("isFalsey")(s)) return e;
      var c = n;
      if (r("isFalsey")(c) && t > 0) {
        var d,
          m,
          p,
          _ =
            (d =
              (m = e.creative_asset_groups_spec) == null ||
              (m = m.toJS()) == null
                ? void 0
                : m.groups) != null
              ? d
              : [],
          f = _[t - 1];
        c = f == null || (p = f.call_to_action) == null ? void 0 : p.type;
      }
      if (
        (r("isFalsey")(c) &&
          (c = r("AdsAdgroupRecordAccessors").creative.call_to_action.type.get(
            e,
          )),
        r("isFalsey")(c))
      ) {
        var g;
        c =
          (g = r("AdsAdgroupRecordAccessors").creative) == null ||
          (g = g.object_story_spec) == null
            ? void 0
            : g.link_data.call_to_action.type.get(e);
      }
      r("isFalsey")(c) &&
        (c = r("AdsAdgroupRecordAccessors")
          .creative.asset_feed_spec.call_to_action_types.index(0)
          .get(e));
      var h = (i = s.call_to_action) != null ? i : {};
      return ((h.type = c), u(e, t, h, "call_to_action"));
    }
    function $(e) {
      var t,
        n,
        r,
        o =
          (t =
            e == null
              ? void 0
              : e.filter(function (e) {
                  return e.text_type === "primary_text";
                })) != null
            ? t
            : [],
        a =
          (n =
            e == null
              ? void 0
              : e.filter(function (e) {
                  return e.text_type === "headline";
                })) != null
            ? n
            : [],
        i =
          (r =
            e == null
              ? void 0
              : e.filter(function (e) {
                  return e.text_type === "description";
                })) != null
            ? r
            : [];
      return { messageList: o, headlineList: a, descriptionList: i };
    }
    function P(e, t) {
      return e >= 0 && e < t.length;
    }
    function N(e, t) {
      var n = s(e, 0);
      if (
        n == null ||
        !o("AdsAPIAdgroupRecordUtils").isCreativeAssetGroupingsAd(e)
      )
        return e;
      var a = $(n.texts),
        i = a.descriptionList,
        l = a.headlineList,
        u = a.messageList,
        c = o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.titles.delete,
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.bodies.delete,
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.descriptions
            .delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .name.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .message.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .description.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.video_data
            .title.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.video_data
            .message.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.video_data
            .link_description.delete,
        )(e);
      if (u.length <= 1 && l.length <= 1 && i.length <= 1) {
        var d,
          m =
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.optimization_type.get(c) ===
            r("ApiDynamicCreativeOptimizationTypes").DOF_MESSAGING_DESTINATION,
          p = r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.message_extensions.get(c);
        ((c = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(
          c,
        )),
          p != null &&
            (c = r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.message_extensions.set(p, c)));
        var _ =
          ((d = c.creative) == null || (d = d.degrees_of_freedom_spec) == null
            ? void 0
            : d.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW";
        c = Y(c, _);
        var f = U(e);
        if ((r("isTruthy")(m) && (c = J(c, e)), u.length > 0)) {
          var g,
            h = (g = u[0].text) != null ? g : "";
          c = f
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.message.set(h, c)
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.message.set(h, c);
        }
        if (l.length > 0) {
          var y,
            C = (y = l[0].text) != null ? y : "";
          c = f
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.title.set(C, c)
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.name.set(C, c);
        }
        if (i.length > 0) {
          var b,
            v = (b = i[0].text) != null ? b : "";
          c = f
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.link_description.set(v, c)
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.description.set(v, c);
        }
      } else
        (u.forEach(function (e, n) {
          var a;
          c = o("AdsAssetFeedMutationUtils").setAssetFieldAtIndex(
            c,
            t,
            r("AdsUnifiedCreativeAPIFields").message,
            n,
            "text",
            (a = e.text) != null ? a : "",
            !0,
          );
        }),
          l.forEach(function (e, n) {
            var a;
            c = o("AdsAssetFeedMutationUtils").setAssetFieldAtIndex(
              c,
              t,
              r("AdsUnifiedCreativeAPIFields").headline,
              n,
              "text",
              (a = e.text) != null ? a : "",
              !0,
            );
          }),
          i.forEach(function (e, n) {
            var a;
            c = o("AdsAssetFeedMutationUtils").setAssetFieldAtIndex(
              c,
              t,
              r("AdsUnifiedCreativeAPIFields").linkDescription,
              n,
              "text",
              (a = e.text) != null ? a : "",
              !0,
            );
          }),
          (c = r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.optimization_type.set(
            r("ApiDynamicCreativeOptimizationTypes").DEGREES_OF_FREEDOM,
            c,
          )));
      return c;
    }
    function M(e, t, n, a, i, l) {
      var u,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b,
        v,
        S,
        R,
        L,
        E,
        k,
        I,
        T,
        D = s(e, 0);
      if (D == null) return e;
      var x = r("AdsAdgroupRecordAccessors").creative.call_to_action_type.get(
          e,
        ),
        $ = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.call_to_action.type.get(e),
        P = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.video_data.call_to_action.type.get(e),
        N =
          (u =
            (c =
              (d =
                x != null
                  ? x
                  : (m = D.call_to_action) == null
                    ? void 0
                    : m.type) != null
                ? d
                : $) != null
              ? c
              : P) != null
            ? u
            : n,
        M =
          (p = D.call_to_action) == null || (p = p.value) == null
            ? void 0
            : p.app_link,
        A =
          (_ =
            (f = D.call_to_action) == null || (f = f.value) == null
              ? void 0
              : f.app_destination) != null
            ? _
            : l,
        F =
          (g = D.call_to_action) == null || (g = g.value) == null
            ? void 0
            : g.link_caption,
        O = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.video_data.call_to_action.value.link_caption.get(
          e,
        ),
        B = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.caption.get(e),
        W = o(
          "AdsUEditorCTXFlexibleFormatUtils",
        ).isClickToMessageAppDestination(A)
          ? o("AdsUEditorCTXFlexibleFormatUtils").getClicktoMessageDefaultLink(
              A,
            )
          : r("AdsAdgroupRecordAccessors").creative.link_url.get(e),
        q = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.link.get(e),
        V = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.video_data.call_to_action.value.link.get(
          e,
        ),
        H =
          (h = D.call_to_action) == null || (h = h.value) == null
            ? void 0
            : h.link,
        G =
          (y = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.phone_data_id.get(e)) != null
            ? y
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.phone_data_id.get(e),
        z = N === "CALL_NOW",
        j = U(e),
        K = j
          ? (C =
              (b = (v = H != null ? H : W) != null ? v : V) != null ? b : q) !=
            null
            ? C
            : a
          : (S =
                (R = (L = H != null ? H : W) != null ? L : q) != null
                  ? R
                  : V) != null
            ? S
            : a,
        Q = j
          ? (E = (k = F != null ? F : O) != null ? k : B) != null
            ? E
            : i
          : (I = (T = F != null ? F : B) != null ? T : O) != null
            ? I
            : i,
        X = j || !z,
        Y = e;
      if (j) {
        var J;
        Y = o("AdsMutators").chain(
          function (e) {
            return N != null
              ? r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.video_data.call_to_action.type.set(
                  N,
                  e,
                )
              : e;
          },
          (J = r(
            "AdsAdgroupRecordAccessors",
          )).creative.object_story_spec.video_data.call_to_action.value.app_link.set(
            M,
          ),
          J.creative.object_story_spec.video_data.call_to_action.value.link.set(
            K,
          ),
          function (e) {
            return o(
              "AdsUEditorCTXFlexibleFormatUtils",
            ).isClickToMessageAppDestination(A)
              ? r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.video_data.call_to_action.value.app_destination.set(
                  A,
                  e,
                )
              : e;
          },
          J.creative.object_story_spec.video_data.call_to_action.value.link_caption.set(
            Q,
          ),
          J.creative.object_story_spec.video_data.phone_data_id.set(G),
        )(Y);
      } else
        Y = o("AdsMutators").chain(
          function (e) {
            return N != null
              ? r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.link_data.call_to_action.type.set(
                  N,
                  e,
                )
              : e;
          },
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_link.set(
            M,
          ),
          function (e) {
            var t = e;
            return (
              o(
                "AdsUEditorCTXFlexibleFormatUtils",
              ).isClickToMessageAppDestination(A) &&
                ((t = r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.link_data.call_to_action.value.app_destination.set(
                  A,
                  t,
                )),
                (t = r(
                  "AdsAdgroupRecordAccessors",
                ).creative.object_story_spec.link_data.call_to_action.value.link.set(
                  H,
                  t,
                ))),
              t
            );
          },
          X
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.link.set(K)
            : function (e) {
                return e;
              },
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.caption.set(Q),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.phone_data_id.set(G),
        )(Y);
      return w(Y, {
        appDestination: A,
        appLink: M,
        ctaType: N,
        link: X ? K : null,
        linkCaption: Q,
      });
    }
    function w(e, t) {
      var n,
        a = t.appDestination,
        i = t.appLink,
        l = t.ctaType,
        s = t.link,
        u = t.linkCaption;
      if (
        ((n = e.creative) == null ? void 0 : n.call_to_action) == null ||
        !r("gkx")("19143")
      )
        return e;
      var c = r("AdsAdgroupRecordAccessors").creative.call_to_action;
      return o("AdsMutators").chain(
        function (e) {
          return l != null ? c.type.set(l, e) : e;
        },
        function (e) {
          return i != null ? c.value.app_link.set(i, e) : e;
        },
        function (e) {
          return s != null ? c.value.link.set(s, e) : e;
        },
        function (e) {
          return u != null ? c.value.link_caption.set(u, e) : e;
        },
        function (e) {
          return a != null &&
            o(
              "AdsUEditorCTXFlexibleFormatUtils",
            ).isClickToMessageAppDestination(a)
            ? c.value.app_destination.set(a, e)
            : e;
        },
      )(e);
    }
    function A(e, t, n) {
      var a, l, u, c, d, m;
      n === void 0 && (n = !1);
      var p = s(e, 0);
      if (p == null) return e;
      var _ = o("AdsMutators").chain(
          (a = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.image_hash) == null
            ? void 0
            : a.delete,
          (l = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.picture) == null
            ? void 0
            : l.delete,
          (u = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.image_crops) == null
            ? void 0
            : u.delete,
          (c = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .video_data.video_id) == null
            ? void 0
            : c.delete,
          (d = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .video_data.image_url) == null
            ? void 0
            : d.delete,
        )(e),
        f = U(e),
        g =
          ((m = _.creative) == null || (m = m.degrees_of_freedom_spec) == null
            ? void 0
            : m.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW",
        h = n && !g && !r("justknobx")._("8914"),
        y = n && !g && r("justknobx")._("729"),
        C = n && g && !r("justknobx")._("8914"),
        b = function (n) {
          return r("AdsAdgroupSemanticFields").pageWelcomeMessage.get(t, n);
        },
        v = r("justknobx")._("9137")
          ? o("AdsPWMFormatChange").readFormatChangeChecked(i.id, 1, _, b, t)
          : b(_),
        S = q(_),
        R = S.appDestination,
        L = S.ctaType,
        E = S.linkCaption,
        k = S.linkValue;
      if (f) {
        var I;
        _ = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.delete(_);
        var T = (I = p.videos) != null ? I : [];
        ((_ = o("AdsMutators").chain(
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.video_data.video_id.set(T[0].video_id),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.video_data.image_url.set(T[0].image_url),
          r("AdsAdgroupRecordAccessors").creative.object_type.set(
            r("ApiAdObjectTypes").VIDEO,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.video_data.video_thumbnail_id.set(
            T[0].thumbnail_id,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.video_data.video_thumbnail_source.set(
            T[0].thumbnail_source,
          ),
          r("AdsAdgroupRecordAccessors").creative.thumbnail_url.set(
            T[0].image_url,
          ),
        )(_)),
          (_ = V(_, !1, g, !h, C)));
      } else {
        var D;
        _ = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.video_data.delete(_);
        var x = (D = p.images) != null ? D : [];
        if (x.length > 0) {
          var $ = r("isTruthy")(x[0].hash);
          ((_ = $
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.image_hash.set(
                r("immutable").fromJS(x[0].hash),
              )(_)
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.picture.set(
                r("immutable").fromJS(x[0].url),
              )(_)),
            x[0].image_crops != null &&
              (_ = r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.image_crops.set(
                r("immutable").fromJS(x[0].image_crops),
              )(_)));
        }
        ((_ = r("AdsAdgroupRecordAccessors").creative.object_type.set(
          r("ApiAdObjectTypes").SHARE,
        )(_)),
          (_ = V(_, !0, g, !h, C)));
      }
      if (
        (g && z() && (_ = Q(e, _)),
        h &&
          ((_ = B(e, _)),
          o("SEFunnelLogger").logConsentDivergenceCheck(
            _.id,
            _,
            "cag_dof_toggle",
          )),
        v != null)
      )
        if (f) {
          var P = function (t) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.video_data.page_welcome_message.set(v)(
              t,
            );
          };
          _ = r("justknobx")._("9137")
            ? o("AdsPWMFormatChange").writeFormatChangeChecked(
                i.id,
                2,
                _,
                P,
                v,
                "video",
              )
            : P(_);
        } else {
          var w = function (t) {
            return r(
              "AdsAdgroupRecordAccessors",
            ).creative.object_story_spec.link_data.page_welcome_message.set(v)(
              t,
            );
          };
          _ = r("justknobx")._("9137")
            ? o("AdsPWMFormatChange").writeFormatChangeChecked(
                i.id,
                3,
                _,
                w,
                v,
                "link",
              )
            : w(_);
        }
      if (((_ = M(_, t, L, k, E, R)), (_ = N(_, t)), y)) {
        var A = F(e, _, f, h);
        !r("immutable").is(A, _) &&
          o(
            "AdsAMFixCAGMediaEditOptoutExperiment",
          ).isAMFixCAGMediaEditOptoutTestArm() &&
          (_ = A);
      }
      return _;
    }
    function F(e, t, n, a) {
      var i = r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec,
        l = i.get(e),
        s = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.get(
          t,
        ),
        u = l == null ? i.delete(t) : i.set(l, t);
      if (n && i.get(u) != null) {
        var c,
          d = [
            (c = r("AdsAdgroupRecordAccessors")).creative
              .degrees_of_freedom_spec.creative_features_spec.image_enhancement,
            c.creative.degrees_of_freedom_spec.creative_features_spec
              .image_touchups,
            c.creative.degrees_of_freedom_spec.creative_features_spec
              .image_templates,
            c.creative.degrees_of_freedom_spec.creative_features_spec
              .image_uncrop,
          ];
        for (var m of d) m.get(u) != null && (u = m.delete(u));
      }
      s != null
        ? (u = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.set(
            s,
            u,
          ))
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.get(
            u,
          ) != null &&
          (u = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.delete(
            u,
          ));
      var p = r("AdsAdgroupRecordAccessors").creative
          .format_transformation_spec,
        _ = p.get(e);
      ((u = _ == null ? p.delete(u) : p.set(_, u)),
        a ||
          (u = o("AdsAdgroupFormatTransformationMutators").syncFTSFromCFS(u)));
      var f = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        g = f.audios.get(e);
      if (g != null) u = f.audios.set(g, u);
      else if (f.audios.get(u) != null) {
        u = f.audios.delete(u);
        var h = f.get(u);
        h != null && h.equals(h.clear()) && (u = f.delete(u));
      }
      return u;
    }
    function O(e, t) {
      var n = r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.site_links_data_consented.get(e),
        a = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.get(
          e,
        );
      return o("AdsMutators").chain(
        n == null
          ? r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
              .site_links_data_consented.delete
          : r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.site_links_data_consented.set(n),
        a == null
          ? r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec
              .creative_features_spec.site_extensions.delete
          : r(
              "AdsAdgroupRecordAccessors",
            ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.set(
              a,
            ),
      )(t);
    }
    function B(e, t) {
      var n = O(e, t),
        o = r("AdsAdgroupRecordAccessors").creative.format_transformation_spec,
        a = o.get(e),
        i = o.get(n);
      if (a == null || i == null) return n;
      var l = r("AdCreativeFormatTransformationDataSourceType").NONE,
        s = r("AdCreativeFormatTransformationDataSourceType").SITE_LINKS,
        u = function (t) {
          var e = t.get("data_source");
          return e instanceof r("immutable").List
            ? e.toArray().map(function (e) {
                return String(e);
              })
            : Array.isArray(e)
              ? e.map(function (e) {
                  return String(e);
                })
              : [];
        },
        c = new Map();
      a.forEach(function (e) {
        var t,
          n = e.get("format");
        c.set(n, [].concat((t = c.get(n)) != null ? t : [], [e]));
      });
      var d = new Map();
      return o.set(
        i.map(function (e) {
          var t,
            n,
            o = e.get("format"),
            a = (t = d.get(o)) != null ? t : 0;
          d.set(o, a + 1);
          var i = (n = c.get(o)) == null ? void 0 : n[a];
          if (i == null) return e;
          var m = u(i),
            p = u(e),
            _ = m.includes(s);
          if (_ === p.includes(s)) return e;
          var f = p.filter(function (e) {
              return e !== s && e !== l;
            }),
            g = _
              ? [].concat(
                  m.filter(function (e) {
                    return e === s || f.includes(e);
                  }),
                  f.filter(function (e) {
                    return !m.includes(e);
                  }),
                )
              : f;
          return e.set(
            "data_source",
            r("immutable").List(g.length > 0 ? g : [l]),
          );
        }),
      )(n);
    }
    function W(e) {
      var t = e,
        n = ["carousel", "da_collection", "single_media"];
      return (
        n.forEach(function (e) {
          t = o(
            "AdsAdgroupFormatTransformationMutators",
          ).adsAdgroupFormatTransformationDataSourceOptInMutator(
            t,
            e,
            "catalog",
          );
        }),
        t
      );
    }
    function q(e) {
      var t = null,
        n = null,
        o = null,
        a = null;
      if (
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.link_data.call_to_action.type.get(e) !=
        null
      ) {
        var i;
        ((t = (i = r(
          "AdsAdgroupRecordAccessors",
        )).creative.object_story_spec.link_data.call_to_action.type.get(e)),
          (n = i.creative.object_story_spec.link_data.link.get(e)),
          (o = i.creative.object_story_spec.link_data.caption.get(e)),
          (a =
            i.creative.object_story_spec.link_data.call_to_action.value.app_destination.get(
              e,
            )));
      } else {
        var i;
        ((t = (i = r(
          "AdsAdgroupRecordAccessors",
        )).creative.object_story_spec.video_data.call_to_action.type.get(e)),
          (n =
            i.creative.object_story_spec.video_data.call_to_action.value.link.get(
              e,
            )),
          (o =
            i.creative.object_story_spec.video_data.call_to_action.value.link_caption.get(
              e,
            )),
          (a =
            i.creative.object_story_spec.video_data.call_to_action.value.app_destination.get(
              e,
            )));
      }
      return { ctaType: t, linkValue: n, linkCaption: o, appDestination: a };
    }
    function U(e) {
      var t,
        n,
        r = s(e, 0),
        o = (t = r == null ? void 0 : r.images) != null ? t : [],
        a = (n = r == null ? void 0 : r.videos) != null ? n : [];
      return o.length === 0 && a.length > 0;
    }
    function V(e, t, n, r, a) {
      (r === void 0 && (r = !0), a === void 0 && (a = !1));
      var i = e;
      return (
        (i = Y(i, n)),
        (i = t ? te(i, n, a) : ne(i, n, a)),
        r &&
          o("SEFunnelLogger").logConsentDivergenceCheck(
            i.id,
            i,
            "cag_dof_toggle",
          ),
        i
      );
    }
    var H = ["creative", "degrees_of_freedom_spec", "creative_features_spec"],
      G = [
        "standard_enhancements",
        "image_touchups",
        "image_templates",
        "image_uncrop",
        "inline_comment",
        "text_optimizations",
        "video_auto_crop",
        "product_browsing",
      ];
    function z() {
      return r("gkx")("29119");
    }
    function j(e, t) {
      var n = V(e, t, !0);
      return z() ? Q(e, n) : n;
    }
    function K(e, t) {
      G.forEach(function (n) {
        return o("AdsGovernedDefaultWriteMarks").markGovernedUserWrite(n, e, t);
      });
    }
    function Q(e, t) {
      return G.reduce(function (t, n) {
        var r = [].concat(H, [n]),
          a = e.getIn(r),
          i = t.getIn(r);
        if (i == null || i === a) return t;
        var l = e.getIn([].concat(r, ["action_metadata", "type"])),
          s = o(
            "AdsCreativeEnrollmentDefaultOnUtils",
          ).GOVERNED_AUTOMATIC_ACTION_TYPES.has(l);
        if (
          (s && e.getIn([].concat(r, ["enroll_status"])) === "OPT_IN") ||
          (l != null && !s) ||
          o(
            "AdsCreativeEnrollmentDefaultOnStoreUtils",
          ).isCreativeEnrollmentDefaultOnVetoedForSelectedAccount(n)
        )
          return a == null ? t.deleteIn(r) : t.setIn(r, a);
        var u = t.setIn([].concat(r, ["action_metadata", "type"]), "DEFAULT");
        return (
          o("AdsGovernedDefaultWriteMarks").markGovernedDefaultWrite(n, e, u),
          u
        );
      }, t);
    }
    function X(e) {
      return o(
        "AdsAdgroupCreativeAssetGroupsSpecOriginMutators",
      ).hasSpecificOrigin(e, "creative_asset_groups")
        ? o("AdsMutators").chain(
            r("AdsAdgroupRecordAccessors").creative_asset_groups_spec.groups
              .delete,
            o("AdsAdgroupCreativeAssetGroupsSpecOriginMutators")
              .deleteAllOrigins,
          )(e)
        : e;
    }
    function Y(e, t) {
      var n =
          t &&
          !o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(
            "audio",
          )
            ? r("immutable").Map({ type: "random" })
            : r("immutable").Map({ type: "opted_out" }),
        a = r("immutable").fromJS([n]);
      return r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.audios.set(
        a,
        e,
      );
    }
    function J(e, t) {
      var n,
        a = (n = r(
          "AdsAdgroupRecordAccessors",
        )).creative.asset_feed_spec.call_to_actions.get(t);
      return o("AdsMutators").chain(
        n.creative.asset_feed_spec.call_to_actions.set(a),
        n.creative.asset_feed_spec.additional_data.is_click_to_message.set(!0),
        n.creative.asset_feed_spec.optimization_type.set(
          r("ApiDynamicCreativeOptimizationTypes").DOF_MESSAGING_DESTINATION,
        ),
      )(e);
    }
    function Z(e, t, n) {
      return e &&
        (o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(t) ||
          (t === "image_uncrop" &&
            o(
              "AdsCreativeEnrollmentDefaultOnStoreUtils",
            ).isCreativeEnrollmentDefaultOnVetoedForSelectedAccount(
              "image_uncrop",
            )))
        ? []
        : n(e ? "OPT_IN" : "OPT_OUT");
    }
    function ee(e, t) {
      return (
        e && o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(t)
      );
    }
    function te(e, t, n) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d = "MANUAL",
        m =
          (a = e.creative) == null ||
          (a = a.degrees_of_freedom_spec) == null ||
          (a = a.creative_features_spec) == null
            ? void 0
            : a.site_extensions,
        p = o("AdsMutators").chain.apply(
          o("AdsMutators"),
          [
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.degrees_of_freedom_spec.degrees_of_freedom_type.set(
              t ? "USER_ENROLLED_AUTOFLOW" : "DISABLED",
            ),
          ].concat(
            Z(t, "standard_enhancements", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "image_enhancement", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_enhancement.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_enhancement.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "image_touchups", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_touchups.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_touchups.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "image_templates", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_templates.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_templates.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "advantage_plus_creative", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.advantage_plus_creative.enroll_status.set(
                  e,
                ),
              ];
            }),
            Z(t, "image_uncrop", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_uncrop.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.image_uncrop.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "inline_comment", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.inline_comment.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.inline_comment.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "text_optimizations", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.text_optimizations.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.text_optimizations.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "product_extensions", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "site_extensions", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            o("AdsAPlusCSCJUtils").passNativeCommerceExperienceNonCTAGK() &&
              o("ProductBrowsingAdsUtils").getProductBrowsingDisabledReason(
                (i =
                  (l =
                    (s = e.creative) == null ||
                    (s = s.creative_sourcing_spec) == null
                      ? void 0
                      : s.associated_product_set_id) != null
                    ? l
                    : (u = e.creative) == null
                      ? void 0
                      : u.product_set_id) != null
                  ? i
                  : null,
              ) == null
              ? Z(t, "product_browsing", function (e) {
                  return [
                    r(
                      "AdsAdgroupRecordAccessors",
                    ).creative.degrees_of_freedom_spec.creative_features_spec.product_browsing.enroll_status.set(
                      e,
                    ),
                    r(
                      "AdsAdgroupRecordAccessors",
                    ).creative.degrees_of_freedom_spec.creative_features_spec.product_browsing.action_metadata.type.set(
                      d,
                    ),
                  ];
                })
              : [],
            ee(t, "site_extensions")
              ? []
              : [
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.enroll_status.set(
                    t ? "OPT_IN" : "OPT_OUT",
                  ),
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.action_metadata.type.set(
                    d,
                  ),
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.scope.set(
                    "DATA_CONSENT_INELIGIBLE",
                  ),
                ],
          ),
        )(e),
        _ =
          (c = p.creative) == null ||
          (c = c.degrees_of_freedom_spec) == null ||
          (c = c.creative_features_spec) == null
            ? void 0
            : c.site_extensions;
      return (
        r("gkx")("3442") &&
          t &&
          (m == null ? void 0 : m.enroll_status) === "OPT_IN" &&
          (_ == null ? void 0 : _.enroll_status) !== "OPT_IN" &&
          (p = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.set(
            m,
            p,
          )),
        n && (p = O(e, p)),
        o("AdsAdgroupFormatTransformationMutators").syncFTSFromCFS(p)
      );
    }
    function ne(e, t, n) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d = "MANUAL",
        m =
          (a = e.creative) == null ||
          (a = a.degrees_of_freedom_spec) == null ||
          (a = a.creative_features_spec) == null
            ? void 0
            : a.site_extensions,
        p = o("AdsMutators").chain.apply(
          o("AdsMutators"),
          [
            r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec
              .delete,
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.degrees_of_freedom_spec.degrees_of_freedom_type.set(
              t ? "USER_ENROLLED_AUTOFLOW" : "DISABLED",
            ),
          ].concat(
            Z(t, "standard_enhancements", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "advantage_plus_creative", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.advantage_plus_creative.enroll_status.set(
                  e,
                ),
              ];
            }),
            Z(t, "inline_comment", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.inline_comment.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.inline_comment.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "text_optimizations", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.text_optimizations.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.text_optimizations.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "video_auto_crop", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.video_auto_crop.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.video_auto_crop.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "product_extensions", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            Z(t, "site_extensions", function (e) {
              return [
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.enroll_status.set(
                  e,
                ),
                r(
                  "AdsAdgroupRecordAccessors",
                ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.action_metadata.type.set(
                  d,
                ),
              ];
            }),
            o("AdsAPlusCSCJUtils").passNativeCommerceExperienceNonCTAGK() &&
              o("ProductBrowsingAdsUtils").getProductBrowsingDisabledReason(
                (i =
                  (l =
                    (s = e.creative) == null ||
                    (s = s.creative_sourcing_spec) == null
                      ? void 0
                      : s.associated_product_set_id) != null
                    ? l
                    : (u = e.creative) == null
                      ? void 0
                      : u.product_set_id) != null
                  ? i
                  : null,
              ) == null
              ? Z(t, "product_browsing", function (e) {
                  return [
                    r(
                      "AdsAdgroupRecordAccessors",
                    ).creative.degrees_of_freedom_spec.creative_features_spec.product_browsing.enroll_status.set(
                      e,
                    ),
                    r(
                      "AdsAdgroupRecordAccessors",
                    ).creative.degrees_of_freedom_spec.creative_features_spec.product_browsing.action_metadata.type.set(
                      d,
                    ),
                  ];
                })
              : [],
            ee(t, "site_extensions")
              ? []
              : [
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.enroll_status.set(
                    t ? "OPT_IN" : "OPT_OUT",
                  ),
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.action_metadata.type.set(
                    d,
                  ),
                  r(
                    "AdsAdgroupRecordAccessors",
                  ).creative.creative_sourcing_spec.site_links_data_consented.scope.set(
                    "DATA_CONSENT_INELIGIBLE",
                  ),
                ],
          ),
        )(e),
        _ =
          (c = p.creative) == null ||
          (c = c.degrees_of_freedom_spec) == null ||
          (c = c.creative_features_spec) == null
            ? void 0
            : c.site_extensions;
      return (
        r("gkx")("3442") &&
          t &&
          (m == null ? void 0 : m.enroll_status) === "OPT_IN" &&
          (_ == null ? void 0 : _.enroll_status) !== "OPT_IN" &&
          (p = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.set(
            m,
            p,
          )),
        n && (p = O(e, p)),
        o("AdsAdgroupFormatTransformationMutators").syncFTSFromCFS(p)
      );
    }
    function re(e, t, a) {
      var i = r("gkx")("9636")
        ? r("nullthrows")(n("cr:21326")).planKeptInstagramAccountMove(
            e,
            t,
            a != null ? a : void 0,
          )
        : null;
      return {
        move: i,
        v1:
          i != null
            ? i.v1
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.instagram_actor_id.get(e),
        v2:
          i != null
            ? i.v2
            : o("AdsInstagramActorIDUtils").getInstagramUserID(e),
      };
    }
    function oe(e, t, n, a, i, l, s, u, c) {
      s === void 0 && (s = !1);
      var d = re(n, l, c),
        m = d.move,
        p = d.v1,
        _ = d.v2,
        f = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.page_id.get(n),
        g = r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.message_extensions.get(n),
        h = o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.delete,
          o(
            "AdsIGIDv2MigrationAccessors",
          ).IGIDV2MigrationAccessors.creative.object_story_spec.instagram_user_id.set(
            p,
            _,
          ),
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.page_id.set(
            f,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.type.set(a),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.link.set(i),
          r("AdsAdgroupRecordAccessors").creative.object_type.set(
            r("ApiAdObjectTypes").SHARE,
          ),
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete,
          r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec
            .delete,
          r("AdsAdgroupRecordAccessors").creative.product_set_id.delete,
          r("AdsAdgroupRecordAccessors").creative.text_type.set("RAW_TEXT"),
          r("AdsAdgroupRecordAccessors").creative.recommender_settings.delete,
          r("AdsAdgroupRecordAccessors").creative.interactive_components_spec
            .delete,
          r("AdsAdgroupRecordAccessors").creative.portrait_customizations
            .delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_height.delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_url.delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_width.delete,
          r("AdsAdgroupRecordAccessors").creative.media_type.delete,
          r("AdsAdgroupRecordAccessors").creative.template_url_spec.delete,
          r("AdsAdgroupRecordAccessors").metadata.carousel_style.set(
            "not_carousel",
          ),
        )(n),
        y = e.objective,
        C = o("AdsAPICampaignRecordUtils").getPromotedObjectType(y, t);
      if (s === !0 && C === r("AdsPromotedObjectTypes").PIXEL) {
        var b = o(
            "AdsWebsiteExtensionTypeUtils",
          ).getSelectedMessageExtensiontype(n),
          v = o(
            "WebToXFlexibleFormatGating",
          ).shouldEnableWebToWhatsAppFlexibleFormat(!1),
          S = o("WebToXFeatureGating").enableWebToM(e, t, n, !0),
          R = o("WebToIGDPageStoreUtils").enableWebToIGDWithStorePage(
            e,
            t,
            n,
            !0,
          );
        ((v && b === "whatsapp") ||
          (S && b === "messenger") ||
          (R && b === "instagram_message")) &&
          (h = o("AdsMutators").chain(
            r(
              "AdsAdgroupRecordAccessors",
            ).creative.asset_feed_spec.message_extensions.set(g),
          )(h));
      }
      var L = u !== !1 && r("isTruthy")(l) && r("gkx")("1226") ? A(n, l) : h;
      return m != null ? m.write(L) : L;
    }
    function ae(e, t, n, a, l, s) {
      var u,
        c,
        d,
        m,
        p = re(e, l, s),
        _ = p.move,
        f = p.v1,
        g = p.v2,
        h = r(
          "AdsAdgroupRecordAccessors",
        ).creative.object_story_spec.page_id.get(e),
        y =
          (u = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.type.get(e)) !=
          null
            ? u
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.type.get(
                e,
              ),
        C =
          (c = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.link.get(
            e,
          )) != null
            ? c
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.value.link.get(
                e,
              ),
        b =
          (d = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_link.get(
            e,
          )) != null
            ? d
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.value.app_link.get(
                e,
              ),
        v =
          (m = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_destination.get(
            e,
          )) != null
            ? m
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.value.app_destination.get(
                e,
              ),
        S = function (t) {
          var e;
          return (e = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.page_welcome_message.get(t)) !=
            null
            ? e
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.page_welcome_message.get(
                t,
              );
        },
        R = r("justknobx")._("9137")
          ? o("AdsPWMFormatChange").readFormatChangeChecked(i.id, 4, e, S, [
              "link",
              "video",
            ])
          : S(e),
        L = o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.delete,
          o(
            "AdsIGIDv2MigrationAccessors",
          ).IGIDV2MigrationAccessors.creative.object_story_spec.instagram_user_id.set(
            f,
            g,
          ),
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.page_id.set(
            h,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.type.set(y),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_destination.set(
            v,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_link.set(
            b,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.link.set(
            C,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.type.set(t),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.link.set(a),
          function (e) {
            var t = function (t) {
              return r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.page_welcome_message.set(
                R,
                t,
              );
            };
            return r("justknobx")._("9137")
              ? o("AdsPWMFormatChange").writeFormatChangeChecked(
                  i.id,
                  5,
                  e,
                  t,
                  R,
                  "link",
                )
              : t(e);
          },
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.name.set(n),
          r("AdsAdgroupRecordAccessors").creative.object_type.set(
            r("ApiAdObjectTypes").SHARE,
          ),
          r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec
            .delete,
          r("AdsAdgroupRecordAccessors").creative.product_set_id.delete,
          r("AdsAdgroupRecordAccessors").creative.text_type.set("RAW_TEXT"),
          r("AdsAdgroupRecordAccessors").creative.recommender_settings.delete,
          r("AdsAdgroupRecordAccessors").creative.interactive_components_spec
            .delete,
          r("AdsAdgroupRecordAccessors").creative.portrait_customizations
            .delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_height.delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_url.delete,
          r("AdsAdgroupRecordAccessors").creative.thumbnail_width.delete,
          r("AdsAdgroupRecordAccessors").creative.media_type.delete,
          r("AdsAdgroupRecordAccessors").creative.template_url_spec.delete,
          r("AdsAdgroupRecordAccessors").metadata.carousel_style.set(
            "not_carousel",
          ),
        )(e),
        E = r("isTruthy")(l) && r("gkx")("1226") ? A(e, l) : L;
      return _ != null ? _.write(E) : E;
    }
    function ie(e, t, n, a, i) {
      var l,
        s = re(e, a, i),
        u = s.move,
        c = s.v1,
        d = s.v2,
        m = (l = r(
          "AdsAdgroupRecordAccessors",
        )).creative.object_story_spec.page_id.get(e),
        p = o("AdsMutators").chain(
          l.creative.object_story_spec.delete,
          o(
            "AdsIGIDv2MigrationAccessors",
          ).IGIDV2MigrationAccessors.creative.object_story_spec.instagram_user_id.set(
            c,
            d,
          ),
          l.creative.object_story_spec.page_id.set(m),
          l.creative.object_story_spec.link_data.call_to_action.type.set(t),
          l.creative.object_story_spec.link_data.link.set(n),
          l.creative.object_type.set(r("ApiAdObjectTypes").SHARE),
          l.creative.asset_feed_spec.delete,
          l.creative.degrees_of_freedom_spec.delete,
          l.creative.degrees_of_freedom_spec.degrees_of_freedom_type.set(
            "USER_ENROLLED_NON_DCO",
          ),
          l.creative.degrees_of_freedom_spec.text_transformation_types.set(
            r("immutable").List(["TEXT_LIQUIDITY"]),
          ),
          l.creative.product_set_id.delete,
          l.creative.text_type.set("RAW_TEXT"),
          l.creative.recommender_settings.delete,
          l.creative.interactive_components_spec.delete,
          l.creative.portrait_customizations.delete,
          l.creative.thumbnail_height.delete,
          l.creative.thumbnail_url.delete,
          l.creative.thumbnail_width.delete,
          l.creative.media_type.delete,
          l.creative.template_url_spec.delete,
          l.metadata.carousel_style.set("not_carousel"),
        )(e),
        _ = r("isTruthy")(a) && r("gkx")("1226") ? A(p, a) : p;
      return u != null ? u.write(_) : _;
    }
    function le(e, t, n) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d,
        m =
          n === r("AdsPromotedObjectTypes").WHATSAPP ||
          n === r("AdsPromotedObjectTypes").MESSENGER ||
          n === r("AdsPromotedObjectTypes").INSTAGRAM,
        p =
          (a = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.video_data.call_to_action.type.get(e)) !=
          null
            ? a
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.link_data.call_to_action.type.get(e),
        _ =
          (i = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.link.get(
            e,
          )) != null
            ? i
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.value.link.get(
                e,
              ),
        f =
          (l = r(
            "AdsAdgroupRecordAccessors",
          ).creative.object_story_spec.link_data.call_to_action.value.app_link.get(
            e,
          )) != null
            ? l
            : r(
                "AdsAdgroupRecordAccessors",
              ).creative.object_story_spec.video_data.call_to_action.value.app_link.get(
                e,
              ),
        g = e;
      if (
        ((g = o("AdsMutators").chain(
          (s = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.image_hash) == null
            ? void 0
            : s.delete,
          (u = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.picture) == null
            ? void 0
            : u.delete,
          (c = r("AdsAdgroupRecordAccessors").creative.object_story_spec
            .link_data.image_crops) == null
            ? void 0
            : c.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.video_data
            .delete,
          r("AdsAdgroupRecordAccessors").creative.object_type.set(
            r("ApiAdObjectTypes").SHARE,
          ),
          r("AdsAdgroupRecordAccessors").creative.thumbnail_url.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .call_to_action.type.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .call_to_action.value.app_link.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .link.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .caption.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .phone_data_id.delete,
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.titles.delete,
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.bodies.delete,
          r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.descriptions
            .delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .name.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .message.delete,
          r("AdsAdgroupRecordAccessors").creative.object_story_spec.link_data
            .description.delete,
        )(g)),
        m)
      ) {
        var h;
        return o("AdsMutators").chain(
          (h = r(
            "AdsAdgroupRecordAccessors",
          )).creative.object_story_spec.link_data.call_to_action.type.set(p),
          h.creative.object_story_spec.link_data.call_to_action.value.app_destination.set(
            o("AdsUEditorCTXDestinationUtils").adPromotedObjectTypeToString(n),
          ),
          h.creative.object_story_spec.link_data.call_to_action.value.app_link.set(
            f,
          ),
          h.creative.object_story_spec.link_data.call_to_action.value.link.set(
            _,
          ),
          h.creative.object_story_spec.link_data.link.set(
            o(
              "AdsUEditorCTXFlexibleFormatUtils",
            ).getDefaultLinkForPromotedObjectType(n),
          ),
        )(g);
      }
      var y =
        (d = r("adsCallToActionGetDefaultCallToActionType")(t, n)) != null
          ? d
          : r("gkx")("14839")
            ? "SEE_DETAILS"
            : "LEARN_MORE";
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.object_story_spec.link_data.call_to_action.type.set(y)(g);
    }
    function se(e, t) {
      var n,
        r = s(e, t);
      if (r == null) return e;
      var o = (n = r.call_to_action) != null ? n : {},
        a = { type: o.type };
      return u(e, t, a, "call_to_action");
    }
    function ue(e) {
      var t,
        n =
          (t = e.creative_asset_groups_spec) == null || (t = t.toJS()) == null
            ? void 0
            : t.groups;
      if (n == null) return e;
      for (var r = e, o = 0; o < n.length; o++) r = se(r, o);
      return r;
    }
    function ce(e) {
      if (e == null) return !1;
      var t = e.groups;
      if (t == null) return !1;
      var n = t instanceof r("immutable").List ? t.toArray() : t;
      return n.some(function (e) {
        var t =
          e instanceof r("immutable").Map
            ? e.get("group_uuid")
            : e == null
              ? void 0
              : e.group_uuid;
        return t != null && t !== "";
      });
    }
    ((l.getCagGroupAtIndex = s),
      (l.setSpecsInCagGroup = u),
      (l.getCagPostsAtIndex = c),
      (l.getCagPostByIdentity = d),
      (l.setCagPostFieldsByIdentityKey = m),
      (l.getPrimaryPostIdentity = p),
      (l.getCustomizationsForSelectedPosts = _),
      (l.deleteSpecsInCagGroup = f),
      (l.setNewGroupSpec = g),
      (l.setNewGroupSpecAtStart = h),
      (l.setTextSpecWithTypeAtIndex = y),
      (l.setGroupTypeforCagGroup = C),
      (l.removeImagesFromCagGroup = b),
      (l.removeTextSpecWithTypeAtIndex = v),
      (l.setImageCropAtIndex = S),
      (l.setVideoThumbnailInfoAtIndex = R),
      (l.setVideoAtIndex = L),
      (l.removeSpecAtIndex = E),
      (l.setCagCallToActionValueByValueType = k),
      (l.setCagCallToActionValueByValueTypeForAllGroups = I),
      (l.setCagCallToActionType = T),
      (l.setCagMessageExtension = D),
      (l.setDefaultCagCallToActionTypeAtIndex = x),
      (l.updateMediaSpecToCreativeSpec = A),
      (l.updateFormatSpecBasedOnCreativeSpec = W),
      (l.setDOFToggleSpecForCag = V),
      (l.setDefaultDOFToggleSpecForCag = j),
      (l.markDOFToggleChoices = K),
      (l.maybeRemoveCagSpec = X),
      (l.setDefaultCreativeSettingForASCAndBAU = oe),
      (l.setDefaultCreativeSettingForCTX = ae),
      (l.setDefaultCreativeSettingForAppPromotion = ie),
      (l.cleanupCreativeDoubleWrittenFields = le),
      (l.cleanUpCagCallToActionValueForAllGroups = ue),
      (l.doesCagHaveGroupUuid = ce));
  },
  98,
);
