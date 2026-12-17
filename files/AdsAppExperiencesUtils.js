__d(
  "AdsAppExperiencesUtils",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAppExperiencesLoggerUtils",
    "AdsBuyingTypes",
    "AdsDynamicAdsUtils",
    "AdsNonEcommDlpLandingPagePreviewGating",
    "AdsRegulatedCategory",
    "AdsSensitiveVerticalUtils",
    "DateTime",
    "PERelevanceUtils",
    "appExperienceContainerSourceManifest",
    "getWebsiteMediaSpecHadData",
    "gkx",
    "immutable",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return !(
        e == null ||
        e.length === 0 ||
        e.includes(r("AdsRegulatedCategory").NONE)
      );
    }
    function s(e) {
      return e != null && e !== r("AdsBuyingTypes").AUCTION;
    }
    function u(t, n, o, a, i, l) {
      return !(
        (l && r("justknobx")._("5038")) ||
        s(n) ||
        e(t) ||
        a === !1 ||
        i === !1
      );
    }
    function c(e) {
      var t,
        n,
        o,
        a,
        i,
        l,
        s,
        u,
        c =
          e == null || (t = e.creative) == null ? void 0 : t.object_story_spec,
        d =
          (n =
            (o =
              (a = c == null || (i = c.link_data) == null ? void 0 : i.link) !=
              null
                ? a
                : c == null ||
                    (l = c.video_data) == null ||
                    (l = l.call_to_action) == null ||
                    (l = l.value) == null
                  ? void 0
                  : l.link) != null
              ? o
              : r("justknobx")._("7508")
                ? c == null || (s = c.template_data) == null
                  ? void 0
                  : s.link
                : null) != null
            ? n
            : e == null || (u = e.creative) == null
              ? void 0
              : u.link_url;
      return d != null && d !== "";
    }
    function d(e) {
      return e == null ? !1 : Array.isArray(e) ? e.length > 0 : e.size > 0;
    }
    function m(e) {
      return e != null && e !== "";
    }
    function p(e, t) {
      return e == null || typeof e != "object"
        ? null
        : e instanceof r("immutable").Map
          ? e.get(t)
          : e[t];
    }
    function _(e) {
      if (e == null) return !1;
      var t;
      if (Array.isArray(e)) t = e;
      else if (e instanceof r("immutable").List) t = e.toArray();
      else return !0;
      if (t.length === 0) return !1;
      var n = t.some(function (e) {
        return p(e, "is_checked") != null;
      });
      return n
        ? t.some(function (e) {
            return p(e, "is_checked") === !0;
          })
        : !0;
    }
    function f(e) {
      var t, n;
      return (
        ((t = o("PERelevanceUtils").getProductExtensionsSpec(
          e == null ||
            (n = e.creative) == null ||
            (n = n.creative_sourcing_spec) == null
            ? void 0
            : n.ad_extensions_relevancy_spec,
        )) == null
          ? void 0
          : t.virtual_pset_id) != null
      );
    }
    function g(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null
          ? void 0
          : t.associated_product_set_id) != null ||
        (j() && f(e))
      );
    }
    function h(e) {
      return {
        website_summaries: e.hasWebsiteSummary,
        website_media: e.hasWebsiteMedia || e.hasFeaturedOfferingMedia,
        website_screenshot: e.hasWebsiteScreenshot,
        website_form: e.hasWebsiteForm,
        app_info: e.hasAppInfoMedia || e.hasAppInfoOverview || e.hasAppReviews,
        app_reviews: e.hasAppReviews,
        products: e.hasProductSet,
      };
    }
    function y(e, t) {
      var n,
        o,
        a,
        i,
        l,
        s,
        u,
        p,
        _ =
          e == null || (n = e.creative) == null
            ? void 0
            : n.creative_sourcing_spec,
        f = _ == null ? void 0 : _.website_summary_spec,
        y = _ == null ? void 0 : _.website_media_spec,
        C = _ == null ? void 0 : _.featured_offering_spec,
        b = _ == null ? void 0 : _.app_info_spec,
        v = c(e);
      return h({
        hasAppInfoMedia:
          m(b == null || (o = b.media) == null ? void 0 : o.icon_image_url) ||
          d(b == null || (a = b.media) == null ? void 0 : a.screenshot_urls),
        hasAppInfoOverview:
          m(
            b == null || (i = b.app_information) == null ? void 0 : i.app_name,
          ) ||
          m(
            b == null || (l = b.app_information) == null
              ? void 0
              : l.app_author,
          ) ||
          m(
            b == null || (s = b.app_information) == null
              ? void 0
              : s.app_category,
          ),
        hasAppReviews:
          m(
            b == null || (u = b.ratings_and_reviews) == null
              ? void 0
              : u.star_reviews,
          ) ||
          m(
            b == null || (p = b.ratings_and_reviews) == null
              ? void 0
              : p.ratings,
          ),
        hasFeaturedOfferingMedia:
          (C == null ? void 0 : C.adex_had_data) === !0 ||
          d(C == null ? void 0 : C.media),
        hasProductSet: g(e),
        hasWebsiteForm: v && t,
        hasWebsiteMedia:
          r("getWebsiteMediaSpecHadData")(y) === !0 ||
          d(y == null ? void 0 : y.media),
        hasWebsiteScreenshot: v,
        hasWebsiteSummary:
          (f == null ? void 0 : f.is_summary_text_available) === !0 ||
          (f == null ? void 0 : f.is_selling_points_available) === !0 ||
          d(f == null ? void 0 : f.selling_points) ||
          m(f == null ? void 0 : f.summary_text),
      });
    }
    function C(e) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_LEADS ||
        e === r("AdsAPIObjectives").LEAD_GENERATION
      );
    }
    function b(e) {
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
        p,
        _ =
          e == null || (t = e.creative) == null
            ? void 0
            : t.creative_sourcing_spec,
        f = _ == null ? void 0 : _.app_info_spec,
        g = _ == null ? void 0 : _.website_summary_spec,
        h =
          d(g == null ? void 0 : g.selling_points) ||
          m(g == null ? void 0 : g.summary_text),
        y =
          m(f == null || (n = f.media) == null ? void 0 : n.icon_image_url) ||
          d(f == null || (r = f.media) == null ? void 0 : r.screenshot_urls) ||
          m(
            f == null || (o = f.app_information) == null ? void 0 : o.app_name,
          ) ||
          m(
            f == null || (a = f.app_information) == null
              ? void 0
              : a.app_author,
          ) ||
          m(
            f == null || (i = f.app_information) == null
              ? void 0
              : i.app_category,
          ) ||
          m(
            f == null || (l = f.ratings_and_reviews) == null
              ? void 0
              : l.star_reviews,
          ) ||
          m(
            f == null || (s = f.ratings_and_reviews) == null
              ? void 0
              : s.ratings,
          );
      return (
        (R(e) && h) ||
        (k(e) && y) ||
        (I(e) &&
          d(
            f == null || (u = f.ratings_and_reviews) == null
              ? void 0
              : u.top_reviews,
          )) ||
        (D(e) &&
          d(
            _ == null || (c = _.website_media_spec) == null ? void 0 : c.media,
          )) ||
        (x(e) &&
          d(
            _ == null || (p = _.featured_offering_spec) == null
              ? void 0
              : p.media,
          )) ||
        T(e)
      );
    }
    function v(e) {
      var t,
        n =
          e == null || (t = e.creative) == null
            ? void 0
            : t.app_experience_spec;
      return [
        n == null ? void 0 : n.ad_extensions,
        n == null ? void 0 : n.collection,
        n == null ? void 0 : n.details_to_ad_layout,
        n == null ? void 0 : n.reveal_details,
        n == null ? void 0 : n.show_spotlights,
      ].some(function (e) {
        return d(e == null ? void 0 : e.data_sources);
      });
    }
    function S(e, t, n) {
      var r = y(e, C(t == null ? void 0 : t.objective)),
        a = c(e),
        i =
          Y(!0) &&
          Object.values(r).some(function (e) {
            return e === !0;
          }),
        l = b(e) || a || v(e);
      if (!i && !l) return !1;
      var s = u(
        t == null ? void 0 : t.special_ad_categories,
        t == null ? void 0 : t.buying_type,
        e != null ? o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e) : !1,
        null,
        null,
        e != null && o("AdsDynamicAdsUtils").isDynamicAd(e),
      );
      return (
        n != null &&
          o("AdsAppExperiencesLoggerUtils").logAppExperiencesModalEligible(
            n,
            s,
            r,
            "precondition",
          ),
        s
      );
    }
    function R(e) {
      var t,
        n =
          e == null ||
          (t = e.creative) == null ||
          (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.website_summary_spec;
      if ((n == null ? void 0 : n.enroll_status) !== "OPT_IN") return !1;
      var r = n == null ? void 0 : n.subfeatures;
      return r == null
        ? !1
        : Array.isArray(r)
          ? r.some(function (e) {
              return (
                (e.feature_name === "selling_points" ||
                  e.feature_name === "reviews") &&
                e.enroll_status === "OPT_IN"
              );
            })
          : r.some(function (e) {
              return (
                (e.get("feature_name") === "selling_points" ||
                  e.get("feature_name") === "reviews") &&
                e.get("enroll_status") === "OPT_IN"
              );
            });
    }
    function L(e) {
      return (e == null ? void 0 : e.enroll_status) === "OPT_IN";
    }
    function E(e) {
      var t;
      return (
        (e == null || (t = e.ratings_and_reviews) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function k(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null ||
        (t = t.app_info_spec) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function I(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null ||
        (t = t.app_info_spec) == null ||
        (t = t.ratings_and_reviews) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function T(e) {
      var t;
      return (
        g(e) &&
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null ||
        (t = t.catalog) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function D(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null ||
        (t = t.website_media_spec) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function x(e) {
      var t;
      return (
        (e == null ||
        (t = e.creative) == null ||
        (t = t.creative_sourcing_spec) == null ||
        (t = t.featured_offering_spec) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function $(e) {
      var t,
        n,
        r,
        o =
          e == null || (t = e.creative) == null
            ? void 0
            : t.creative_sourcing_spec;
      return (
        (D(e) &&
          d(
            o == null || (n = o.website_media_spec) == null ? void 0 : n.media,
          )) ||
        (x(e) &&
          d(
            o == null || (r = o.featured_offering_spec) == null
              ? void 0
              : r.media,
          ))
      );
    }
    function P(e) {
      var t,
        n,
        r,
        o,
        a =
          (t = e.creative) == null ||
          (t = t.creative_sourcing_spec) == null ||
          (t = t.site_links_spec) == null
            ? void 0
            : t.toArray(),
        i =
          (n = e.creative) == null ||
          (n = n.creative_sourcing_spec) == null ||
          (n = n.site_links_data_consented) == null
            ? void 0
            : n.enroll_status,
        l =
          (r = e.creative) == null ||
          (r = r.creative_sourcing_spec) == null ||
          (r = r.dynamic_site_links_spec) == null
            ? void 0
            : r.enroll_status,
        s = (o = a == null ? void 0 : a.length) != null ? o : 0;
      return i !== "OPT_OUT" && (s > 0 || l === "OPT_IN");
    }
    function N(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l = (t = e.creative) == null ? void 0 : t.creative_sourcing_spec;
      return (
        ((n =
          l == null ||
          (r = l.website_media_spec) == null ||
          (r = r.media) == null
            ? void 0
            : r.size) != null
          ? n
          : 0) > 0 ||
        (l == null || (o = l.featured_offering_spec) == null
          ? void 0
          : o.adex_had_data) === !0 ||
        ((a =
          l == null ||
          (i = l.featured_offering_spec) == null ||
          (i = i.media) == null
            ? void 0
            : i.size) != null
          ? a
          : 0) > 0
      );
    }
    function M(e, t) {
      switch (e) {
        case "website_media":
          return N(t) && (D(t) || x(t));
        case "app_info":
          return k(t);
        case "app_reviews":
          return I(t);
        case "products":
          return T(t);
        case "site_links":
          return P(t);
        default:
          return !1;
      }
    }
    function w(e) {
      var t,
        n =
          e == null ||
          (t = e.creative) == null ||
          (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.featured_offering_spec;
      return A(
        n == null ? void 0 : n.enroll_status,
        n == null ? void 0 : n.media,
      );
    }
    function A(e, t) {
      return e === "OPT_IN" && d(t);
    }
    function F(e) {
      return e ? O() : !1;
    }
    function O(e) {
      return (
        e === void 0 && (e = !1),
        B() ? !0 : e ? r("qex")._("3086") === !0 : r("qex")._("3140") === !0
      );
    }
    function B() {
      return r("gkx")("18538") === !0;
    }
    function W() {
      return r("qex")._("1752") === !0 ? "two_card" : "single";
    }
    function q(e, t, n, r) {
      return e.filter(function (e) {
        return t.has(e) && n(e) === r;
      });
    }
    function U(e, t, n) {
      var r,
        o = function (r) {
          return t.has(r) && n[r] === !0;
        };
      return (
        e.requiredSourceKeys.some(o) &&
        ((r = e.mandatorySourceKeys) != null ? r : []).every(o)
      );
    }
    function V(e) {
      return (e === "ad_extensions" || e === "collection") &&
        W() === "two_card" &&
        !B()
        ? ["ad_extensions", "collection"]
        : [e];
    }
    function H(e, t) {
      return e === "show_landing_page_preview" && t === "website_summaries";
    }
    function G() {
      return o(
        "AdsNonEcommDlpLandingPagePreviewGating",
      ).isLandingPagePreviewSurfaceEnabled();
    }
    function z() {
      return r("justknobx")._("7625");
    }
    function j() {
      return !0;
    }
    function K() {
      var e;
      return X() ? !1 : (e = r("qex")._("2851")) != null ? e : !0;
    }
    function Q() {
      return (Y() && r("qex")._("4348") === !0) || X();
    }
    function X() {
      return Y() && r("qex")._("5799") === !0;
    }
    function Y(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("27228") === !0 : r("gkx")("27230") === !0
      );
    }
    function J(e) {
      var t,
        n,
        r,
        o = e == null || (t = e.media) == null ? void 0 : t.icon_image_url,
        a =
          (n =
            e == null || (r = e.media) == null ? void 0 : r.screenshot_urls) !=
          null
            ? n
            : [];
      return (
        (o != null && o !== "") ||
        a.some(function (e) {
          return e != null && e !== "";
        })
      );
    }
    function Z(e) {
      var t,
        n,
        r,
        o = e == null || (t = e.app_information) == null ? void 0 : t.app_name,
        a =
          e == null || (n = e.app_information) == null ? void 0 : n.app_author,
        i =
          e == null || (r = e.app_information) == null
            ? void 0
            : r.app_category;
      return (
        (o != null && o !== "") ||
        (a != null && a !== "") ||
        (i != null && i !== "")
      );
    }
    function ee(e) {
      var t,
        n,
        r =
          e == null || (t = e.ratings_and_reviews) == null
            ? void 0
            : t.star_reviews,
        o =
          e == null || (n = e.ratings_and_reviews) == null ? void 0 : n.ratings;
      return (r != null && r !== "") || (o != null && o !== "");
    }
    function te(e) {
      return J(e);
    }
    function ne(e) {
      return Z(e);
    }
    function re(e) {
      return ee(e);
    }
    function oe(e) {
      var t, n;
      return (
        ((t =
          e == null ||
          (n = e.ratings_and_reviews) == null ||
          (n = n.top_reviews) == null
            ? void 0
            : n.length) != null
          ? t
          : 0) > 0
      );
    }
    function ae(e) {
      var t,
        n,
        r =
          ((e == null || (t = e.media) == null ? void 0 : t.enroll_status) ===
            "OPT_IN" &&
            J(e)) ||
          ((e == null || (n = e.app_information) == null
            ? void 0
            : n.enroll_status) === "OPT_IN" &&
            Z(e)) ||
          (E(e) && ee(e));
      return L(e) && r;
    }
    function ie(e) {
      return J(e) || Z(e) || ee(e);
    }
    function le(e) {
      var t, n;
      return (
        L(e) ||
        (e == null || (t = e.media) == null ? void 0 : t.enroll_status) ===
          "OPT_IN" ||
        (e == null || (n = e.app_information) == null
          ? void 0
          : n.enroll_status) === "OPT_IN" ||
        E(e)
      );
    }
    function se(e) {
      return oe(e) || ee(e);
    }
    function ue(e, t, n, a) {
      var i = n === "website_screenshot" || n === "website_form";
      if (
        (i && !a) ||
        (o("AdsSensitiveVerticalUtils").isAccountInSensitiveVerticals() &&
          (n === "website_form" ||
            (n === "website_screenshot" && !r("justknobx")._("7509"))))
      )
        return !1;
      if (
        (t === "ad_extensions" || t === "collection") &&
        (n === "website_media" || n === "site_links")
      ) {
        var l = B();
        return l && n === "website_media"
          ? e.website_media
          : e.aplusSiteExtensions != null
            ? e.aplusSiteExtensions === "OPT_IN"
            : l
              ? e.site_links
              : e.website_media || e.site_links;
      }
      if (
        t === "show_landing_page_preview" &&
        n === "website_media" &&
        e.isWebsiteMediaSpecOptedOut === !0 &&
        z()
      )
        return !1;
      var s =
        t === "ad_extensions" || t === "collection"
          ? e.aplusProductExtensions
          : t === "details_to_ad_layout"
            ? e.aplusAdsWithBenefits
            : t === "show_landing_page_preview" || t === "show_summaries"
              ? null
              : t === "reveal_details"
                ? e.aplusRevealDetailsOverTime
                : t === "show_spotlights"
                  ? e.aplusShowDestinationBlurbs
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })();
      return s != null
        ? s === "OPT_IN"
        : n === "app_info"
          ? e.app_info
          : n === "app_reviews"
            ? e.app_reviews
            : n === "products"
              ? e.products
              : n === "website_media"
                ? e.website_media
                : n === "website_screenshot" || n === "website_form";
    }
    function ce(e, t) {
      return t === "details_to_ad_layout"
        ? babelHelpers.extends({}, e, { aplusAdsWithBenefits: null })
        : t === "reveal_details"
          ? babelHelpers.extends({}, e, { aplusRevealDetailsOverTime: null })
          : t === "show_spotlights"
            ? babelHelpers.extends({}, e, { aplusShowDestinationBlurbs: null })
            : t === "ad_extensions" || t === "collection"
              ? babelHelpers.extends({}, e, {
                  aplusProductExtensions: null,
                  aplusSiteExtensions: null,
                })
              : e;
    }
    var de = 1440 * 60 * 1e3;
    function me(e, t) {
      if (e == null || t || !r("justknobx")._("6768")) return e;
      var n = r("DateTime").now(0).getUnixTimestamp(),
        o = {};
      for (var a of Object.keys(e)) {
        o[a] = {};
        for (var i of Object.keys(e[a])) {
          var l = e[a][i],
            s = l.status === "OPT_OUT" && n - l.timestamp * 1e3 >= de;
          s || (o[a][i] = l);
        }
      }
      return o;
    }
    function pe(e) {
      var t;
      return (
        (e == null ||
        (t = e.ad_extensions) == null ||
        (t = t.data_sources) == null
          ? void 0
          : t.some(function (e) {
              return e.feature_name === "ugc" && e.enroll_status === "OPT_OUT";
            })) === !0
      );
    }
    function _e(e, t, n, r, o, a) {
      var i, l, s, u;
      if (o === "website_summaries") return !1;
      if (o === "ugc") return t.ugc === !0 && !pe(e);
      var c =
          r === "details_to_ad_layout"
            ? e == null
              ? void 0
              : e.details_to_ad_layout
            : r === "reveal_details"
              ? e == null
                ? void 0
                : e.reveal_details
              : r === "show_spotlights"
                ? e == null
                  ? void 0
                  : e.show_spotlights
                : r === "ad_extensions"
                  ? B()
                    ? e == null
                      ? void 0
                      : e.ad_extensions
                    : null
                  : r === "collection" && B()
                    ? e == null
                      ? void 0
                      : e.collection
                    : null,
        d =
          c == null || (i = c.data_sources) == null
            ? void 0
            : i.find(function (e) {
                return e.feature_name === o;
              }),
        m =
          (d == null || (l = d.action_metadata) == null ? void 0 : l.type) ===
          "MANUAL";
      if (!ue(m ? ce(t, r) : t, r, o, a)) return !1;
      if (
        m ||
        (d == null || (s = d.action_metadata) == null ? void 0 : s.type) ===
          "STICKY"
      )
        return (d == null ? void 0 : d.enroll_status) === "OPT_IN";
      var p =
        n == null || (u = n[r]) == null || (u = u[o]) == null
          ? void 0
          : u.status;
      return p != null
        ? p === "OPT_IN"
        : d != null
          ? d.enroll_status === "OPT_IN"
          : !0;
    }
    function fe(e) {
      var t,
        n = e.apluscShowSummaryStatus,
        r = e.apSellingPointsStatus,
        o = e.csEnrollStatus,
        a = e.csSellingPointsStatus,
        i = e.ueditorSellingPointsOptedIn,
        l = (t = a != null ? a : o) != null ? t : i ? "OPT_IN" : n;
      return l !== "OPT_IN" ? !1 : r != null ? r === "OPT_IN" : !0;
    }
    function ge(e, t, n) {
      return e
        ? t == null || (t === "OPT_OUT" && n === "DEFAULT")
          ? "OPT_IN"
          : null
        : t === "OPT_IN"
          ? "OPT_OUT"
          : null;
    }
    var he = new Set(["website_media", "app_info", "app_reviews", "products"]);
    function ye(e, t) {
      var n = [];
      for (var r of Object.keys(
        o("appExperienceContainerSourceManifest")
          .APP_EXPERIENCE_CONTAINER_SOURCES,
      ))
        for (var a of o("appExperienceContainerSourceManifest")
          .APP_EXPERIENCE_CONTAINER_SOURCES[r])
          he.has(a) && !M(a, e) && M(a, t) && n.push([r, a]);
      return n;
    }
    ((l.isAdSetupEligibleForAppExperiences = u),
      (l.hasSelectedAppReview = _),
      (l.buildAppExperiencesSourceDataExistence = h),
      (l.getAppExperiencesSourceDataExistence = y),
      (l.isAppExperiencesLeadCampaign = C),
      (l.isAdgroupEligibleForAppExperiences = S),
      (l.isWebsiteSummaryDataOptedIn = R),
      (l.appInfoSpecIsOptedIn = L),
      (l.appReviewsSpecIsOptedIn = E),
      (l.isAppInfoOptedIn = k),
      (l.isAppReviewsOptedIn = I),
      (l.isCatalogOptedIn = T),
      (l.isWebsiteMediaOptedIn = D),
      (l.isFeaturedOfferingOptedIn = x),
      (l.hasConsentedWebsiteHighlights = $),
      (l.isSESiteLinksConsented = P),
      (l.hasWebsiteMediaData = N),
      (l.isAdditionalSourceOptedIn = M),
      (l.isFeaturedOfferingDataOptedIn = w),
      (l.isFeaturedOfferingDataOptedInFromSpec = A),
      (l.isAdgroupEligibleForAdExtensionsL1AEMigration = F),
      (l.isADUToL1AEPhase1Enabled = O),
      (l.isADUToL1AEPhase2Enabled = B),
      (l.getADUToL1AECardVariant = W),
      (l.collectAppExperienceKeysForState = q),
      (l.isAppExperienceEnabled = U),
      (l.getAppExperienceKeysSharingConsent = V),
      (l.isLandingPageSectionsExperienceSource = H),
      (l.isNonEcommDlpLandingPagePreviewEnabled = G),
      (l.isLandingPagePreviewWebsiteMediaOptOutEnabled = z),
      (l.isAppExperiencesVirtualProductSetEnabled = j),
      (l.isAppExperiencesM4ContainerGranularControlEnabled = K),
      (l.isEligibleForL1AEM4 = Q),
      (l.isEligibleForL1AEM41 = X),
      (l.isAppExperiencesM4Enabled = Y),
      (l.appInfoHasMediaContent = J),
      (l.appInfoHasOverviewContent = Z),
      (l.appInfoHasRatingsContent = ee),
      (l.appInfoHasMedia = te),
      (l.appInfoHasOverview = ne),
      (l.appInfoHasRatings = re),
      (l.appInfoHasTopReviews = oe),
      (l.appInfoSpecHasData = ae),
      (l.appInfoSpecHasAvailableData = ie),
      (l.appInfoSpecIsEnrolled = le),
      (l.appReviewsSpecHasAvailableData = se),
      (l.applyL1AEContainerStickyCooldown = me),
      (l.hasUGCExtendAdOptOut = pe),
      (l.resolveAdditionalSourceEnrollStatus = _e),
      (l.resolveWebsiteSummariesEnrollStatus = fe),
      (l.computeAdditionalSourceCascadeEnrollStatus = ge),
      (l.CONSENT_DRIVEN_ADDITIONAL_SOURCES = he),
      (l.getReadoptedAdditionalSourcePairs = ye));
  },
  98,
);
