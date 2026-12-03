__d(
  "AdsDegreesOfFreedomSpecUtil",
  [
    "AdCreativeFeatureActionType",
    "AdCreativeFeatureCustomizationsImageCropStyle",
    "AdCreativeFeatureCustomizationsShowcaseCardDisplay",
    "AdCreativeFeatureCustomizationsTextStyle",
    "AdCreativeFeatureCustomizationsVideoCropStyle",
    "AdCreativeFeatureEnrollStatus",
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
          (n = h(e.creative_features_spec)) != null ? n : void 0,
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
      var t,
        n,
        a,
        l,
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
        Z,
        ee,
        te,
        ne,
        re,
        oe,
        ae,
        ie,
        le,
        se,
        ue;
      if (e == null) return null;
      var ce = u((t = e.action_metadata) == null ? void 0 : t.type),
        de = u(
          (n = e.customizations) == null ||
            (n = n.text_extraction) == null ||
            (n = n.action_metadata) == null
            ? void 0
            : n.type,
        ),
        me = u(
          (a = e.customizations) == null ||
            (a = a.pe_carousel) == null ||
            (a = a.action_metadata) == null
            ? void 0
            : a.type,
        ),
        pe = u(
          (l = e.customizations) == null ||
            (l = l.placement_groups) == null ||
            (l = l.vertical) == null ||
            (l = l.action_metadata) == null
            ? void 0
            : l.type,
        ),
        _e = u(
          (c = e.customizations) == null ||
            (c = c.placement_groups) == null ||
            (c = c.square) == null ||
            (c = c.action_metadata) == null
            ? void 0
            : c.type,
        ),
        fe = u(
          (d = e.customizations) == null ||
            (d = d.placement_groups) == null ||
            (d = d.horizontal) == null ||
            (d = d.action_metadata) == null
            ? void 0
            : d.type,
        ),
        ge = u(
          (m = e.customizations) == null ||
            (m = m.aspect_ratio_config) == null ||
            (m = m.ar_4_5) == null ||
            (m = m.adapt) == null ||
            (m = m.action_metadata) == null
            ? void 0
            : m.type,
        ),
        he = u(
          (p = e.customizations) == null ||
            (p = p.aspect_ratio_config) == null ||
            (p = p.ar_9_16) == null ||
            (p = p.adapt) == null ||
            (p = p.action_metadata) == null
            ? void 0
            : p.type,
        ),
        ye = (_ = e.customizations) == null ? void 0 : _.recomposition_type;
      return {
        action_metadata: ce ? { type: ce } : void 0,
        customizations: e.customizations
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              aspect_ratio_config:
                (f = e.customizations) != null && f.aspect_ratio_config
                  ? {
                      ar_4_5:
                        (g = e.customizations) != null &&
                        (g = g.aspect_ratio_config) != null &&
                        (g = g.ar_4_5) != null &&
                        (g = g.adapt) != null &&
                        g.enroll_status
                          ? {
                              adapt: {
                                action_metadata: ge ? { type: ge } : void 0,
                                enroll_status:
                                  e.customizations.aspect_ratio_config.ar_4_5
                                    .adapt.enroll_status &&
                                  (h = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureEnrollStatus"),
                                    o("TypeCoercionUtils").coerceNonMaybeValue(
                                      e.customizations.aspect_ratio_config
                                        .ar_4_5.adapt.enroll_status,
                                      "feature.customizations.aspect_ratio_config.ar_4_5.adapt.enroll_status",
                                      i.id,
                                    ),
                                  )) != null
                                    ? h
                                    : void 0,
                              },
                            }
                          : void 0,
                      ar_9_16:
                        (y = e.customizations) != null &&
                        (y = y.aspect_ratio_config) != null &&
                        (y = y.ar_9_16) != null &&
                        (y = y.adapt) != null &&
                        y.enroll_status
                          ? {
                              adapt: {
                                action_metadata: he ? { type: he } : void 0,
                                enroll_status:
                                  e.customizations.aspect_ratio_config.ar_9_16
                                    .adapt.enroll_status &&
                                  (C = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureEnrollStatus"),
                                    o("TypeCoercionUtils").coerceNonMaybeValue(
                                      e.customizations.aspect_ratio_config
                                        .ar_9_16.adapt.enroll_status,
                                      "feature.customizations.aspect_ratio_config.ar_9_16.adapt.enroll_status",
                                      i.id,
                                    ),
                                  )) != null
                                    ? C
                                    : void 0,
                              },
                            }
                          : void 0,
                    }
                  : void 0,
              background_color:
                (b =
                  (v = e.customizations) == null
                    ? void 0
                    : v.background_color) != null
                  ? b
                  : void 0,
              catalog_feed_tag_name:
                (S =
                  (R = e.customizations) == null
                    ? void 0
                    : R.catalog_feed_tag_name) != null
                  ? S
                  : void 0,
              creative_stickers:
                e != null &&
                (L = e.customizations) != null &&
                L.creative_stickers
                  ? {
                      generated_sticker_ids:
                        (E = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (k = e.customizations) == null ||
                            (k = k.creative_stickers) == null
                            ? void 0
                            : k.generated_sticker_ids,
                        )) != null
                          ? E
                          : [],
                      uploaded_sticker_ids:
                        (I = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (T = e.customizations) == null ||
                            (T = T.creative_stickers) == null
                            ? void 0
                            : T.uploaded_sticker_ids,
                        )) != null
                          ? I
                          : [],
                    }
                  : void 0,
              font_name:
                (D = (x = e.customizations) == null ? void 0 : x.font_name) !=
                null
                  ? D
                  : void 0,
              hero_asset:
                (($ =
                  e == null ||
                  (P = e.customizations) == null ||
                  (P = P.hero_asset) == null ||
                  (P = P.selected_adgroup_ids) == null
                    ? void 0
                    : P.length) != null
                  ? $
                  : 0) > 0
                  ? {
                      selected_adgroup_ids: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (N = e.customizations) == null ||
                          (N = N.hero_asset) == null
                          ? void 0
                          : N.selected_adgroup_ids,
                      ),
                    }
                  : void 0,
              image_crop_style:
                (M = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsImageCropStyle"),
                  (w = e.customizations) == null ? void 0 : w.image_crop_style,
                )) != null
                  ? M
                  : void 0,
              is_shopping_links:
                (A =
                  (F = e.customizations) == null
                    ? void 0
                    : F.is_shopping_links) != null
                  ? A
                  : void 0,
              pe_carousel:
                (O = e.customizations) != null &&
                (O = O.pe_carousel) != null &&
                O.enroll_status
                  ? {
                      action_metadata: me ? { type: me } : void 0,
                      enroll_status:
                        e.customizations.pe_carousel.enroll_status &&
                        (B = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.pe_carousel.enroll_status,
                            "feature.customizations.pe_carousel.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? B
                          : void 0,
                    }
                  : void 0,
              placement_groups:
                (W = e.customizations) != null && W.placement_groups
                  ? {
                      horizontal:
                        (q = e.customizations) != null &&
                        (q = q.placement_groups) != null &&
                        (q = q.horizontal) != null &&
                        q.enroll_status
                          ? {
                              action_metadata: fe ? { type: fe } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.horizontal
                                  .enroll_status &&
                                (U = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.horizontal
                                      .enroll_status,
                                    "feature.customizations.placement_groups.horizontal.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? U
                                  : void 0,
                            }
                          : void 0,
                      square:
                        (V = e.customizations) != null &&
                        (V = V.placement_groups) != null &&
                        (V = V.square) != null &&
                        V.enroll_status
                          ? {
                              action_metadata: _e ? { type: _e } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.square
                                  .enroll_status &&
                                (H = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.square
                                      .enroll_status,
                                    "feature.customizations.placement_groups.square.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? H
                                  : void 0,
                            }
                          : void 0,
                      vertical:
                        (G = e.customizations) != null &&
                        (G = G.placement_groups) != null &&
                        (G = G.vertical) != null &&
                        G.enroll_status
                          ? {
                              action_metadata: pe ? { type: pe } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.vertical
                                  .enroll_status &&
                                (z = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.vertical
                                      .enroll_status,
                                    "feature.customizations.placement_groups.vertical.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? z
                                  : void 0,
                            }
                          : void 0,
                    }
                  : void 0,
              recomposition_type: ye
                ? {
                    horizontal: s(ye.horizontal),
                    square: s(ye.square),
                    vertical: s(ye.vertical),
                  }
                : void 0,
              shopping_links_randomized_order:
                (j =
                  (K = e.customizations) == null
                    ? void 0
                    : K.shopping_links_randomized_order) != null
                  ? j
                  : void 0,
              showcase_card_display:
                (Q = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsShowcaseCardDisplay"),
                  (X = e.customizations) == null
                    ? void 0
                    : X.showcase_card_display,
                )) != null
                  ? Q
                  : void 0,
              text_extraction:
                (Y = e.customizations) != null &&
                (Y = Y.text_extraction) != null &&
                Y.enroll_status
                  ? {
                      action_metadata: de ? { type: de } : void 0,
                      enroll_status:
                        e.customizations.text_extraction.enroll_status &&
                        (J = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.text_extraction.enroll_status,
                            "feature.customizations.text_extraction.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? J
                          : void 0,
                    }
                  : void 0,
              text_style:
                (Z = e.customizations) != null &&
                Z.text_style &&
                (ee = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsTextStyle"),
                  e.customizations.text_style,
                )) != null
                  ? ee
                  : void 0,
              text_translation_opt_out_languages:
                ((te =
                  e == null ||
                  (ne = e.customizations) == null ||
                  (ne = ne.text_translation_opt_out_languages) == null ||
                  (ne = ne.opt_out_languages) == null
                    ? void 0
                    : ne.length) != null
                  ? te
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (re = e.customizations) == null ||
                          (re = re.text_translation_opt_out_languages) == null
                          ? void 0
                          : re.opt_out_languages,
                      ),
                    }
                  : void 0,
              translate_voiceover_opt_out_languages:
                ((oe =
                  e == null ||
                  (ae = e.customizations) == null ||
                  (ae = ae.translate_voiceover_opt_out_languages) == null ||
                  (ae = ae.opt_out_languages) == null
                    ? void 0
                    : ae.length) != null
                  ? oe
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (ie = e.customizations) == null ||
                          (ie = ie.translate_voiceover_opt_out_languages) ==
                            null
                          ? void 0
                          : ie.opt_out_languages,
                      ),
                    }
                  : void 0,
              video_crop_style:
                (le = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsVideoCropStyle"),
                  (se = e.customizations) == null
                    ? void 0
                    : se.video_crop_style,
                )) != null
                  ? le
                  : void 0,
            })
          : void 0,
        enroll_status:
          e.enroll_status &&
          (ue = r("getJSEnumSafe")(
            r("AdCreativeFeatureEnrollStatus"),
            o("TypeCoercionUtils").coerceNonMaybeValue(
              e.enroll_status,
              "feature.enroll_status",
              i.id,
            ),
          )) != null
            ? ue
            : void 0,
      };
    }
    var d = new Set([
      "image_auto_crop",
      "image_uncrop",
      "video_auto_crop",
      "video_uncrop",
    ]);
    function m(e, t, n) {
      e == null || !d.has(e) || (n[e] = c(t));
    }
    function p(e, t, n) {
      switch (e) {
        case "image_animation":
          n.image_animation = c(t);
          break;
        case "image_background_gen":
          n.image_background_gen = c(t);
          break;
        case "image_brightness_and_contrast":
          n.image_brightness_and_contrast = c(t);
          break;
        case "image_enhancement":
          n.image_enhancement = c(t);
          break;
        case "image_templates":
          n.image_templates = c(t);
          break;
        case "image_touchups":
          n.image_touchups = c(t);
          break;
      }
    }
    function _(e, t, n) {
      switch (e) {
        case "video_filtering":
          n.video_filtering = c(t);
          break;
        case "video_highlight":
          n.video_highlight = c(t);
          break;
        case "video_highlights":
          n.video_highlights = c(t);
          break;
        case "video_to_image":
          n.video_to_image = c(t);
          break;
        case "video_voiceover":
          n.video_voiceover = c(t);
          break;
      }
    }
    function f(e, t, n) {
      switch (e) {
        case "text_optimizations":
          n.text_optimizations = c(t);
          break;
        case "text_translation":
          n.text_translation = c(t);
          break;
        case "image_text_translation":
          n.image_text_translation = c(t);
          break;
      }
    }
    function g(e, t, n) {
      switch (e) {
        case "media_order":
          n.media_order = c(t);
          break;
        case "media_liquidity_animated_image":
          n.media_liquidity_animated_image = c(t);
          break;
        case "media_type_automation":
          n.media_type_automation = c(t);
          break;
        case "carousel_to_video":
          n.carousel_to_video = c(t);
          break;
        case "multi_photo_to_video":
          n.multi_photo_to_video = c(t);
          break;
      }
    }
    function h(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        d,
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
        P = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(e);
      if (P == null) return null;
      var N = null,
        M = null,
        w = null,
        A = null,
        F = null,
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
        ge = {},
        he = {
          image_animation: null,
          image_background_gen: null,
          image_brightness_and_contrast: null,
          image_enhancement: null,
          image_templates: null,
          image_touchups: null,
        },
        ye = {
          video_filtering: null,
          video_highlight: null,
          video_highlights: null,
          video_to_image: null,
          video_voiceover: null,
        },
        Ce = {
          image_text_translation: null,
          text_optimizations: null,
          text_translation: null,
        },
        be = {
          carousel_to_video: null,
          media_liquidity_animated_image: null,
          media_order: null,
          media_type_automation: null,
          multi_photo_to_video: null,
        };
      return (
        P.forEach(function (e) {
          var t = o("enumUtils").coerceFromKey(
            e.name,
            r("AdsAPICreativeFeatureName"),
          );
          switch (
            (m(t, e.spec, ge),
            p(t, e.spec, he),
            _(t, e.spec, ye),
            f(t, e.spec, Ce),
            g(t, e.spec, be),
            t)
          ) {
            case "translate_voiceover":
              K = c(e.spec);
              break;
            case "inline_comment":
              M = c(e.spec);
              break;
            case "cv_transformation":
              w = c(e.spec);
              break;
            case "ig_glados_feed":
              A = c(e.spec);
              break;
            case "ig_video_native_subtitle":
              F = c(e.spec);
              break;
            case "standard_enhancements":
              O = c(e.spec);
              break;
            case "audio":
              B = c(e.spec);
              break;
            case "dha_optimization":
              W = c(e.spec);
              break;
            case "description_automation":
              q = c(e.spec);
              break;
            case "hide_price":
              U = c(e.spec);
              break;
            case "profile_card":
              V = c(e.spec);
              break;
            case "product_extensions":
              H = c(e.spec);
              break;
            case "standard_enhancements_catalog":
              G = c(e.spec);
              break;
            case "advantage_plus_creative":
              z = c(e.spec);
              break;
            case "show_destination_blurbs":
              j = c(e.spec);
              break;
            case "replace_media_text":
              Q = c(e.spec);
              break;
            case "reveal_details_over_time":
              X = c(e.spec);
              break;
            case "product_browsing":
              fe = c(e.spec);
              break;
            case "show_summary":
              Y = c(e.spec);
              break;
            case "product_metadata_automation":
              J = c(e.spec);
              break;
            case "app_highlights":
              Z = c(e.spec);
              break;
            case "site_extensions":
              ee = c(e.spec);
              break;
            case "feed_caption_optimization":
              te = c(e.spec);
              break;
            case "ads_with_benefits":
              ne = c(e.spec);
              break;
            case "adapt_to_placement":
              re = c(e.spec);
              break;
            case "add_text_overlay":
              N = c(e.spec);
              break;
            case "local_store_extension":
              oe = c(e.spec);
              break;
            case "enable_ncs_testimonials":
              _e = c(e.spec);
              break;
            case "enhance_cta":
              ae = c(e.spec);
              break;
            case "dynamic_partner_content":
              ie = c(e.spec);
              break;
            case "catalog_feed_tag":
              le = c(e.spec);
              break;
            case "pac_recomposition":
              se = c(e.spec);
              break;
            case "pac_relaxation":
              ue = c(e.spec);
              break;
            case "wa_mm_image_filtering":
              ce = c(e.spec);
              break;
            case "biz_ai":
              de = c(e.spec);
              break;
            case "creative_stickers":
              me = c(e.spec);
              break;
            case "generate_cta":
              pe = c(e.spec);
              break;
          }
        }),
        {
          adapt_to_placement: re != null ? re : void 0,
          add_text_overlay: N != null ? N : void 0,
          ads_with_benefits: ne != null ? ne : void 0,
          advantage_plus_creative: z != null ? z : void 0,
          app_highlights: Z != null ? Z : void 0,
          audio: B != null ? B : void 0,
          biz_ai: de != null ? de : void 0,
          carousel_to_video: (t = be.carousel_to_video) != null ? t : void 0,
          catalog_feed_tag: le != null ? le : void 0,
          creative_stickers: me != null ? me : void 0,
          cv_transformation: w != null ? w : void 0,
          description_automation: q != null ? q : void 0,
          dha_optimization: W != null ? W : void 0,
          dynamic_partner_content: ie != null ? ie : void 0,
          enable_ncs_testimonials: _e != null ? _e : void 0,
          enhance_cta: ae != null ? ae : void 0,
          feed_caption_optimization: te != null ? te : void 0,
          generate_cta: pe != null ? pe : void 0,
          hide_price: U != null ? U : void 0,
          ig_glados_feed: A != null ? A : void 0,
          ig_video_native_subtitle: F != null ? F : void 0,
          image_animation: (n = he.image_animation) != null ? n : void 0,
          image_auto_crop: (a = ge.image_auto_crop) != null ? a : void 0,
          image_background_gen:
            (i = he.image_background_gen) != null ? i : void 0,
          image_brightness_and_contrast:
            (l = he.image_brightness_and_contrast) != null ? l : void 0,
          image_enhancement: (s = he.image_enhancement) != null ? s : void 0,
          image_templates: (u = he.image_templates) != null ? u : void 0,
          image_text_translation:
            (d = Ce.image_text_translation) != null ? d : void 0,
          image_touchups: (h = he.image_touchups) != null ? h : void 0,
          image_uncrop: (y = ge.image_uncrop) != null ? y : void 0,
          inline_comment: M != null ? M : void 0,
          local_store_extension: oe != null ? oe : void 0,
          media_liquidity_animated_image:
            (C = be.media_liquidity_animated_image) != null ? C : void 0,
          media_order: (b = be.media_order) != null ? b : void 0,
          media_type_automation:
            (v = be.media_type_automation) != null ? v : void 0,
          multi_photo_to_video:
            (S = be.multi_photo_to_video) != null ? S : void 0,
          pac_recomposition: se != null ? se : void 0,
          pac_relaxation: ue != null ? ue : void 0,
          product_browsing: fe != null ? fe : void 0,
          product_extensions: H != null ? H : void 0,
          product_metadata_automation: J != null ? J : void 0,
          profile_card: V != null ? V : void 0,
          replace_media_text: Q != null ? Q : void 0,
          reveal_details_over_time: X != null ? X : void 0,
          show_destination_blurbs: j != null ? j : void 0,
          show_summary: Y != null ? Y : void 0,
          site_extensions: ee != null ? ee : void 0,
          standard_enhancements: O != null ? O : void 0,
          standard_enhancements_catalog: G != null ? G : void 0,
          text_optimizations: (R = Ce.text_optimizations) != null ? R : void 0,
          text_translation: (L = Ce.text_translation) != null ? L : void 0,
          translate_voiceover: K != null ? K : void 0,
          video_auto_crop: (E = ge.video_auto_crop) != null ? E : void 0,
          video_filtering: (k = ye.video_filtering) != null ? k : void 0,
          video_highlight: (I = ye.video_highlight) != null ? I : void 0,
          video_highlights: (T = ye.video_highlights) != null ? T : void 0,
          video_to_image: (D = ye.video_to_image) != null ? D : void 0,
          video_uncrop: (x = ge.video_uncrop) != null ? x : void 0,
          video_voiceover: ($ = ye.video_voiceover) != null ? $ : void 0,
          wa_mm_image_filtering: ce != null ? ce : void 0,
        }
      );
    }
    l.coerceGraphQLSpecToGraphAPI = e;
  },
  98,
);
