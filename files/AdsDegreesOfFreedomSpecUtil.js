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
          (n = g(e.creative_features_spec)) != null ? n : void 0,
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
      var t,
        n,
        a,
        l,
        u,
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
        ue,
        ce,
        de,
        me,
        pe,
        _e,
        fe,
        ge;
      if (e == null) return null;
      var he =
          (t = e.action_metadata) != null &&
          t.type &&
          (n = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.action_metadata.type,
          )) != null
            ? n
            : null,
        ye =
          (a = e.customizations) != null &&
          (a = a.text_extraction) != null &&
          (a = a.action_metadata) != null &&
          a.type &&
          (l = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.text_extraction.action_metadata.type,
          )) != null
            ? l
            : null,
        Ce =
          (u = e.customizations) != null &&
          (u = u.pe_carousel) != null &&
          (u = u.action_metadata) != null &&
          u.type &&
          (c = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.pe_carousel.action_metadata.type,
          )) != null
            ? c
            : null,
        be =
          (d = e.customizations) != null &&
          (d = d.placement_groups) != null &&
          (d = d.vertical) != null &&
          (d = d.action_metadata) != null &&
          d.type &&
          (m = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.placement_groups.vertical.action_metadata.type,
          )) != null
            ? m
            : null,
        ve =
          (p = e.customizations) != null &&
          (p = p.placement_groups) != null &&
          (p = p.square) != null &&
          (p = p.action_metadata) != null &&
          p.type &&
          (_ = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.placement_groups.square.action_metadata.type,
          )) != null
            ? _
            : null,
        Se =
          (f = e.customizations) != null &&
          (f = f.placement_groups) != null &&
          (f = f.horizontal) != null &&
          (f = f.action_metadata) != null &&
          f.type &&
          (g = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.placement_groups.horizontal.action_metadata.type,
          )) != null
            ? g
            : null,
        Re =
          (h = e.customizations) != null &&
          (h = h.aspect_ratio_config) != null &&
          (h = h.ar_4_5) != null &&
          (h = h.adapt) != null &&
          (h = h.action_metadata) != null &&
          h.type &&
          (y = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.aspect_ratio_config.ar_4_5.adapt.action_metadata
              .type,
          )) != null
            ? y
            : null,
        Le =
          (C = e.customizations) != null &&
          (C = C.aspect_ratio_config) != null &&
          (C = C.ar_9_16) != null &&
          (C = C.adapt) != null &&
          (C = C.action_metadata) != null &&
          C.type &&
          (b = r("getJSEnumSafe")(
            r("AdCreativeFeatureActionType"),
            e.customizations.aspect_ratio_config.ar_9_16.adapt.action_metadata
              .type,
          )) != null
            ? b
            : null,
        Ee = (v = e.customizations) == null ? void 0 : v.recomposition_type;
      return {
        action_metadata: he ? { type: he } : void 0,
        customizations: e.customizations
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              aspect_ratio_config:
                (S = e.customizations) != null && S.aspect_ratio_config
                  ? {
                      ar_4_5:
                        (R = e.customizations) != null &&
                        (R = R.aspect_ratio_config) != null &&
                        (R = R.ar_4_5) != null &&
                        (R = R.adapt) != null &&
                        R.enroll_status
                          ? {
                              adapt: {
                                action_metadata: Re ? { type: Re } : void 0,
                                enroll_status:
                                  e.customizations.aspect_ratio_config.ar_4_5
                                    .adapt.enroll_status &&
                                  (L = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureEnrollStatus"),
                                    o("TypeCoercionUtils").coerceNonMaybeValue(
                                      e.customizations.aspect_ratio_config
                                        .ar_4_5.adapt.enroll_status,
                                      "feature.customizations.aspect_ratio_config.ar_4_5.adapt.enroll_status",
                                      i.id,
                                    ),
                                  )) != null
                                    ? L
                                    : void 0,
                              },
                            }
                          : void 0,
                      ar_9_16:
                        (E = e.customizations) != null &&
                        (E = E.aspect_ratio_config) != null &&
                        (E = E.ar_9_16) != null &&
                        (E = E.adapt) != null &&
                        E.enroll_status
                          ? {
                              adapt: {
                                action_metadata: Le ? { type: Le } : void 0,
                                enroll_status:
                                  e.customizations.aspect_ratio_config.ar_9_16
                                    .adapt.enroll_status &&
                                  (k = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureEnrollStatus"),
                                    o("TypeCoercionUtils").coerceNonMaybeValue(
                                      e.customizations.aspect_ratio_config
                                        .ar_9_16.adapt.enroll_status,
                                      "feature.customizations.aspect_ratio_config.ar_9_16.adapt.enroll_status",
                                      i.id,
                                    ),
                                  )) != null
                                    ? k
                                    : void 0,
                              },
                            }
                          : void 0,
                    }
                  : void 0,
              background_color:
                (I =
                  (T = e.customizations) == null
                    ? void 0
                    : T.background_color) != null
                  ? I
                  : void 0,
              catalog_feed_tag_name:
                (D =
                  (x = e.customizations) == null
                    ? void 0
                    : x.catalog_feed_tag_name) != null
                  ? D
                  : void 0,
              creative_stickers:
                e != null &&
                ($ = e.customizations) != null &&
                $.creative_stickers
                  ? {
                      generated_sticker_ids:
                        (P = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (N = e.customizations) == null ||
                            (N = N.creative_stickers) == null
                            ? void 0
                            : N.generated_sticker_ids,
                        )) != null
                          ? P
                          : [],
                      uploaded_sticker_ids:
                        (M = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                          e == null ||
                            (w = e.customizations) == null ||
                            (w = w.creative_stickers) == null
                            ? void 0
                            : w.uploaded_sticker_ids,
                        )) != null
                          ? M
                          : [],
                    }
                  : void 0,
              font_name:
                (A = (F = e.customizations) == null ? void 0 : F.font_name) !=
                null
                  ? A
                  : void 0,
              hero_asset:
                ((O =
                  e == null ||
                  (B = e.customizations) == null ||
                  (B = B.hero_asset) == null ||
                  (B = B.selected_adgroup_ids) == null
                    ? void 0
                    : B.length) != null
                  ? O
                  : 0) > 0
                  ? {
                      selected_adgroup_ids: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (W = e.customizations) == null ||
                          (W = W.hero_asset) == null
                          ? void 0
                          : W.selected_adgroup_ids,
                      ),
                    }
                  : void 0,
              image_crop_style:
                (q = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsImageCropStyle"),
                  (U = e.customizations) == null ? void 0 : U.image_crop_style,
                )) != null
                  ? q
                  : void 0,
              is_shopping_links:
                (V =
                  (H = e.customizations) == null
                    ? void 0
                    : H.is_shopping_links) != null
                  ? V
                  : void 0,
              pe_carousel:
                (G = e.customizations) != null &&
                (G = G.pe_carousel) != null &&
                G.enroll_status
                  ? {
                      action_metadata: Ce ? { type: Ce } : void 0,
                      enroll_status:
                        e.customizations.pe_carousel.enroll_status &&
                        (z = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.pe_carousel.enroll_status,
                            "feature.customizations.pe_carousel.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? z
                          : void 0,
                    }
                  : void 0,
              placement_groups:
                (j = e.customizations) != null && j.placement_groups
                  ? {
                      horizontal:
                        (K = e.customizations) != null &&
                        (K = K.placement_groups) != null &&
                        (K = K.horizontal) != null &&
                        K.enroll_status
                          ? {
                              action_metadata: Se ? { type: Se } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.horizontal
                                  .enroll_status &&
                                (Q = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.horizontal
                                      .enroll_status,
                                    "feature.customizations.placement_groups.horizontal.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? Q
                                  : void 0,
                            }
                          : void 0,
                      square:
                        (X = e.customizations) != null &&
                        (X = X.placement_groups) != null &&
                        (X = X.square) != null &&
                        X.enroll_status
                          ? {
                              action_metadata: ve ? { type: ve } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.square
                                  .enroll_status &&
                                (Y = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.square
                                      .enroll_status,
                                    "feature.customizations.placement_groups.square.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? Y
                                  : void 0,
                            }
                          : void 0,
                      vertical:
                        (J = e.customizations) != null &&
                        (J = J.placement_groups) != null &&
                        (J = J.vertical) != null &&
                        J.enroll_status
                          ? {
                              action_metadata: be ? { type: be } : void 0,
                              enroll_status:
                                e.customizations.placement_groups.vertical
                                  .enroll_status &&
                                (Z = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  o("TypeCoercionUtils").coerceNonMaybeValue(
                                    e.customizations.placement_groups.vertical
                                      .enroll_status,
                                    "feature.customizations.placement_groups.vertical.enroll_status",
                                    i.id,
                                  ),
                                )) != null
                                  ? Z
                                  : void 0,
                            }
                          : void 0,
                    }
                  : void 0,
              recomposition_type: Ee
                ? {
                    horizontal: s(Ee.horizontal),
                    square: s(Ee.square),
                    vertical: s(Ee.vertical),
                  }
                : void 0,
              shopping_links_randomized_order:
                (ee =
                  (te = e.customizations) == null
                    ? void 0
                    : te.shopping_links_randomized_order) != null
                  ? ee
                  : void 0,
              showcase_card_display:
                (ne = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsShowcaseCardDisplay"),
                  (re = e.customizations) == null
                    ? void 0
                    : re.showcase_card_display,
                )) != null
                  ? ne
                  : void 0,
              text_extraction:
                (oe = e.customizations) != null &&
                (oe = oe.text_extraction) != null &&
                oe.enroll_status
                  ? {
                      action_metadata: ye ? { type: ye } : void 0,
                      enroll_status:
                        e.customizations.text_extraction.enroll_status &&
                        (ae = r("getJSEnumSafe")(
                          r("AdCreativeFeatureEnrollStatus"),
                          o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.customizations.text_extraction.enroll_status,
                            "feature.customizations.text_extraction.enroll_status",
                            i.id,
                          ),
                        )) != null
                          ? ae
                          : void 0,
                    }
                  : void 0,
              text_style:
                (ie = e.customizations) != null &&
                ie.text_style &&
                (le = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsTextStyle"),
                  e.customizations.text_style,
                )) != null
                  ? le
                  : void 0,
              text_translation_opt_out_languages:
                ((se =
                  e == null ||
                  (ue = e.customizations) == null ||
                  (ue = ue.text_translation_opt_out_languages) == null ||
                  (ue = ue.opt_out_languages) == null
                    ? void 0
                    : ue.length) != null
                  ? se
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (ce = e.customizations) == null ||
                          (ce = ce.text_translation_opt_out_languages) == null
                          ? void 0
                          : ce.opt_out_languages,
                      ),
                    }
                  : void 0,
              translate_voiceover_opt_out_languages:
                ((de =
                  e == null ||
                  (me = e.customizations) == null ||
                  (me = me.translate_voiceover_opt_out_languages) == null ||
                  (me = me.opt_out_languages) == null
                    ? void 0
                    : me.length) != null
                  ? de
                  : 0) > 0
                  ? {
                      opt_out_languages: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e == null ||
                          (pe = e.customizations) == null ||
                          (pe = pe.translate_voiceover_opt_out_languages) ==
                            null
                          ? void 0
                          : pe.opt_out_languages,
                      ),
                    }
                  : void 0,
              video_crop_style:
                (_e = r("getJSEnumSafe")(
                  r("AdCreativeFeatureCustomizationsVideoCropStyle"),
                  (fe = e.customizations) == null
                    ? void 0
                    : fe.video_crop_style,
                )) != null
                  ? _e
                  : void 0,
            })
          : void 0,
        enroll_status:
          e.enroll_status &&
          (ge = r("getJSEnumSafe")(
            r("AdCreativeFeatureEnrollStatus"),
            o("TypeCoercionUtils").coerceNonMaybeValue(
              e.enroll_status,
              "feature.enroll_status",
              i.id,
            ),
          )) != null
            ? ge
            : void 0,
      };
    }
    var c = new Set([
      "image_auto_crop",
      "image_uncrop",
      "video_auto_crop",
      "video_uncrop",
    ]);
    function d(e, t, n) {
      e == null || !c.has(e) || (n[e] = u(t));
    }
    function m(e, t, n) {
      switch (e) {
        case "image_animation":
          n.image_animation = u(t);
          break;
        case "image_background_gen":
          n.image_background_gen = u(t);
          break;
        case "image_brightness_and_contrast":
          n.image_brightness_and_contrast = u(t);
          break;
        case "image_enhancement":
          n.image_enhancement = u(t);
          break;
        case "image_templates":
          n.image_templates = u(t);
          break;
        case "image_touchups":
          n.image_touchups = u(t);
          break;
      }
    }
    function p(e, t, n) {
      switch (e) {
        case "video_filtering":
          n.video_filtering = u(t);
          break;
        case "video_highlight":
          n.video_highlight = u(t);
          break;
        case "video_highlights":
          n.video_highlights = u(t);
          break;
        case "video_to_image":
          n.video_to_image = u(t);
          break;
        case "video_voiceover":
          n.video_voiceover = u(t);
          break;
      }
    }
    function _(e, t, n) {
      switch (e) {
        case "text_optimizations":
          n.text_optimizations = u(t);
          break;
        case "text_translation":
          n.text_translation = u(t);
          break;
        case "image_text_translation":
          n.image_text_translation = u(t);
          break;
      }
    }
    function f(e, t, n) {
      switch (e) {
        case "media_order":
          n.media_order = u(t);
          break;
        case "media_liquidity_animated_image":
          n.media_liquidity_animated_image = u(t);
          break;
        case "media_type_automation":
          n.media_type_automation = u(t);
          break;
        case "carousel_to_video":
          n.carousel_to_video = u(t);
          break;
        case "multi_photo_to_video":
          n.multi_photo_to_video = u(t);
          break;
      }
    }
    function g(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        c,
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
            (d(t, e.spec, ge),
            m(t, e.spec, he),
            p(t, e.spec, ye),
            _(t, e.spec, Ce),
            f(t, e.spec, be),
            t)
          ) {
            case "translate_voiceover":
              K = u(e.spec);
              break;
            case "inline_comment":
              M = u(e.spec);
              break;
            case "cv_transformation":
              w = u(e.spec);
              break;
            case "ig_glados_feed":
              A = u(e.spec);
              break;
            case "ig_video_native_subtitle":
              F = u(e.spec);
              break;
            case "standard_enhancements":
              O = u(e.spec);
              break;
            case "audio":
              B = u(e.spec);
              break;
            case "dha_optimization":
              W = u(e.spec);
              break;
            case "description_automation":
              q = u(e.spec);
              break;
            case "hide_price":
              U = u(e.spec);
              break;
            case "profile_card":
              V = u(e.spec);
              break;
            case "product_extensions":
              H = u(e.spec);
              break;
            case "standard_enhancements_catalog":
              G = u(e.spec);
              break;
            case "advantage_plus_creative":
              z = u(e.spec);
              break;
            case "show_destination_blurbs":
              j = u(e.spec);
              break;
            case "replace_media_text":
              Q = u(e.spec);
              break;
            case "reveal_details_over_time":
              X = u(e.spec);
              break;
            case "product_browsing":
              fe = u(e.spec);
              break;
            case "show_summary":
              Y = u(e.spec);
              break;
            case "product_metadata_automation":
              J = u(e.spec);
              break;
            case "app_highlights":
              Z = u(e.spec);
              break;
            case "site_extensions":
              ee = u(e.spec);
              break;
            case "feed_caption_optimization":
              te = u(e.spec);
              break;
            case "ads_with_benefits":
              ne = u(e.spec);
              break;
            case "adapt_to_placement":
              re = u(e.spec);
              break;
            case "add_text_overlay":
              N = u(e.spec);
              break;
            case "local_store_extension":
              oe = u(e.spec);
              break;
            case "enable_ncs_testimonials":
              _e = u(e.spec);
              break;
            case "enhance_cta":
              ae = u(e.spec);
              break;
            case "dynamic_partner_content":
              ie = u(e.spec);
              break;
            case "catalog_feed_tag":
              le = u(e.spec);
              break;
            case "pac_recomposition":
              se = u(e.spec);
              break;
            case "pac_relaxation":
              ue = u(e.spec);
              break;
            case "wa_mm_image_filtering":
              ce = u(e.spec);
              break;
            case "biz_ai":
              de = u(e.spec);
              break;
            case "creative_stickers":
              me = u(e.spec);
              break;
            case "generate_cta":
              pe = u(e.spec);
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
          image_templates: (c = he.image_templates) != null ? c : void 0,
          image_text_translation:
            (g = Ce.image_text_translation) != null ? g : void 0,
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
