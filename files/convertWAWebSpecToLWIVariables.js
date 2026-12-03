__d(
  "convertWAWebSpecToLWIVariables",
  [
    "TWAWebBizAdCreationSpec",
    "WAWebBizAdCreationConsts",
    "WAWebBizAdCreationEUCountryUtils",
    "WAWebBizAdCreationUnknownAgeOptIn",
    "WAWebBizNativeAdsGatingUtils",
    "serializeWAWebBizAdTargetingSpec",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["picture"],
      s = ["picture"],
      u = ["image_url"];
    function c(e, t, n, r) {
      var o = d(e),
        a = { creation_spec: o, flow_id: t, page_id: n, product: r },
        i = { input: a };
      return i;
    }
    function d(e) {
      var t = m(e.adgroupSpecs, e.selectedAdgroupID),
        n = {
          adgroup_specs: t,
          ads_lwi_goal: o("WAWebBizAdCreationConsts").WA_WEB_ADS_LWI_GOAL,
          audience_option: e.audienceData.audienceOption,
          budget: e.budgetData.budget,
          budget_type: "DAILY_BUDGET",
          currency: e.adAccountData.currency,
          dsa_beneficiary: e.dsaData.dsaBeneficiary,
          dsa_payor: e.dsaData.dsaPayor,
          duration_in_days: e.durationData.durationInDays,
          legacy_ad_account_id: e.adAccountData.legacyAccountID,
          messenger_welcome_message: {
            greeting: "Hi! Please let us know how we can help you.",
            icebreakers: [],
            icebreakers_enabled: !1,
            prefill: "Hello! Can I get more info on this?",
            prefill_enabled: !0,
            prefill_message_edited: !1,
          },
          objective: o("WAWebBizAdCreationEUCountryUtils").getAdObjective(
            e.audienceData.targetSpec,
          ),
          placement_spec: {
            publisher_platforms: e.placementData.selectedPublisherPlatforms,
          },
          run_continuously: o(
            "WAWebBizNativeAdsGatingUtils",
          ).sendRunContinuouslyEnabled()
            ? e.durationData.durationInDays ===
              o("TWAWebBizAdCreationSpec").CONTINUOUS_DURATION
            : null,
          saved_audience_id:
            e.audienceData.audienceOption === "SAVED_AUDIENCE"
              ? e.audienceData.audienceID
              : null,
          targeting_spec_string: r("serializeWAWebBizAdTargetingSpec")(
            o("WAWebBizAdCreationUnknownAgeOptIn").applyUnknownAgeOptIn(
              e.audienceData.targetSpec,
              e.audienceData.audienceOption,
              e.placementData.selectedPublisherPlatforms,
              e.placementData.isWhatsAppOffered,
            ),
          ),
        };
      return n;
    }
    function m(e, t) {
      var n = e[t];
      if (n == null) return [];
      var r =
          n.assetFeedSpecPlus != null
            ? p(n.assetFeedSpecPlus, n.creative)
            : n.creative,
        o = r == null ? void 0 : r.degrees_of_freedom_spec,
        a = {
          creative_features_spec: o == null ? void 0 : o.creative_features_spec,
          degrees_of_freedom_type: "USER_ENROLLED_LWI_ACO",
          image_transformation_types:
            o == null ? void 0 : o.image_transformation_types,
          stories_transformation_types:
            o == null ? void 0 : o.stories_transformation_types,
          text_transformation_types:
            o == null ? void 0 : o.text_transformation_types,
        },
        i = h(r),
        l =
          i != null
            ? babelHelpers.extends({}, i, { degrees_of_freedom_spec: a })
            : null,
        s = { creative: l, id: n.id };
      return [s];
    }
    function p(e, t) {
      var n;
      if ((t == null ? void 0 : t.object_story_spec) == null) return t;
      var r = (n = e.ad_formats) == null ? void 0 : n[0],
        o = r === "SINGLE_IMAGE",
        a = r === "SINGLE_VIDEO",
        i = r === "CAROUSEL";
      if (!o && !a && !i) return t;
      var l =
          o || i
            ? babelHelpers.extends({}, t.object_story_spec.link_data, _(e))
            : null,
        s = a ? g(e) : void 0;
      return babelHelpers.extends({}, t, {
        object_story_spec: babelHelpers.extends({}, t.object_story_spec, {
          link_data: l != null ? l : void 0,
          video_data: s,
        }),
      });
    }
    function _(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l,
        s,
        u,
        c,
        d = e.bodies,
        m = e.call_to_actions,
        p = e.carousel_cards,
        _ = e.descriptions,
        g = e.images,
        h = e.link_urls,
        y = e.titles,
        C =
          m != null && m.length > 0
            ? { type: m[0].type, value: m[0].value }
            : void 0;
      if (
        ((t = e.ad_formats) == null ? void 0 : t[0]) === "CAROUSEL" &&
        p != null &&
        p.length > 0
      ) {
        var b, v;
        if (p.length === 1) {
          var S,
            R,
            L,
            E,
            k,
            I,
            T,
            D,
            x,
            $,
            P,
            N,
            M = p[0],
            w = ((S = M.videos) == null ? void 0 : S[0]) != null,
            A = w
              ? (R = M.videos) == null || (R = R[0]) == null
                ? void 0
                : R.thumbnail_hash
              : (L = M.images) == null || (L = L[0]) == null
                ? void 0
                : L.hash,
            F = w
              ? (E = M.videos) == null || (E = E[0]) == null
                ? void 0
                : E.thumbnail_url
              : (k = M.images) == null || (k = k[0]) == null
                ? void 0
                : k.url;
          return {
            call_to_action: C,
            child_attachments: void 0,
            description:
              (I = M.descriptions) == null || (I = I[0]) == null
                ? void 0
                : I.text,
            image_hash: A,
            link:
              (T =
                (D =
                  h == null || (x = h[0]) == null ? void 0 : x.website_url) !=
                null
                  ? D
                  : C == null || ($ = C.value) == null
                    ? void 0
                    : $.link) != null
                ? T
                : "",
            message: d == null || (P = d[0]) == null ? void 0 : P.text,
            name:
              (N = M.titles) == null || (N = N[0]) == null ? void 0 : N.text,
            picture: A == null ? F : void 0,
          };
        }
        return {
          call_to_action: C,
          child_attachments: p.map(function (e) {
            return f(e, C, h);
          }),
          link: h == null || (b = h[0]) == null ? void 0 : b.website_url,
          message: d == null || (v = d[0]) == null ? void 0 : v.text,
        };
      }
      var O = g == null || (n = g[0]) == null ? void 0 : n.hash,
        B = g == null || (r = g[0]) == null ? void 0 : r.url;
      return {
        call_to_action: C,
        child_attachments: void 0,
        description: _ == null || (o = _[0]) == null ? void 0 : o.text,
        image_hash: O,
        link:
          (a =
            (i = h == null || (l = h[0]) == null ? void 0 : l.website_url) !=
            null
              ? i
              : C == null || (s = C.value) == null
                ? void 0
                : s.link) != null
            ? a
            : "",
        message: d == null || (u = d[0]) == null ? void 0 : u.text,
        name: y == null || (c = y[0]) == null ? void 0 : c.text,
        picture: O == null ? B : void 0,
      };
    }
    function f(e, t, n) {
      var r, o, a, i, l, s, u, c;
      return {
        call_to_action: t,
        description:
          (r = e.descriptions) == null || (r = r[0]) == null ? void 0 : r.text,
        image_hash:
          ((o = e.videos) == null ? void 0 : o[0]) != null
            ? (a = e.videos) == null || (a = a[0]) == null
              ? void 0
              : a.thumbnail_hash
            : (i = e.images) == null || (i = i[0]) == null
              ? void 0
              : i.hash,
        link:
          (l = n == null || (s = n[0]) == null ? void 0 : s.website_url) != null
            ? l
            : "",
        name: (u = e.titles) == null || (u = u[0]) == null ? void 0 : u.text,
        picture: (function (t, n) {
          if (((t = e.videos) == null ? void 0 : t[0]) != null) {
            var r;
            if (
              ((r = e.videos[0]) == null ? void 0 : r.thumbnail_hash) == null
            ) {
              var o;
              return (o = e.videos[0]) == null ? void 0 : o.thumbnail_url;
            }
            return null;
          }
          if (
            ((n = e.images) == null || (n = n[0]) == null ? void 0 : n.hash) ==
            null
          ) {
            var a;
            return (a = e.images) == null || (a = a[0]) == null
              ? void 0
              : a.url;
          }
          return null;
        })(),
        video_id:
          (c = e.videos) == null || (c = c[0]) == null ? void 0 : c.video_id,
      };
    }
    function g(e) {
      var t,
        n,
        r,
        o,
        a,
        i = e.bodies,
        l = e.call_to_actions,
        s = e.titles,
        u = e.videos,
        c = u == null || (t = u[0]) == null ? void 0 : t.thumbnail_hash;
      return {
        call_to_action:
          l != null && l.length > 0
            ? { type: l[0].type, value: l[0].value }
            : void 0,
        image_hash: c,
        image_url:
          c == null
            ? u == null || (n = u[0]) == null
              ? void 0
              : n.thumbnail_url
            : null,
        message: i == null || (r = i[0]) == null ? void 0 : r.text,
        title: s == null || (o = s[0]) == null ? void 0 : o.text,
        video_id: u == null || (a = u[0]) == null ? void 0 : a.video_id,
        video_thumbnail_source: "GENERATED_DEFAULT",
      };
    }
    function h(t) {
      if (t == null) return null;
      var n = t.object_story_spec;
      if (n == null) return t;
      var r = n.link_data,
        o = n.video_data,
        a = r,
        i = o,
        l = !1;
      if (r != null) {
        var c, d, m;
        if (r.image_hash != null && r.picture != null) {
          var p = r.picture,
            _ = babelHelpers.objectWithoutPropertiesLoose(r, e);
          ((a = _), (l = !0));
        }
        var f = (c = r.call_to_action) == null ? void 0 : c.type,
          g =
            (d = r.call_to_action) == null || (d = d.value) == null
              ? void 0
              : d.link;
        if (
          (f === "WHATSAPP_MESSAGE" &&
            g != null &&
            ((m = a) == null ? void 0 : m.link) !== g &&
            ((a = babelHelpers.extends({}, a, { link: g })), (l = !0)),
          r.child_attachments != null && r.child_attachments.length > 0)
        ) {
          var h = r.child_attachments.map(function (e) {
            if (
              (e == null ? void 0 : e.image_hash) != null &&
              (e == null ? void 0 : e.picture) != null
            ) {
              var t = e.picture,
                n = babelHelpers.objectWithoutPropertiesLoose(e, s);
              return ((l = !0), n);
            }
            return e;
          });
          l && (a = babelHelpers.extends({}, a, { child_attachments: h }));
        }
      }
      if (
        (o == null ? void 0 : o.image_hash) != null &&
        (o == null ? void 0 : o.image_url) != null
      ) {
        var y = o.image_url,
          C = babelHelpers.objectWithoutPropertiesLoose(o, u);
        ((i = C), (l = !0));
      }
      return l
        ? babelHelpers.extends({}, t, {
            object_story_spec: babelHelpers.extends({}, n, {
              link_data: a,
              video_data: i,
            }),
          })
        : t;
    }
    l.default = c;
  },
  98,
);
