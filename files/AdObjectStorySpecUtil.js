__d(
  "AdObjectStorySpecUtil",
  [
    "AdsImageOverlayCustomTextTypes",
    "AdsInstagramUserIdMigrationUtils",
    "ApiObjectStorySpecFormatOption",
    "BrandedContentSharedToSponsorStatus",
    "BrandedContentSponsorRelationship",
    "CustomOverlayBackgroundOpacity",
    "CustomOverlayOptions",
    "CustomOverlayVideoPositions",
    "CustomOverlayVideoTemplates",
    "DynamicAdsImageOverlayPositions",
    "DynamicAdsImageOverlayTemplates",
    "DynamicAdsImageOverlayTextFonts",
    "DynamicAdsImageOverlayTextTypes",
    "DynamicAdsImageOverlayThemeColors",
    "DynamicImageLayerCroppingOptions",
    "DynamicImageLayerFrameOverlayBlendingModes",
    "DynamicImageLayerFrameSources",
    "DynamicImageLayerImageSources",
    "DynamicImageLayerOverlayPositions",
    "DynamicImageLayerPaddingOptions",
    "DynamicImageLayerTextFonts",
    "DynamicImageLayerTextOverlayContentTypes",
    "DynamicImageLayerTextOverlayShapes",
    "DynamicImageLayerTypes",
    "ShareAttachmentStyles",
    "TypeCoercionUtils",
    "VideoThumbnailSource",
    "XFBCTMSMCProductDataDecisionUtils.facebook",
    "XFBCTMSMCProductDataSourceUtils.facebook",
    "enumUtils",
    "getJSEnumSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (e != null)
        return o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
          e.map(function (e) {
            var n, r;
            return {
              element_child_index: o("TypeCoercionUtils").coerceNonMaybeValue(
                e.element_child_index,
                t + ".element_child_index",
                i.id,
              ),
              element_crops:
                (n = e.element_crops) != null &&
                n.ad_image_crops_per_dimension_spec
                  ? o("TypeCoercionUtils").coerceObjectToUndefined(
                      (r = e.element_crops) == null
                        ? void 0
                        : r.ad_image_crops_per_dimension_spec,
                    )
                  : void 0,
              element_id: o("TypeCoercionUtils").coerceNonMaybeValue(
                e.element_id,
                t + ".element_id",
                i.id,
              ),
            };
          }),
        );
    }
    function s(t) {
      var n,
        a,
        l,
        s,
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
        x;
      if (t != null)
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          additional_image_index:
            (n = t == null ? void 0 : t.additional_image_index) != null
              ? n
              : void 0,
          attachment_style:
            (a = r("getJSEnumSafe")(
              r("ShareAttachmentStyles"),
              t == null ? void 0 : t.attachment_style,
            )) != null
              ? a
              : void 0,
          branded_content_shared_to_sponsor_status: void 0,
          branded_content_sponsor_page_id:
            (l = t == null ? void 0 : t.branded_content_sponsor_page_id) != null
              ? l
              : void 0,
          branded_content_sponsor_relationship:
            (s = t == null ? void 0 : t.branded_content_sponsor_relationship) !=
            null
              ? s
              : void 0,
          call_to_action:
            (u =
              t == null || (c = t.call_to_action) == null
                ? void 0
                : c.call_to_action_spec) != null
              ? u
              : void 0,
          caption: (d = t == null ? void 0 : t.caption) != null ? d : void 0,
          child_attachments:
            t != null && t.child_attachments
              ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                  t == null || (m = t.child_attachments) == null
                    ? void 0
                    : m.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.child_attachment_spec,
                          "object_story_spec.link_data.child_attachments[].child_attachment_spec",
                          i.id,
                        );
                      }),
                )
              : void 0,
          collection_thumbnails: e(
            t == null ? void 0 : t.collection_thumbnails,
            "object_story_spec.link_data.collection_thumbnails[]",
          ),
          custom_overlay_spec:
            (t == null || (p = t.custom_overlay_spec) == null
              ? void 0
              : p.custom_overlay_specification) != null
              ? o("TypeCoercionUtils").coerceObjectToUndefined(
                  t == null || (_ = t.custom_overlay_spec) == null
                    ? void 0
                    : _.custom_overlay_specification,
                )
              : void 0,
          customization_rules_spec:
            t != null && t.customization_rules_spec
              ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                  t == null || (f = t.customization_rules_spec) == null
                    ? void 0
                    : f.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          e == null
                            ? void 0
                            : e.customization_rules_specification,
                          "object_story_spec.link_data.customization_rules_spec[].customization_rules_specification",
                          i.id,
                        );
                      }),
                )
              : void 0,
          description:
            (g = t == null ? void 0 : t.description) != null ? g : void 0,
          event_id: (h = t == null ? void 0 : t.event_id) != null ? h : void 0,
          image_crops:
            (t == null || (y = t.image_crops_per_dimension) == null
              ? void 0
              : y.ad_image_crops_per_dimension_spec) != null
              ? o("TypeCoercionUtils").coerceObjectToUndefined(
                  t == null || (C = t.image_crops_per_dimension) == null
                    ? void 0
                    : C.ad_image_crops_per_dimension_spec,
                )
              : void 0,
          image_hash:
            (b = t == null ? void 0 : t.image_hash) != null ? b : void 0,
          link: (v = t == null ? void 0 : t.link) != null ? v : void 0,
          message: (S = t == null ? void 0 : t.message) != null ? S : void 0,
          multi_share_end_card:
            (R = t == null ? void 0 : t.multi_share_end_card) != null
              ? R
              : void 0,
          multi_share_optimized:
            (L = t == null ? void 0 : t.multi_share_optimized) != null
              ? L
              : void 0,
          name: (E = t == null ? void 0 : t.name) != null ? E : void 0,
          offer_id: (k = t == null ? void 0 : t.offer_id) != null ? k : void 0,
          page_welcome_message: t == null ? void 0 : t.page_welcome_message,
          phone_data_id:
            (I = t == null ? void 0 : t.phone_data_id) != null ? I : void 0,
          picture: (T = t == null ? void 0 : t.picture) != null ? T : void 0,
          post_click_configuration:
            t != null &&
            (D = t.post_click_configuration) != null &&
            D.post_click_configuration_specification
              ? o("TypeCoercionUtils").coerceObjectToUndefined(
                  t.post_click_configuration
                    .post_click_configuration_specification,
                )
              : void 0,
          product_discount_id:
            (x = t == null ? void 0 : t.product_discount_id) != null
              ? x
              : void 0,
          retailer_item_ids: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
            t == null ? void 0 : t.retailer_item_ids,
          ),
        });
    }
    function u(e) {
      var t, n, o, a, i, l, s, u, c;
      if (e != null)
        return {
          branded_content_shared_to_sponsor_status:
            (t = r("getJSEnumSafe")(
              r("BrandedContentSharedToSponsorStatus"),
              e == null ? void 0 : e.branded_content_shared_to_sponsor_status,
            )) != null
              ? t
              : void 0,
          branded_content_sponsor_page_id:
            (n = e == null ? void 0 : e.branded_content_sponsor_page_id) != null
              ? n
              : void 0,
          branded_content_sponsor_relationship:
            (o = r("getJSEnumSafe")(
              r("BrandedContentSponsorRelationship"),
              e == null ? void 0 : e.branded_content_sponsor_relationship,
            )) != null
              ? o
              : void 0,
          call_to_action:
            (a =
              e == null || (i = e.call_to_action) == null
                ? void 0
                : i.call_to_action_spec) != null
              ? a
              : void 0,
          caption: (l = e == null ? void 0 : e.caption) != null ? l : void 0,
          image_hash:
            (s = e == null ? void 0 : e.image_hash) != null ? s : void 0,
          page_welcome_message:
            (u = e == null ? void 0 : e.page_welcome_message) != null
              ? u
              : void 0,
          url: (c = e == null ? void 0 : e.url) != null ? c : void 0,
        };
    }
    function c(t) {
      var n,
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
        ue,
        ce,
        de,
        me,
        pe,
        _e,
        fe,
        ge,
        he,
        ye,
        Ce,
        be,
        ve,
        Se,
        Re,
        Le,
        Ee,
        ke,
        Ie,
        Te,
        De,
        xe,
        $e,
        Pe,
        Ne,
        Me,
        we,
        Ae,
        Fe,
        Oe,
        Be,
        We,
        qe,
        Ue,
        Ve,
        He,
        Ge,
        ze,
        je,
        Ke,
        Qe,
        Xe,
        Ye,
        Je,
        Ze,
        et,
        tt,
        nt,
        rt,
        ot,
        at,
        it,
        lt,
        st,
        ut,
        ct,
        dt,
        mt,
        pt,
        _t,
        ft,
        gt,
        ht,
        yt,
        Ct,
        bt,
        vt,
        St,
        Rt,
        Lt,
        Et,
        kt,
        It,
        Tt,
        Dt,
        xt,
        $t,
        Pt,
        Nt,
        Mt,
        wt,
        At,
        Ft,
        Ot,
        Bt,
        Wt,
        qt,
        Ut,
        Vt,
        Ht,
        Gt,
        zt,
        jt,
        Kt,
        Qt,
        Xt,
        Yt,
        Jt,
        Zt = t.object_story_spec,
        en =
          ((n =
            Zt == null || (a = Zt.product_data) == null ? void 0 : a.length) !=
          null
            ? n
            : 0) > 0 && !r("justknobx")._("8396");
      return Zt != null
        ? o("TypeCoercionUtils").coerceObjectToUndefined({
            instagram_actor_id:
              (l = Zt == null ? void 0 : Zt.instagram_actor_id) != null
                ? l
                : void 0,
            instagram_user_id:
              (c = o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(
                Zt == null ? void 0 : Zt.instagram_user_id,
              )) != null
                ? c
                : void 0,
            link_data: s(Zt == null ? void 0 : Zt.link_data),
            page_id:
              (d = Zt == null || (m = Zt.page) == null ? void 0 : m.node_id) !=
              null
                ? d
                : void 0,
            photo_data: u(Zt == null ? void 0 : Zt.photo_data),
            product_data: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
              ((p = Zt == null ? void 0 : Zt.product_data) != null
                ? p
                : []
              ).map(function (e) {
                var t,
                  n = en
                    ? o("XFBCTMSMCProductDataDecisionUtils.facebook").toJSEnum(
                        e.product_decision,
                      )
                    : null;
                return babelHelpers.extends(
                  {},
                  n != null ? { product_decision: n } : null,
                  {
                    product_id: (t = e.product_id) != null ? t : "0",
                    product_source: o(
                      "XFBCTMSMCProductDataSourceUtils.facebook",
                    ).toJSEnum(e.product_source),
                  },
                );
              }),
            ),
            template_data:
              (Zt == null ? void 0 : Zt.template_data) != null
                ? o("TypeCoercionUtils").coerceObjectToUndefined({
                    ad_context:
                      (_ =
                        Zt == null || (f = Zt.template_data) == null
                          ? void 0
                          : f.ad_context) != null
                        ? _
                        : void 0,
                    additional_image_index:
                      (g =
                        Zt == null || (h = Zt.template_data) == null
                          ? void 0
                          : h.additional_image_index) != null
                        ? g
                        : void 0,
                    attachment_style:
                      (y = r("getJSEnumSafe")(
                        r("ShareAttachmentStyles"),
                        Zt == null || (C = Zt.template_data) == null
                          ? void 0
                          : C.attachment_style,
                      )) != null
                        ? y
                        : void 0,
                    automated_product_tags:
                      (b =
                        Zt == null || (v = Zt.template_data) == null
                          ? void 0
                          : v.automated_product_tags) != null
                        ? b
                        : void 0,
                    boosted_product_set_id:
                      (S =
                        Zt == null || (R = Zt.template_data) == null
                          ? void 0
                          : R.boosted_product_set_id) != null
                        ? S
                        : void 0,
                    branded_content_shared_to_sponsor_status:
                      (Zt == null || (L = Zt.template_data) == null
                        ? void 0
                        : L.branded_content_shared_to_sponsor_status) != null
                        ? o("enumUtils").coerceFromKey(
                            Zt == null || (E = Zt.template_data) == null
                              ? void 0
                              : E.branded_content_shared_to_sponsor_status,
                            r("BrandedContentSharedToSponsorStatus"),
                          )
                        : void 0,
                    branded_content_sponsor_page_id:
                      (k =
                        Zt == null || (I = Zt.link_data) == null
                          ? void 0
                          : I.branded_content_sponsor_page_id) != null
                        ? k
                        : void 0,
                    branded_content_sponsor_relationship:
                      (Zt == null || (T = Zt.template_data) == null
                        ? void 0
                        : T.branded_content_sponsor_relationship) != null
                        ? o("enumUtils").coerceFromKey(
                            Zt == null || (D = Zt.template_data) == null
                              ? void 0
                              : D.branded_content_sponsor_relationship,
                            r("BrandedContentSponsorRelationship"),
                          )
                        : void 0,
                    call_to_action:
                      (x =
                        Zt == null ||
                        ($ = Zt.template_data) == null ||
                        ($ = $.call_to_action) == null
                          ? void 0
                          : $.call_to_action_spec) != null
                        ? x
                        : void 0,
                    caption:
                      (P =
                        Zt == null || (N = Zt.template_data) == null
                          ? void 0
                          : N.caption) != null
                        ? P
                        : void 0,
                    child_attachments: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null ||
                        (M = Zt.template_data) == null ||
                        (M = M.child_attachments) == null
                        ? void 0
                        : M.map(function (e) {
                            return o("TypeCoercionUtils").coerceNonMaybeValue(
                              e.child_attachment_spec,
                              "object_story_spec.template_data.child_attachments[].child_attachment_spec",
                              i.id,
                            );
                          }),
                    ),
                    collection_thumbnails: e(
                      Zt == null || (w = Zt.template_data) == null
                        ? void 0
                        : w.collection_thumbnails,
                      "object_story_spec.template_data.collection_thumbnails[]",
                    ),
                    custom_overlay_spec:
                      (Zt == null ||
                      (A = Zt.template_data) == null ||
                      (A = A.custom_overlay_spec) == null
                        ? void 0
                        : A.custom_overlay_specification) != null
                        ? o("TypeCoercionUtils").coerceObjectToUndefined(
                            Zt == null ||
                              (F = Zt.template_data) == null ||
                              (F = F.custom_overlay_spec) == null
                              ? void 0
                              : F.custom_overlay_specification,
                          )
                        : void 0,
                    customization_rules_spec: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null ||
                        (O = Zt.template_data) == null ||
                        (O = O.customization_rules_spec) == null
                        ? void 0
                        : O.map(function (e) {
                            return o("TypeCoercionUtils").coerceNonMaybeValue(
                              e == null
                                ? void 0
                                : e.customization_rules_specification,
                              "object_story_spec.template_data.customization_rules_spec[].customization_rules_specification",
                              i.id,
                            );
                          }),
                    ),
                    description:
                      (B =
                        Zt == null || (W = Zt.template_data) == null
                          ? void 0
                          : W.description) != null
                        ? B
                        : void 0,
                    disclaimer_text:
                      (q =
                        Zt == null || (U = Zt.template_data) == null
                          ? void 0
                          : U.disclaimer_text) != null
                        ? q
                        : void 0,
                    event_id:
                      (V =
                        Zt == null || (H = Zt.template_data) == null
                          ? void 0
                          : H.event_id) != null
                        ? V
                        : void 0,
                    force_single_link:
                      (G =
                        Zt == null || (z = Zt.template_data) == null
                          ? void 0
                          : z.force_single_link) != null
                        ? G
                        : void 0,
                    format_option:
                      (Zt == null || (j = Zt.template_data) == null
                        ? void 0
                        : j.format_option) != null
                        ? o("enumUtils").coerce(
                            Zt == null || (K = Zt.template_data) == null
                              ? void 0
                              : K.format_option,
                            r("ApiObjectStorySpecFormatOption"),
                          )
                        : void 0,
                    image_crops:
                      (Zt == null ||
                      (Q = Zt.template_data) == null ||
                      (Q = Q.image_crops_per_dimension) == null
                        ? void 0
                        : Q.ad_image_crops_per_dimension_spec) != null
                        ? o("TypeCoercionUtils").coerceObjectToUndefined(
                            Zt == null ||
                              (X = Zt.template_data) == null ||
                              (X = X.image_crops_per_dimension) == null
                              ? void 0
                              : X.ad_image_crops_per_dimension_spec,
                          )
                        : void 0,
                    image_hash:
                      (Y =
                        Zt == null || (J = Zt.template_data) == null
                          ? void 0
                          : J.image_hash) != null
                        ? Y
                        : void 0,
                    image_layer_specs:
                      (Zt == null || (Z = Zt.template_data) == null
                        ? void 0
                        : Z.image_layer_specs) != null
                        ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                            Zt == null ||
                              (ee = Zt.template_data) == null ||
                              (ee = ee.image_layer_specs) == null
                              ? void 0
                              : ee.map(function (e) {
                                  var t,
                                    n,
                                    a,
                                    i,
                                    l,
                                    s,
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
                                    T;
                                  return {
                                    blending_mode:
                                      (t = r("getJSEnumSafe")(
                                        r(
                                          "DynamicImageLayerFrameOverlayBlendingModes",
                                        ),
                                        e == null ? void 0 : e.blending_mode,
                                      )) != null
                                        ? t
                                        : void 0,
                                    content:
                                      (e == null ? void 0 : e.content) != null
                                        ? {
                                            auto_show_enroll_status:
                                              (n =
                                                e == null ||
                                                (a = e.content) == null
                                                  ? void 0
                                                  : a.auto_show_enroll_status) !=
                                              null
                                                ? n
                                                : void 0,
                                            high_price:
                                              (i =
                                                e == null ||
                                                (l = e.content) == null
                                                  ? void 0
                                                  : l.high_price) != null
                                                ? i
                                                : void 0,
                                            low_price:
                                              (s =
                                                e == null ||
                                                (u = e.content) == null
                                                  ? void 0
                                                  : u.low_price) != null
                                                ? s
                                                : void 0,
                                            price:
                                              (c =
                                                e == null ||
                                                (d = e.content) == null
                                                  ? void 0
                                                  : d.price) != null
                                                ? c
                                                : void 0,
                                            type:
                                              (m = r("getJSEnumSafe")(
                                                r(
                                                  "DynamicImageLayerTextOverlayContentTypes",
                                                ),
                                                e == null ||
                                                  (p = e.content) == null
                                                  ? void 0
                                                  : p.type,
                                              )) != null
                                                ? m
                                                : void 0,
                                            types: o(
                                              "TypeCoercionUtils",
                                            ).coerceEmptyArrayToUndefined(
                                              e == null ||
                                                (_ = e.content) == null ||
                                                (_ = _.types) == null
                                                ? void 0
                                                : _.map(function (e) {
                                                    var t;
                                                    return (t = r(
                                                      "getJSEnumSafe",
                                                    )(
                                                      r(
                                                        "DynamicImageLayerTextOverlayContentTypes",
                                                      ),
                                                      e,
                                                    )) != null
                                                      ? t
                                                      : void 0;
                                                  }),
                                            ),
                                          }
                                        : void 0,
                                    crop_image:
                                      (f = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.crop_image,
                                        r("DynamicImageLayerCroppingOptions"),
                                      )) != null
                                        ? f
                                        : void 0,
                                    frame_auto_show_enroll_status:
                                      (g =
                                        e == null
                                          ? void 0
                                          : e.frame_auto_show_enroll_status) !=
                                      null
                                        ? g
                                        : void 0,
                                    frame_image_hash:
                                      (h =
                                        e == null
                                          ? void 0
                                          : e.frame_image_hash) != null
                                        ? h
                                        : void 0,
                                    frame_source:
                                      (y = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.frame_source,
                                        r("DynamicImageLayerFrameSources"),
                                      )) != null
                                        ? y
                                        : void 0,
                                    image_source:
                                      (C = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.image_source,
                                        r("DynamicImageLayerImageSources"),
                                      )) != null
                                        ? C
                                        : void 0,
                                    layer_type:
                                      (b = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.layer_type,
                                        r("DynamicImageLayerTypes"),
                                      )) != null
                                        ? b
                                        : void 0,
                                    opacity:
                                      (v = e == null ? void 0 : e.opacity) !=
                                      null
                                        ? v
                                        : void 0,
                                    overlay_position:
                                      (S = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.overlay_position,
                                        r("DynamicImageLayerOverlayPositions"),
                                      )) != null
                                        ? S
                                        : void 0,
                                    overlay_shape:
                                      (R = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.overlay_shape,
                                        r("DynamicImageLayerTextOverlayShapes"),
                                      )) != null
                                        ? R
                                        : void 0,
                                    pad_image:
                                      (L = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.pad_image,
                                        r("DynamicImageLayerPaddingOptions"),
                                      )) != null
                                        ? L
                                        : void 0,
                                    scale:
                                      (E = e == null ? void 0 : e.scale) != null
                                        ? E
                                        : void 0,
                                    shape_color:
                                      (k =
                                        e == null ? void 0 : e.shape_color) !=
                                      null
                                        ? k
                                        : void 0,
                                    text_color:
                                      (I = e == null ? void 0 : e.text_color) !=
                                      null
                                        ? I
                                        : void 0,
                                    text_font:
                                      (T = o("enumUtils").coerceFromKey(
                                        e == null ? void 0 : e.text_font,
                                        r("DynamicImageLayerTextFonts"),
                                      )) != null
                                        ? T
                                        : void 0,
                                  };
                                }),
                          )
                        : void 0,
                    image_overlay_spec:
                      (Zt == null || (te = Zt.template_data) == null
                        ? void 0
                        : te.image_overlay_spec) != null
                        ? {
                            custom_text_type:
                              (ne = r("getJSEnumSafe")(
                                r("AdsImageOverlayCustomTextTypes"),
                                Zt == null ||
                                  (re = Zt.template_data) == null ||
                                  (re = re.image_overlay_spec) == null
                                  ? void 0
                                  : re.custom_text_type,
                              )) != null
                                ? ne
                                : void 0,
                            float_with_margin:
                              (oe =
                                Zt == null ||
                                (ae = Zt.template_data) == null ||
                                (ae = ae.image_overlay_spec) == null
                                  ? void 0
                                  : ae.float_with_margin) != null
                                ? oe
                                : void 0,
                            overlay_template:
                              (ie = r("getJSEnumSafe")(
                                r("DynamicAdsImageOverlayTemplates"),
                                Zt == null ||
                                  (le = Zt.template_data) == null ||
                                  (le = le.image_overlay_spec) == null
                                  ? void 0
                                  : le.overlay_template,
                              )) != null
                                ? ie
                                : void 0,
                            position:
                              (se = r("getJSEnumSafe")(
                                r("DynamicAdsImageOverlayPositions"),
                                Zt == null ||
                                  (ue = Zt.template_data) == null ||
                                  (ue = ue.image_overlay_spec) == null
                                  ? void 0
                                  : ue.position,
                              )) != null
                                ? se
                                : void 0,
                            text_font:
                              (ce = r("getJSEnumSafe")(
                                r("DynamicAdsImageOverlayTextFonts"),
                                Zt == null ||
                                  (de = Zt.template_data) == null ||
                                  (de = de.image_overlay_spec) == null
                                  ? void 0
                                  : de.text_font,
                              )) != null
                                ? ce
                                : void 0,
                            text_template_tags: o(
                              "TypeCoercionUtils",
                            ).coerceEmptyArrayToUndefined(
                              Zt == null ||
                                (me = Zt.template_data) == null ||
                                (me = me.image_overlay_spec) == null
                                ? void 0
                                : me.text_template_tags,
                            ),
                            text_type:
                              (pe = r("getJSEnumSafe")(
                                r("DynamicAdsImageOverlayTextTypes"),
                                Zt == null ||
                                  (_e = Zt.template_data) == null ||
                                  (_e = _e.image_overlay_spec) == null
                                  ? void 0
                                  : _e.text_type,
                              )) != null
                                ? pe
                                : void 0,
                            theme_color:
                              (fe = r("getJSEnumSafe")(
                                r("DynamicAdsImageOverlayThemeColors"),
                                Zt == null ||
                                  (ge = Zt.template_data) == null ||
                                  (ge = ge.image_overlay_spec) == null
                                  ? void 0
                                  : ge.theme_color,
                              )) != null
                                ? fe
                                : void 0,
                          }
                        : void 0,
                    is_local_expansion:
                      (he =
                        Zt == null || (ye = Zt.template_data) == null
                          ? void 0
                          : ye.is_local_expansion) != null
                        ? he
                        : void 0,
                    link:
                      (Ce =
                        Zt == null || (be = Zt.template_data) == null
                          ? void 0
                          : be.link) != null
                        ? Ce
                        : void 0,
                    message:
                      (ve =
                        Zt == null || (Se = Zt.template_data) == null
                          ? void 0
                          : Se.message) != null
                        ? ve
                        : void 0,
                    multi_share_end_card:
                      (Re =
                        Zt == null || (Le = Zt.template_data) == null
                          ? void 0
                          : Le.multi_share_end_card) != null
                        ? Re
                        : void 0,
                    multi_share_optimized:
                      (Ee =
                        Zt == null || (ke = Zt.template_data) == null
                          ? void 0
                          : ke.multi_share_optimized) != null
                        ? Ee
                        : void 0,
                    name:
                      (Ie =
                        Zt == null || (Te = Zt.template_data) == null
                          ? void 0
                          : Te.name) != null
                        ? Ie
                        : void 0,
                    offer_id:
                      (De =
                        Zt == null || (xe = Zt.template_data) == null
                          ? void 0
                          : xe.offer_id) != null
                        ? De
                        : void 0,
                    page_welcome_message:
                      ($e =
                        Zt == null || (Pe = Zt.template_data) == null
                          ? void 0
                          : Pe.page_welcome_message) != null
                        ? $e
                        : void 0,
                    picture:
                      (Ne =
                        Zt == null || (Me = Zt.template_data) == null
                          ? void 0
                          : Me.picture) != null
                        ? Ne
                        : void 0,
                    post_click_configuration:
                      Zt != null &&
                      (we = Zt.template_data) != null &&
                      (we = we.post_click_configuration) != null &&
                      we.post_click_configuration_specification
                        ? o("TypeCoercionUtils").coerceObjectToUndefined(
                            Zt.template_data.post_click_configuration
                              .post_click_configuration_specification,
                          )
                        : void 0,
                    preferred_image_tags: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null || (Ae = Zt.template_data) == null
                        ? void 0
                        : Ae.preferred_image_tags,
                    ),
                    preferred_video_tags: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null || (Fe = Zt.template_data) == null
                        ? void 0
                        : Fe.preferred_video_tags,
                    ),
                    product_discount_id:
                      (Oe =
                        Zt == null || (Be = Zt.template_data) == null
                          ? void 0
                          : Be.product_discount_id) != null
                        ? Oe
                        : void 0,
                    retailer_item_ids: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null || (We = Zt.template_data) == null
                        ? void 0
                        : We.retailer_item_ids,
                    ),
                    show_multiple_images:
                      (qe =
                        Zt == null || (Ue = Zt.template_data) == null
                          ? void 0
                          : Ue.show_multiple_images) != null
                        ? qe
                        : void 0,
                    smart_pse_enabled:
                      (Ve =
                        Zt == null || (He = Zt.template_data) == null
                          ? void 0
                          : He.smart_pse_enabled) != null
                        ? Ve
                        : void 0,
                    static_fallback_spec:
                      (Zt == null || (Ge = Zt.template_data) == null
                        ? void 0
                        : Ge.static_fallback_spec) != null
                        ? {
                            call_to_action:
                              (ze =
                                Zt == null ||
                                (je = Zt.template_data) == null ||
                                (je = je.static_fallback_spec) == null ||
                                (je = je.call_to_action) == null
                                  ? void 0
                                  : je.call_to_action_spec) != null
                                ? ze
                                : void 0,
                            description:
                              (Ke =
                                Zt == null || (Qe = Zt.template_data) == null
                                  ? void 0
                                  : Qe.description) != null
                                ? Ke
                                : void 0,
                            image_hash:
                              (Xe =
                                Zt == null || (Ye = Zt.template_data) == null
                                  ? void 0
                                  : Ye.image_hash) != null
                                ? Xe
                                : void 0,
                            link:
                              (Je =
                                Zt == null || (Ze = Zt.template_data) == null
                                  ? void 0
                                  : Ze.link) != null
                                ? Je
                                : void 0,
                            message:
                              (et =
                                Zt == null || (tt = Zt.template_data) == null
                                  ? void 0
                                  : tt.message) != null
                                ? et
                                : void 0,
                            name:
                              (nt =
                                Zt == null || (rt = Zt.template_data) == null
                                  ? void 0
                                  : rt.name) != null
                                ? nt
                                : void 0,
                          }
                        : void 0,
                    use_flexible_image_aspect_ratio:
                      (ot =
                        Zt == null || (at = Zt.template_data) == null
                          ? void 0
                          : at.use_flexible_image_aspect_ratio) != null
                        ? ot
                        : void 0,
                  })
                : void 0,
            text_data:
              (Zt == null ? void 0 : Zt.text_data) != null
                ? {
                    message:
                      (it =
                        Zt == null || (lt = Zt.text_data) == null
                          ? void 0
                          : lt.message) != null
                        ? it
                        : void 0,
                  }
                : void 0,
            threads_user_id:
              (st = Zt == null ? void 0 : Zt.threads_user_id) != null
                ? st
                : void 0,
            video_data:
              (Zt == null ? void 0 : Zt.video_data) != null
                ? o("TypeCoercionUtils").coerceObjectToUndefined({
                    additional_image_index:
                      (ut =
                        Zt == null || (ct = Zt.video_data) == null
                          ? void 0
                          : ct.additional_image_index) != null
                        ? ut
                        : void 0,
                    branded_content_shared_to_sponsor_status:
                      (dt = r("getJSEnumSafe")(
                        r("BrandedContentSharedToSponsorStatus"),
                        Zt == null || (mt = Zt.video_data) == null
                          ? void 0
                          : mt.branded_content_shared_to_sponsor_status,
                      )) != null
                        ? dt
                        : void 0,
                    branded_content_sponsor_page_id:
                      (pt =
                        Zt == null || (_t = Zt.video_data) == null
                          ? void 0
                          : _t.branded_content_sponsor_page_id) != null
                        ? pt
                        : void 0,
                    branded_content_sponsor_relationship:
                      (ft = r("getJSEnumSafe")(
                        r("BrandedContentSponsorRelationship"),
                        Zt == null || (gt = Zt.video_data) == null
                          ? void 0
                          : gt.branded_content_sponsor_relationship,
                      )) != null
                        ? ft
                        : void 0,
                    call_to_action:
                      (ht =
                        Zt == null ||
                        (yt = Zt.video_data) == null ||
                        (yt = yt.call_to_action) == null
                          ? void 0
                          : yt.call_to_action_spec) != null
                        ? ht
                        : void 0,
                    caption_ids:
                      (Ct = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        Zt == null || (bt = Zt.video_data) == null
                          ? void 0
                          : bt.caption_ids,
                      )) != null
                        ? Ct
                        : void 0,
                    collection_thumbnails: e(
                      Zt == null || (vt = Zt.video_data) == null
                        ? void 0
                        : vt.collection_thumbnails,
                      "object_story_spec.video_data.collection_thumbnails[]",
                    ),
                    custom_overlay_spec:
                      Zt != null &&
                      (St = Zt.video_data) != null &&
                      St.custom_overlay_spec
                        ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                            Zt == null || (Rt = Zt.video_data) == null
                              ? void 0
                              : Rt.custom_overlay_spec.map(function (e) {
                                  var t, n, a, i, l, s, u, c, d, m;
                                  return o(
                                    "TypeCoercionUtils",
                                  ).coerceObjectToUndefined({
                                    background_color:
                                      (t = e.background_color) != null
                                        ? t
                                        : void 0,
                                    background_opacity:
                                      (n = r("getJSEnumSafe")(
                                        r("CustomOverlayBackgroundOpacity"),
                                        e.background_opacity,
                                      )) != null
                                        ? n
                                        : void 0,
                                    duration:
                                      (a = e.duration) != null ? a : void 0,
                                    float_with_margin:
                                      (i = e.float_with_margin) != null
                                        ? i
                                        : void 0,
                                    full_width:
                                      (l = e.full_width) != null ? l : void 0,
                                    option:
                                      (s = r("getJSEnumSafe")(
                                        r("CustomOverlayOptions"),
                                        e.option,
                                      )) != null
                                        ? s
                                        : void 0,
                                    position:
                                      (u = r("getJSEnumSafe")(
                                        r("CustomOverlayVideoPositions"),
                                        e.position,
                                      )) != null
                                        ? u
                                        : void 0,
                                    start: (c = e.start) != null ? c : void 0,
                                    template:
                                      (d = r("getJSEnumSafe")(
                                        r("CustomOverlayVideoTemplates"),
                                        e.template,
                                      )) != null
                                        ? d
                                        : void 0,
                                    text_color:
                                      (m = e.text_color) != null ? m : void 0,
                                  });
                                }),
                          )
                        : void 0,
                    customization_rules_spec:
                      Zt != null &&
                      (Lt = Zt.video_data) != null &&
                      Lt.customization_rules_spec
                        ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                            Zt == null ||
                              (Et = Zt.video_data) == null ||
                              (Et = Et.customization_rules_spec) == null
                              ? void 0
                              : Et.map(function (e) {
                                  return o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    e == null
                                      ? void 0
                                      : e.customization_rules_specification,
                                    "object_story_spec.video_data.customization_rules_spec[].customization_rules_specification",
                                    i.id,
                                  );
                                }),
                          )
                        : void 0,
                    event_id:
                      (kt =
                        Zt == null || (It = Zt.link_data) == null
                          ? void 0
                          : It.event_id) != null
                        ? kt
                        : void 0,
                    image_hash:
                      (Tt =
                        Zt == null || (Dt = Zt.video_data) == null
                          ? void 0
                          : Dt.image_hash) != null
                        ? Tt
                        : void 0,
                    image_url:
                      (xt =
                        Zt == null || ($t = Zt.video_data) == null
                          ? void 0
                          : $t.image_url) != null
                        ? xt
                        : void 0,
                    link_description:
                      (Pt =
                        Zt == null || (Nt = Zt.video_data) == null
                          ? void 0
                          : Nt.link_description) != null
                        ? Pt
                        : void 0,
                    message:
                      (Mt =
                        Zt == null || (wt = Zt.video_data) == null
                          ? void 0
                          : wt.message) != null
                        ? Mt
                        : void 0,
                    offer_id:
                      (At =
                        Zt == null || (Ft = Zt.video_data) == null
                          ? void 0
                          : Ft.offer_id) != null
                        ? At
                        : void 0,
                    page_welcome_message:
                      Zt == null || (Ot = Zt.video_data) == null
                        ? void 0
                        : Ot.page_welcome_message,
                    phone_data_id:
                      (Bt =
                        Zt == null || (Wt = Zt.video_data) == null
                          ? void 0
                          : Wt.phone_data_id) != null
                        ? Bt
                        : void 0,
                    post_click_configuration:
                      Zt != null &&
                      (qt = Zt.video_data) != null &&
                      (qt = qt.post_click_configuration) != null &&
                      qt.post_click_configuration_specification
                        ? o("TypeCoercionUtils").coerceObjectToUndefined(
                            Zt.video_data.post_click_configuration
                              .post_click_configuration_specification,
                          )
                        : void 0,
                    product_discount_id:
                      (Ut =
                        Zt == null || (Vt = Zt.video_data) == null
                          ? void 0
                          : Vt.product_discount_id) != null
                        ? Ut
                        : void 0,
                    retailer_item_ids: o(
                      "TypeCoercionUtils",
                    ).coerceEmptyArrayToUndefined(
                      Zt == null || (Ht = Zt.video_data) == null
                        ? void 0
                        : Ht.retailer_item_ids,
                    ),
                    title:
                      (Gt =
                        Zt == null || (zt = Zt.video_data) == null
                          ? void 0
                          : zt.title) != null
                        ? Gt
                        : void 0,
                    video_id:
                      (jt =
                        Zt == null || (Kt = Zt.video_data) == null
                          ? void 0
                          : Kt.video_id) != null
                        ? jt
                        : void 0,
                    video_thumbnail_source:
                      (Qt = r("getJSEnumSafe")(
                        r("VideoThumbnailSource"),
                        Zt == null || (Xt = Zt.video_data) == null
                          ? void 0
                          : Xt.video_thumbnail_source,
                      )) != null
                        ? Qt
                        : void 0,
                  })
                : void 0,
            whats_app_business_asset_id:
              (Yt = Zt == null ? void 0 : Zt.whats_app_business_asset_id) !=
              null
                ? Yt
                : void 0,
            whats_app_business_phone_number_id:
              (Jt =
                Zt == null ? void 0 : Zt.whats_app_business_phone_number_id) !=
              null
                ? Jt
                : void 0,
          })
        : void 0;
    }
    l.coerceGraphQLSpecToGraphAPI = c;
  },
  98,
);
