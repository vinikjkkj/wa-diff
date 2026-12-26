__d(
  "AdsDegreesOfFreedomSpecUtil",
  [
    "AdCreativeFeatureActionType",
    "AdCreativeFeatureCustomizationsImageCropStyle",
    "AdCreativeFeatureCustomizationsShowcaseCardDisplay",
    "AdCreativeFeatureCustomizationsTextStyle",
    "AdCreativeFeatureCustomizationsVideoCropStyle",
    "AdCreativeFeatureEnrollStatus",
    "AdsAMLeanFixesExperiment",
    "AdsAPICreativeFeatureName",
    "DynamicCreativeOptimiationDoFImageTransformationType",
    "DynamicCreativeOptimiationDoFStoriesTransformationType",
    "DynamicCreativeOptimizationDoFType",
    "DynamicHandleAdOptimizationType",
    "MultimediaTransformationType",
    "TextTransformationType",
    "TypeCoercionUtils",
    "VideoTransformationType",
    "enumUtils",
    "getJSEnumSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n;
      return {
        ad_handle_type:
          e.ad_handle_type &&
          (t = r("getJSEnumSafe")(
            r("DynamicHandleAdOptimizationType"),
            e.ad_handle_type,
          )) != null
            ? t
            : void 0,
        creative_features_spec:
          (n = b(e.creative_features_spec)) != null ? n : void 0,
        degrees_of_freedom_type:
          e != null && e.degrees_of_freedom_type
            ? r("getJSEnumSafe")(
                r("DynamicCreativeOptimizationDoFType"),
                e.degrees_of_freedom_type,
              )
            : void 0,
        image_transformation_types:
          e != null && e.image_transformation_types
            ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                e.image_transformation_types.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(
                      r("DynamicCreativeOptimiationDoFImageTransformationType"),
                      e,
                    ),
                    "image_transformation_types[]",
                    i.id,
                  );
                }),
              )
            : void 0,
        multi_media_transformation_type:
          e != null && e.multi_media_transformation_type
            ? r("getJSEnumSafe")(
                r("MultimediaTransformationType"),
                e.multi_media_transformation_type,
              )
            : void 0,
        stories_transformation_types:
          e != null && e.stories_transformation_types
            ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                e.stories_transformation_types.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(
                      r(
                        "DynamicCreativeOptimiationDoFStoriesTransformationType",
                      ),
                      e,
                    ),
                    "stories_transformation_types[]",
                    i.id,
                  );
                }),
              )
            : void 0,
        text_transformation_types:
          e != null && e.text_transformation_types
            ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                e.text_transformation_types.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(r("TextTransformationType"), e),
                    "text_transformation_types[]",
                    i.id,
                  );
                }),
              )
            : void 0,
        video_transformation_types:
          e != null && e.video_transformation_types
            ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                e.video_transformation_types.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(r("VideoTransformationType"), e),
                    "video_transformation_types[]",
                    i.id,
                  );
                }),
              )
            : void 0,
      };
    }
    function s(e) {
      if (e != null)
        switch (e) {
          case "RECOMPOSITION_MODEL":
            return "recomposition_model";
          case "SMART_CROP":
            return "smart_crop";
          case "SMART_PADDING":
            return "smart_padding";
          default:
            return;
        }
    }
    function u(e) {
      var t;
      return (t = r("getJSEnumSafe")(r("AdCreativeFeatureActionType"), e)) !=
        null
        ? t
        : null;
    }
    function c(e) {
      var t, n, a, l, s, c, d, m, p;
      if (e != null) {
        var _ = u(
            (t = e.horizontal) == null || (t = t.action_metadata) == null
              ? void 0
              : t.type,
          ),
          f = u(
            (n = e.square) == null || (n = n.action_metadata) == null
              ? void 0
              : n.type,
          ),
          g = u(
            (a = e.vertical) == null || (a = a.action_metadata) == null
              ? void 0
              : a.type,
          );
        return {
          horizontal:
            (l = e.horizontal) != null && l.enroll_status
              ? {
                  action_metadata: _ ? { type: _ } : void 0,
                  enroll_status:
                    e.horizontal.enroll_status &&
                    (s = r("getJSEnumSafe")(
                      r("AdCreativeFeatureEnrollStatus"),
                      o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.horizontal.enroll_status,
                        "feature.customizations.placement_groups.horizontal.enroll_status",
                        i.id,
                      ),
                    )) != null
                      ? s
                      : void 0,
                }
              : void 0,
          square:
            (c = e.square) != null && c.enroll_status
              ? {
                  action_metadata: f ? { type: f } : void 0,
                  enroll_status:
                    e.square.enroll_status &&
                    (d = r("getJSEnumSafe")(
                      r("AdCreativeFeatureEnrollStatus"),
                      o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.square.enroll_status,
                        "feature.customizations.placement_groups.square.enroll_status",
                        i.id,
                      ),
                    )) != null
                      ? d
                      : void 0,
                }
              : void 0,
          vertical:
            (m = e.vertical) != null && m.enroll_status
              ? {
                  action_metadata: g ? { type: g } : void 0,
                  enroll_status:
                    e.vertical.enroll_status &&
                    (p = r("getJSEnumSafe")(
                      r("AdCreativeFeatureEnrollStatus"),
                      o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.vertical.enroll_status,
                        "feature.customizations.placement_groups.vertical.enroll_status",
                        i.id,
                      ),
                    )) != null
                      ? p
                      : void 0,
                }
              : void 0,
        };
      }
    }
    function d(e) {
      var t, n, a, l, s, c;
      if (e != null) {
        var d = u(
            (t = e.ar_4_5) == null ||
              (t = t.adapt) == null ||
              (t = t.action_metadata) == null
              ? void 0
              : t.type,
          ),
          m = u(
            (n = e.ar_9_16) == null ||
              (n = n.adapt) == null ||
              (n = n.action_metadata) == null
              ? void 0
              : n.type,
          );
        return {
          ar_4_5:
            (a = e.ar_4_5) != null && (a = a.adapt) != null && a.enroll_status
              ? {
                  adapt: {
                    action_metadata: d ? { type: d } : void 0,
                    enroll_status:
                      e.ar_4_5.adapt.enroll_status &&
                      (l = r("getJSEnumSafe")(
                        r("AdCreativeFeatureEnrollStatus"),
                        o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.ar_4_5.adapt.enroll_status,
                          "feature.customizations.aspect_ratio_config.ar_4_5.adapt.enroll_status",
                          i.id,
                        ),
                      )) != null
                        ? l
                        : void 0,
                  },
                }
              : void 0,
          ar_9_16:
            (s = e.ar_9_16) != null && (s = s.adapt) != null && s.enroll_status
              ? {
                  adapt: {
                    action_metadata: m ? { type: m } : void 0,
                    enroll_status:
                      e.ar_9_16.adapt.enroll_status &&
                      (c = r("getJSEnumSafe")(
                        r("AdCreativeFeatureEnrollStatus"),
                        o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.ar_9_16.adapt.enroll_status,
                          "feature.customizations.aspect_ratio_config.ar_9_16.adapt.enroll_status",
                          i.id,
                        ),
                      )) != null
                        ? c
                        : void 0,
                  },
                }
              : void 0,
        };
      }
    }
    function m(e) {
      var t,
        n,
        a,
        l,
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
        D,
        x,
        $,
        P,
        N,
        M,
        w,
        A,
        F,
        O,
        B,
        W,
        q,
        U,
        V,
        H,
        G,
        z,
        j,
        K,
        Q,
        X,
        Y,
        J,
        Z;
      if (e == null) return null;
      var ee = u((t = e.action_metadata) == null ? void 0 : t.type),
        te = u(
          (n = e.customizations) == null ||
            (n = n.text_extraction) == null ||
            (n = n.action_metadata) == null
            ? void 0
            : n.type,
        ),
        ne = u(
          (a = e.customizations) == null ||
            (a = a.pe_carousel) == null ||
            (a = a.action_metadata) == null
            ? void 0
            : a.type,
        ),
        re = (l = e.customizations) == null ? void 0 : l.recomposition_type;
      return {
        action_metadata: ee ? { type: ee } : void 0,
        customizations: e.customizations
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              aspect_ratio_config: d(
                (m = e.customizations) == null ? void 0 : m.aspect_ratio_config,
              ),
              background_color:
                (p =
                  (_ = e.customizations) == null
                    ? void 0
                    : _.background_color) != null
                  ? p
                  : void 0,
              catalog_feed_tag_name:
                (f =
                  (g = e.customizations) == null
                    ? void 0
                    : g.catalog_feed_tag_name) != null
                  ? f
                  : void 0,
              creative_stickers:
                e != null &&
                (h = e.customizations) != null &&
                h.creative_stickers
                  ? {
                      generated_sticker_ids:
                        (y = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (C = e.customizations) == null ||
                            (C = C.creative_stickers) == null
                            ? void 0
                            : C.generated_sticker_ids,
                        )) != null
                          ? y
                          : [],
                      uploaded_sticker_ids:
                        (b = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (v = e.customizations) == null ||
                            (v = v.creative_stickers) == null
                            ? void 0
                            : v.uploaded_sticker_ids,
                        )) != null
                          ? b
                          : [],
                    }
                  : void 0,
              font_name:
                (S = (R = e.customizations) == null ? void 0 : R.font_name) !=
                null
                  ? S
                  : void 0,
              hero_asset:
                ((L =
                  e == null ||
                  (E = e.customizations) == null ||
                  (E = E.hero_asset) == null ||
                  (E = E.selected_adgroup_ids) == null
                    ? void 0
                    : E.length) != null
                  ? L
                  : 0) > 0
                  ? {
                      selected_adgroup_ids: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (k = e.customizations) == null ||
                          (k = k.hero_asset) == null
                          ? void 0
                          : k.selected_adgroup_ids,
                      ),
                    }
                  : void 0,
              image_crop_style:
                (I = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsImageCropStyle"),
                  (T = e.customizations) == null ? void 0 : T.image_crop_style,
                )) != null
                  ? I
                  : void 0,
              is_shopping_links:
                (D =
                  (x = e.customizations) == null
                    ? void 0
                    : x.is_shopping_links) != null
                  ? D
                  : void 0,
              overlay_translation_opt_out_languages:
                !r("justknobx")._("4313") &&
                (($ =
                  e == null ||
                  (P = e.customizations) == null ||
                  (P = P.overlay_translation_opt_out_languages) == null ||
                  (P = P.opt_out_languages) == null
                    ? void 0
                    : P.length) != null
                  ? $
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (N = e.customizations) == null ||
                          (N = N.overlay_translation_opt_out_languages) == null
                          ? void 0
                          : N.opt_out_languages,
                      ),
                    }
                  : void 0,
              pe_carousel:
                (M = e.customizations) != null &&
                (M = M.pe_carousel) != null &&
                M.enroll_status
                  ? {
                      action_metadata: ne ? { type: ne } : void 0,
                      enroll_status:
                        e.customizations.pe_carousel.enroll_status &&
                        (w = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.pe_carousel.enroll_status,
                            "feature.customizations.pe_carousel.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? w
                          : void 0,
                    }
                  : void 0,
              placement_groups: c(
                (A = e.customizations) == null ? void 0 : A.placement_groups,
              ),
              recomposition_type: re
                ? {
                    horizontal: s(re.horizontal),
                    square: s(re.square),
                    vertical: s(re.vertical),
                  }
                : void 0,
              shopping_links_randomized_order:
                (F =
                  (O = e.customizations) == null
                    ? void 0
                    : O.shopping_links_randomized_order) != null
                  ? F
                  : void 0,
              showcase_card_display:
                (B = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsShowcaseCardDisplay"),
                  (W = e.customizations) == null
                    ? void 0
                    : W.showcase_card_display,
                )) != null
                  ? B
                  : void 0,
              text_extraction:
                (q = e.customizations) != null &&
                (q = q.text_extraction) != null &&
                q.enroll_status
                  ? {
                      action_metadata: te ? { type: te } : void 0,
                      enroll_status:
                        e.customizations.text_extraction.enroll_status &&
                        (U = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.text_extraction.enroll_status,
                            "feature.customizations.text_extraction.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? U
                          : void 0,
                    }
                  : void 0,
              text_style:
                (V = e.customizations) != null &&
                V.text_style &&
                (H = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsTextStyle"),
                  e.customizations.text_style,
                )) != null
                  ? H
                  : void 0,
              text_translation_opt_out_languages:
                ((G =
                  e == null ||
                  (z = e.customizations) == null ||
                  (z = z.text_translation_opt_out_languages) == null ||
                  (z = z.opt_out_languages) == null
                    ? void 0
                    : z.length) != null
                  ? G
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (j = e.customizations) == null ||
                          (j = j.text_translation_opt_out_languages) == null
                          ? void 0
                          : j.opt_out_languages,
                      ),
                    }
                  : void 0,
              translate_voiceover_opt_out_languages:
                ((K =
                  e == null ||
                  (Q = e.customizations) == null ||
                  (Q = Q.translate_voiceover_opt_out_languages) == null ||
                  (Q = Q.opt_out_languages) == null
                    ? void 0
                    : Q.length) != null
                  ? K
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (X = e.customizations) == null ||
                          (X = X.translate_voiceover_opt_out_languages) == null
                          ? void 0
                          : X.opt_out_languages,
                      ),
                    }
                  : void 0,
              video_crop_style:
                (Y = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsVideoCropStyle"),
                  (J = e.customizations) == null ? void 0 : J.video_crop_style,
                )) != null
                  ? Y
                  : void 0,
            })
          : void 0,
        enroll_status:
          e.enroll_status &&
          (Z = r("getJSEnumSafe")(
            r("AdCreativeFeatureEnrollStatus"),
            o("TypeCoercionUtils").coerceNonMaybeValue(
              e.enroll_status,
              "feature.enroll_status",
              i.id,
            ),
          )) != null
            ? Z
            : void 0,
      };
    }
    var p = new Set([
      "image_auto_crop",
      "image_uncrop",
      "video_auto_crop",
      "video_uncrop",
    ]);
    function _(e, t, n) {
      e == null || !p.has(e) || (n[e] = m(t));
    }
    function f(e, t, n) {
      switch (e) {
        case "image_animation":
          n.image_animation = m(t);
          break;
        case "image_background_gen":
          n.image_background_gen = m(t);
          break;
        case "image_brightness_and_contrast":
          n.image_brightness_and_contrast = m(t);
          break;
        case "image_enhancement":
          n.image_enhancement = m(t);
          break;
        case "image_templates":
          n.image_templates = m(t);
          break;
        case "image_touchups":
          n.image_touchups = m(t);
          break;
      }
    }
    function g(e, t, n) {
      switch (e) {
        case "video_filtering":
          n.video_filtering = m(t);
          break;
        case "video_highlight":
          n.video_highlight = m(t);
          break;
        case "video_highlights":
          n.video_highlights = m(t);
          break;
        case "video_to_image":
          n.video_to_image = m(t);
          break;
        case "video_voiceover":
          n.video_voiceover = m(t);
          break;
      }
    }
    function h(e, t, n) {
      switch (e) {
        case "text_optimizations":
          n.text_optimizations = m(t);
          break;
        case "text_translation":
          n.text_translation = m(t);
          break;
        case "image_text_translation":
          n.image_text_translation = m(t);
          break;
      }
    }
    function y(e, t, n) {
      switch (e) {
        case "media_order":
          n.media_order = m(t);
          break;
        case "media_liquidity_animated_image":
          n.media_liquidity_animated_image = m(t);
          break;
        case "media_type_automation":
          n.media_type_automation = m(t);
          break;
        case "carousel_to_video":
          n.carousel_to_video = m(t);
          break;
        case "multi_photo_to_video":
          n.multi_photo_to_video = m(t);
          break;
      }
    }
    function C(e, t, n) {
      switch (e) {
        case "local_store_extension":
          n.local_store_extension = m(t);
          break;
        case "product_extensions":
          n.product_extensions = m(t);
          break;
        case "site_extensions":
          n.site_extensions = m(t);
          break;
      }
    }
    function b(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        p,
        b,
        v,
        S,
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
        M,
        w,
        A = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(e);
      if (A == null) return null;
      var F = null,
        O = null,
        B = null,
        W = null,
        q = null,
        U = null,
        V = null,
        H = null,
        G = null,
        z = null,
        j = null,
        K = null,
        Q = null,
        X = null,
        Y = null,
        J = null,
        Z = null,
        ee = null,
        te = null,
        ne = null,
        re = null,
        oe = null,
        ae = null,
        ie = null,
        le = null,
        se = null,
        ue = null,
        ce = null,
        de = null,
        me = null,
        pe = null,
        _e = null,
        fe = null,
        ge = null,
        he = {},
        ye = r("justknobx")._("2785"),
        Ce = null,
        be = function (t) {
          if (ye) {
            var e = m(t);
            if (!(e == null || e.enroll_status === "OPT_IN"))
              return (
                Ce == null &&
                  (Ce = o("AdsAMLeanFixesExperiment").isAMLeanFixesTestArm(
                    "cfs_converter_keep_all",
                  )),
                Ce ? e : void 0
              );
          }
        },
        ve = {},
        Se = {
          image_animation: null,
          image_background_gen: null,
          image_brightness_and_contrast: null,
          image_enhancement: null,
          image_templates: null,
          image_touchups: null,
        },
        Re = {
          video_filtering: null,
          video_highlight: null,
          video_highlights: null,
          video_to_image: null,
          video_voiceover: null,
        },
        Le = {
          image_text_translation: null,
          text_optimizations: null,
          text_translation: null,
        },
        Ee = {
          carousel_to_video: null,
          media_liquidity_animated_image: null,
          media_order: null,
          media_type_automation: null,
          multi_photo_to_video: null,
        },
        ke = {
          local_store_extension: null,
          product_extensions: null,
          site_extensions: null,
        };
      return (
        A.forEach(function (e) {
          var t = o("enumUtils").coerceFromKey(
            e.name,
            r("AdsAPICreativeFeatureName"),
          );
          switch (
            (_(t, e.spec, ve),
            f(t, e.spec, Se),
            g(t, e.spec, Re),
            h(t, e.spec, Le),
            y(t, e.spec, Ee),
            C(t, e.spec, ke),
            t)
          ) {
            case "translate_voiceover":
              Y = m(e.spec);
              break;
            case "inline_comment":
              O = m(e.spec);
              break;
            case "cv_transformation":
              B = m(e.spec);
              break;
            case "ig_glados_feed":
              W = m(e.spec);
              break;
            case "ig_video_native_subtitle":
              q = m(e.spec);
              break;
            case "standard_enhancements":
              U = m(e.spec);
              break;
            case "audio":
              V = m(e.spec);
              break;
            case "dha_optimization":
              H = m(e.spec);
              break;
            case "description_automation":
              G = m(e.spec);
              break;
            case "hide_price":
              z = m(e.spec);
              break;
            case "profile_card":
              j = m(e.spec);
              break;
            case "standard_enhancements_catalog":
              K = m(e.spec);
              break;
            case "advantage_plus_creative":
              Q = m(e.spec);
              break;
            case "show_destination_blurbs":
              X = m(e.spec);
              break;
            case "replace_media_text":
              J = m(e.spec);
              break;
            case "reveal_details_over_time":
              Z = m(e.spec);
              break;
            case "product_browsing":
              ge = m(e.spec);
              break;
            case "show_summary":
              ee = m(e.spec);
              break;
            case "product_metadata_automation":
              te = m(e.spec);
              break;
            case "app_highlights":
              ne = m(e.spec);
              break;
            case "feed_caption_optimization":
              re = m(e.spec);
              break;
            case "ads_with_benefits":
              oe = m(e.spec);
              break;
            case "adapt_to_placement":
              ae = m(e.spec);
              break;
            case "add_text_overlay":
              F = m(e.spec);
              break;
            case "enable_ncs_testimonials":
              fe = m(e.spec);
              break;
            case "enhance_cta":
              ie = m(e.spec);
              break;
            case "dynamic_partner_content":
              le = m(e.spec);
              break;
            case "catalog_feed_tag":
              se = m(e.spec);
              break;
            case "pac_recomposition":
              ue = m(e.spec);
              break;
            case "pac_relaxation":
              ce = m(e.spec);
              break;
            case "wa_mm_image_filtering":
              de = m(e.spec);
              break;
            case "biz_ai":
              me = m(e.spec);
              break;
            case "creative_stickers":
              pe = m(e.spec);
              break;
            case "generate_cta":
              _e = m(e.spec);
              break;
            case "auto_promotion_tag":
              he.auto_promotion_tag = be(e.spec);
              break;
            case "customize_product_recommendation":
              he.customize_product_recommendation = be(e.spec);
              break;
            case "dynamic_cta_text":
              he.dynamic_cta_text = be(e.spec);
              break;
            case "fb_feed_tag":
              he.fb_feed_tag = be(e.spec);
              break;
            case "fb_reels_tag":
              he.fb_reels_tag = be(e.spec);
              break;
            case "fb_story_tag":
              he.fb_story_tag = be(e.spec);
              break;
            case "hyperlink_formatting":
              he.hyperlink_formatting = be(e.spec);
              break;
            case "ig_feed_tag":
              he.ig_feed_tag = be(e.spec);
              break;
            case "ig_reels_tag":
              he.ig_reels_tag = be(e.spec);
              break;
            case "ig_stream_tag":
              he.ig_stream_tag = be(e.spec);
              break;
            case "image_banner":
              he.image_banner = be(e.spec);
              break;
            case "image_end_card":
              he.image_end_card = be(e.spec);
              break;
            case "multi_creative_post_carousel":
              he.multi_creative_post_carousel = be(e.spec);
              break;
            case "music_generation":
              he.music_generation = be(e.spec);
              break;
            case "pac_genai_recomposition":
              he.pac_genai_recomposition = be(e.spec);
              break;
            case "product_tags":
              he.product_tags = be(e.spec);
              break;
            case "profile_extension":
              he.profile_extension = be(e.spec);
              break;
            case "text_extraction_for_headline":
              he.text_extraction_for_headline = be(e.spec);
              break;
            case "text_extraction_for_tap_target":
              he.text_extraction_for_tap_target = be(e.spec);
              break;
            case "text_formatting_optimization":
              he.text_formatting_optimization = be(e.spec);
              break;
            case "text_generation":
              he.text_generation = be(e.spec);
              break;
            case "text_overlay_translation":
              he.text_overlay_translation = be(e.spec);
              break;
            case "video_uncrop_9x16_to_9x18":
              he.video_uncrop_9x16_to_9x18 = be(e.spec);
              break;
            case "wa_mm_text_truncation_length":
              he.wa_mm_text_truncation_length = be(e.spec);
              break;
          }
        }),
        babelHelpers.extends({}, Ce === !0 ? he : {}, {
          adapt_to_placement: ae != null ? ae : void 0,
          add_text_overlay: F != null ? F : void 0,
          ads_with_benefits: oe != null ? oe : void 0,
          advantage_plus_creative: Q != null ? Q : void 0,
          app_highlights: ne != null ? ne : void 0,
          audio: V != null ? V : void 0,
          biz_ai: me != null ? me : void 0,
          carousel_to_video: (t = Ee.carousel_to_video) != null ? t : void 0,
          catalog_feed_tag: se != null ? se : void 0,
          creative_stickers: pe != null ? pe : void 0,
          cv_transformation: B != null ? B : void 0,
          description_automation: G != null ? G : void 0,
          dha_optimization: H != null ? H : void 0,
          dynamic_partner_content: le != null ? le : void 0,
          enable_ncs_testimonials: fe != null ? fe : void 0,
          enhance_cta: ie != null ? ie : void 0,
          feed_caption_optimization: re != null ? re : void 0,
          generate_cta: _e != null ? _e : void 0,
          hide_price: z != null ? z : void 0,
          ig_glados_feed: W != null ? W : void 0,
          ig_video_native_subtitle: q != null ? q : void 0,
          image_animation: (n = Se.image_animation) != null ? n : void 0,
          image_auto_crop: (a = ve.image_auto_crop) != null ? a : void 0,
          image_background_gen:
            (i = Se.image_background_gen) != null ? i : void 0,
          image_brightness_and_contrast:
            (l = Se.image_brightness_and_contrast) != null ? l : void 0,
          image_enhancement: (s = Se.image_enhancement) != null ? s : void 0,
          image_templates: (u = Se.image_templates) != null ? u : void 0,
          image_text_translation:
            (c = Le.image_text_translation) != null ? c : void 0,
          image_touchups: (d = Se.image_touchups) != null ? d : void 0,
          image_uncrop: (p = ve.image_uncrop) != null ? p : void 0,
          inline_comment: O != null ? O : void 0,
          local_store_extension:
            (b = ke.local_store_extension) != null ? b : void 0,
          media_liquidity_animated_image:
            (v = Ee.media_liquidity_animated_image) != null ? v : void 0,
          media_order: (S = Ee.media_order) != null ? S : void 0,
          media_type_automation:
            (R = Ee.media_type_automation) != null ? R : void 0,
          multi_photo_to_video:
            (L = Ee.multi_photo_to_video) != null ? L : void 0,
          pac_recomposition: ue != null ? ue : void 0,
          pac_relaxation: ce != null ? ce : void 0,
          product_browsing: ge != null ? ge : void 0,
          product_extensions: (E = ke.product_extensions) != null ? E : void 0,
          product_metadata_automation: te != null ? te : void 0,
          profile_card: j != null ? j : void 0,
          replace_media_text: J != null ? J : void 0,
          reveal_details_over_time: Z != null ? Z : void 0,
          show_destination_blurbs: X != null ? X : void 0,
          show_summary: ee != null ? ee : void 0,
          site_extensions: (k = ke.site_extensions) != null ? k : void 0,
          standard_enhancements: U != null ? U : void 0,
          standard_enhancements_catalog: K != null ? K : void 0,
          text_optimizations: (I = Le.text_optimizations) != null ? I : void 0,
          text_translation: (T = Le.text_translation) != null ? T : void 0,
          translate_voiceover: Y != null ? Y : void 0,
          video_auto_crop: (D = ve.video_auto_crop) != null ? D : void 0,
          video_filtering: (x = Re.video_filtering) != null ? x : void 0,
          video_highlight: ($ = Re.video_highlight) != null ? $ : void 0,
          video_highlights: (P = Re.video_highlights) != null ? P : void 0,
          video_to_image: (N = Re.video_to_image) != null ? N : void 0,
          video_uncrop: (M = ve.video_uncrop) != null ? M : void 0,
          video_voiceover: (w = Re.video_voiceover) != null ? w : void 0,
          wa_mm_image_filtering: de != null ? de : void 0,
        })
      );
    }
    l.coerceGraphQLSpecToGraphAPI = e;
  },
  98,
);
