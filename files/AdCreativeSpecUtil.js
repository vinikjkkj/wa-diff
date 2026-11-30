__d(
  "AdCreativeSpecUtil",
  [
    "AdActorTypes",
    "AdCreativeAuthorizationCategory",
    "AdCreativeDestinationGuidancesApplied",
    "AdCreativeDestinationOptimizationType",
    "AdCreativeDestinationType",
    "AdCreativeFeatureActionType",
    "AdCreativeFeatureEnrollStatus",
    "AdCreativeFormatTransformationCustomizationConfigName",
    "AdCreativeFormatTransformationDataSourceType",
    "AdCreativeFormatTransformationFormatType",
    "AdCreativeMediaType",
    "AdCreativeSEConsentScope",
    "AdCreativeSourceActionType",
    "AdCreativeSourceCatalogTagSource",
    "AdCreativeSourceEnrollStatus",
    "AdInstantCheckoutSetting",
    "AdsAPIAdCreativeShopSpecLandingViews",
    "AdsAPIAssetFeedTextActionType",
    "AdsAPIPublisherPlatform",
    "AdsApplinkTreatments",
    "AdsAspectRatioTypes",
    "AdsCreativeFlexSpecUtils",
    "AdsDynamicAdVoices",
    "AdsInstagramUserIdMigrationUtils",
    "AdsPixelConversionEventsEnum",
    "AdsTargetingGender",
    "ApiAdCreativeAdDisclaimerTitles",
    "ApiAdCreativeDestinationOptimizationEnrollmentStatus",
    "ApiAdObjectTypes",
    "ApiCarouselDeliveryMode",
    "BrandedContentBoostingType",
    "CallToActionTypes",
    "ContextualMultiAdsActionMetadataType",
    "CreativeMetadataSubfeature",
    "CreativeMultiMediaPostSourceUtils.facebook",
    "CreativeMultiMediaSource",
    "CreatorAdsPermissionType",
    "DynamicCategorizationCriteria",
    "DynamicCategoryAdMediaSource",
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
    "HSMAvailableLanguagesType",
    "IGBrandedContentAdRenderFormat",
    "MarketingMessageButtonType",
    "MarketingMessageButtonUtils",
    "MultiMediaCropType",
    "PCAFormatType",
    "PartnershipAdsRankingIdentityType",
    "ProductSetPartnerSelectionStatusEnum",
    "TypeCoercionUtils",
    "VideoThumbnailSource",
    "XFBCTMSMCProductDataDecisionUtils.facebook",
    "XFBCTMSMCProductDataSourceUtils.facebook",
    "XFBGenAIMVPEntryPointUtils.facebook",
    "enumUtils",
    "filterNulls",
    "getJSEnumSafe",
    "gkx",
    "isSEScaledAlphaEnabled",
    "justknobx",
    "shouldServeSERelevanceSessionSiteLinks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "creative_audience_pairing_persona",
        "gen_ai_metadata",
        "variant_types",
      ],
      s = [
        "creative_audience_pairing_persona",
        "gen_ai_metadata",
        "thumbnail_gen_ai_metadata",
        "variant_types",
      ],
      u = void 0;
    function c(e) {
      var t = new Map();
      for (var n of e) {
        var r,
          o = []
            .concat((r = n.scope) != null ? r : [])
            .sort()
            .join(",");
        t.set(n.name + "|" + o, n);
      }
      var a = Array.from(t.values());
      return a.length > 0 ? a : void 0;
    }
    function d(e) {
      var t;
      if (e != null) {
        var n,
          a = (t = e.website_summary) == null ? void 0 : t.selling_points;
        if ((a == null ? void 0 : a.enroll_status) != null) {
          var l = o("TypeCoercionUtils").coerceNonMaybeValue(
            r("getJSEnumSafe")(
              r("AdCreativeSourceEnrollStatus"),
              a.enroll_status,
            ),
            "app_experience_spec.website_summary.selling_points.enroll_status",
            i.id,
          );
          if (l != null) {
            var s;
            n = {
              selling_points: {
                action_metadata:
                  (s = a.action_metadata) != null && s.type
                    ? {
                        type: o("TypeCoercionUtils").coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdCreativeSourceActionType"),
                            a.action_metadata.type,
                          ),
                          "app_experience_spec.website_summary.selling_points.action_metadata.type",
                          i.id,
                        ),
                      }
                    : void 0,
                enroll_status: l,
              },
            };
          }
        }
        var u = function (t) {
            var e = t == null ? void 0 : t.data_sources;
            if (e != null) {
              var n = r("filterNulls")(
                e.map(function (e) {
                  var t,
                    n,
                    o = e.feature_name,
                    a = r("getJSEnumSafe")(
                      r("AdCreativeSourceEnrollStatus"),
                      e.enroll_status,
                    );
                  return o == null || a == null
                    ? null
                    : {
                        action_metadata:
                          (t = e.action_metadata) != null && t.type
                            ? {
                                type:
                                  (n = r("getJSEnumSafe")(
                                    r("AdCreativeSourceActionType"),
                                    e.action_metadata.type,
                                  )) != null
                                    ? n
                                    : void 0,
                              }
                            : void 0,
                        enroll_status: a,
                        feature_name: o,
                      };
                }),
              );
              return n.length > 0 ? { data_sources: n } : void 0;
            }
          },
          c = u(e.reveal_details),
          d = u(e.show_spotlights),
          m = u(e.ad_extensions),
          p = u(e.collection);
        if (!(n == null && c == null && d == null && m == null && p == null))
          return {
            ad_extensions: m,
            collection: p,
            reveal_details: c,
            show_spotlights: d,
            website_summary: n,
          };
      }
    }
    function m(e) {
      var t, n, a, i, l, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L;
      if (e != null)
        return {
          capabilities:
            e != null && e.capabilities
              ? {
                  allow_generated_pills:
                    (t = e.capabilities) != null && t.allow_generated_pills
                      ? o("TypeCoercionUtils").coerceObjectToUndefined({
                          action_metadata:
                            ((n = e.capabilities.allow_generated_pills) == null
                              ? void 0
                              : n.action_metadata) != null &&
                            (a = r("getJSEnumSafe")(
                              r("ContextualMultiAdsActionMetadataType"),
                              (i = e.capabilities.allow_generated_pills) == null
                                ? void 0
                                : i.action_metadata,
                            )) != null
                              ? a
                              : void 0,
                          enroll_status:
                            (e == null ||
                            (l = e.capabilities) == null ||
                            (l = l.allow_generated_pills) == null
                              ? void 0
                              : l.enroll_status) != null &&
                            (s = r("getJSEnumSafe")(
                              r("AdCreativeFeatureEnrollStatus"),
                              e == null ||
                                (u = e.capabilities) == null ||
                                (u = u.allow_generated_pills) == null
                                ? void 0
                                : u.enroll_status,
                            )) != null
                              ? s
                              : void 0,
                        })
                      : void 0,
                  prompts:
                    e != null && (c = e.capabilities) != null && c.prompts
                      ? o("TypeCoercionUtils").coerceObjectToUndefined({
                          action_metadata:
                            e != null &&
                            (d = e.capabilities) != null &&
                            (d = d.prompts) != null &&
                            d.action_metadata &&
                            (m = r("getJSEnumSafe")(
                              r("ContextualMultiAdsActionMetadataType"),
                              (p = e.capabilities.prompts) == null
                                ? void 0
                                : p.action_metadata,
                            )) != null
                              ? m
                              : void 0,
                          enroll_status:
                            e != null &&
                            (_ = e.capabilities) != null &&
                            (_ = _.prompts) != null &&
                            _.enroll_status &&
                            (f = r("getJSEnumSafe")(
                              r("AdCreativeFeatureEnrollStatus"),
                              e == null ||
                                (g = e.capabilities) == null ||
                                (g = g.prompts) == null
                                ? void 0
                                : g.enroll_status,
                            )) != null
                              ? f
                              : void 0,
                        })
                      : void 0,
                  skills:
                    e != null && (h = e.capabilities) != null && h.skills
                      ? o("TypeCoercionUtils").coerceObjectToUndefined({
                          action_metadata:
                            e != null &&
                            (y = e.capabilities) != null &&
                            (y = y.skills) != null &&
                            y.action_metadata &&
                            (C = r("getJSEnumSafe")(
                              r("ContextualMultiAdsActionMetadataType"),
                              (b = e.capabilities.skills) == null
                                ? void 0
                                : b.action_metadata,
                            )) != null
                              ? C
                              : void 0,
                          enroll_status:
                            e != null &&
                            (v = e.capabilities) != null &&
                            (v = v.skills) != null &&
                            v.enroll_status &&
                            (S = r("getJSEnumSafe")(
                              r("AdCreativeFeatureEnrollStatus"),
                              (R = e.capabilities.skills) == null
                                ? void 0
                                : R.enroll_status,
                            )) != null
                              ? S
                              : void 0,
                        })
                      : void 0,
                }
              : void 0,
          pills: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
            ((L = e == null ? void 0 : e.pills) != null ? L : []).flatMap(
              function (e) {
                var t = e.pill_id;
                return t == null ? [] : [{ pill_id: t }];
              },
            ),
          ),
        };
    }
    function p(e) {
      var t = o("XFBGenAIMVPEntryPointUtils.facebook").toJSEnum(e);
      return t != null ? t : void 0;
    }
    function _(e, t) {
      if (e != null)
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          action_metadata: e.action_metadata
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                type: e.action_metadata.type
                  ? o("TypeCoercionUtils").coerceNonMaybeValue(
                      r("getJSEnumSafe")(
                        r("AdCreativeFeatureActionType"),
                        e.action_metadata.type,
                      ),
                      t + ".action_metadata.type",
                      i.id,
                    )
                  : void 0,
              })
            : void 0,
          enroll_status: e.enroll_status
            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                r("getJSEnumSafe")(
                  r("AdCreativeFeatureEnrollStatus"),
                  e.enroll_status,
                ),
                t + ".enroll_status",
                i.id,
              )
            : void 0,
        });
    }
    function f(e) {
      if (e != null) {
        var t = "destination_spec.native_commerce_experience";
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          agentic_checkout: _(e.agentic_checkout, t + ".agentic_checkout"),
          product_browsing: _(e.product_browsing, t + ".product_browsing"),
          shop: _(e.shop, t + ".shop"),
          shopping_experience: _(
            e.shopping_experience,
            t + ".shopping_experience",
          ),
        });
      }
    }
    function g(e) {
      if (e) {
        var t = e.website,
          n = t == null ? void 0 : t.optimization;
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          destination_type: e.destination_type
            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                r("getJSEnumSafe")(
                  r("AdCreativeDestinationType"),
                  e.destination_type,
                ),
                "destination_spec.destination_type",
                i.id,
              )
            : void 0,
          guidance_metadata: e.guidance_metadata
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                guidances_applied: e.guidance_metadata.guidances_applied
                  ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                      e.guidance_metadata.guidances_applied.map(function (e) {
                        return r("getJSEnumSafe")(
                          r("AdCreativeDestinationGuidancesApplied"),
                          e,
                        );
                      }),
                    )
                  : void 0,
              })
            : void 0,
          live_video_destination: e.live_video_destination
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                live_video_id:
                  e.live_video_destination.live_video_id != null
                    ? o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.live_video_destination.live_video_id,
                        "destination_spec.live_video_destination.live_video_id",
                        i.id,
                      )
                    : void 0,
              })
            : void 0,
          message_destination: e.message_destination
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                template_id:
                  e.message_destination.template_id != null
                    ? o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.message_destination.template_id,
                        "destination_spec.message_destination.template_id",
                        i.id,
                      )
                    : void 0,
              })
            : void 0,
          native_commerce_experience: f(e.native_commerce_experience),
          website: t
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                optimization: n
                  ? o("TypeCoercionUtils").coerceObjectToUndefined({
                      status: n.status
                        ? o("TypeCoercionUtils").coerceNonMaybeValue(
                            r("getJSEnumSafe")(
                              r(
                                "ApiAdCreativeDestinationOptimizationEnrollmentStatus",
                              ),
                              n.status,
                            ),
                            "destination_spec.website.optimization.status",
                            i.id,
                          )
                        : void 0,
                      type: n.type
                        ? o("TypeCoercionUtils").coerceNonMaybeValue(
                            r("getJSEnumSafe")(
                              r("AdCreativeDestinationOptimizationType"),
                              n.type,
                            ),
                            "destination_spec.website.optimization.type",
                            i.id,
                          )
                        : void 0,
                    })
                  : void 0,
              })
            : void 0,
        });
      }
    }
    function h(e, t) {
      var n = C(e);
      return (n == null ? void 0 : n.enroll_status) !== "OPT_IN" ||
        r("gkx")("23914")
        ? n
        : y(t)
          ? void 0
          : { action_metadata: void 0, enroll_status: "OPT_OUT" };
    }
    function y(e) {
      return e.some(function (e) {
        return (
          r("getJSEnumSafe")(
            r("AdCreativeFormatTransformationFormatType"),
            e.format,
          ) === "sa_collection" &&
          e.data_source.some(function (e) {
            return (
              r("getJSEnumSafe")(
                r("AdCreativeFormatTransformationDataSourceType"),
                e,
              ) === "ugc"
            );
          })
        );
      });
    }
    function C(e) {
      var t;
      if (e != null) {
        var n = (t = e.action_metadata) == null ? void 0 : t.type;
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          action_metadata:
            n != null
              ? {
                  type: o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(r("AdCreativeSourceActionType"), n),
                    "creative_sourcing_spec.ugc_spec.action_metadata.type",
                    i.id,
                  ),
                }
              : void 0,
          enroll_status:
            e.enroll_status != null
              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                  r("getJSEnumSafe")(
                    r("AdCreativeSourceEnrollStatus"),
                    e.enroll_status,
                  ),
                  "creative_sourcing_spec.ugc_spec.enroll_status",
                  i.id,
                )
              : void 0,
        });
      }
    }
    function b(e, t, n) {
      if (!n || e == null || t == null || !L(e)) return e;
      var o = t.video_data != null,
        a = babelHelpers.extends({}, e, {
          object_story_spec: t,
          object_type: o
            ? r("ApiAdObjectTypes").VIDEO
            : r("ApiAdObjectTypes").SHARE,
          portrait_customizations:
            e.portrait_customizations == null
              ? void 0
              : babelHelpers.extends({}, e.portrait_customizations, {
                  carousel_delivery_mode: void 0,
                }),
        });
      return r("gkx")("9636") ? v(a, t, e.object_story_spec) : a;
    }
    function v(e, t, n) {
      var r = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          e.instagram_actor_id,
        ),
        a = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          e.instagram_user_id,
        ),
        i = S(t, e, n),
        l =
          i === t.instagram_user_id
            ? t
            : babelHelpers.extends({}, t, { instagram_user_id: i });
      if (a == null)
        return babelHelpers.extends({}, e, { object_story_spec: l });
      var s = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
        l.instagram_actor_id,
      );
      if (a === o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(i)) {
        if (
          r != null &&
          o("AdsInstagramUserIdMigrationUtils").isPlaceholderLoadedIGID(
            l.instagram_actor_id,
          )
        )
          return babelHelpers.extends({}, e, {
            object_story_spec: babelHelpers.extends({}, l, {
              instagram_actor_id: e.instagram_actor_id,
            }),
          });
        var u =
          s != null &&
          (o("AdsInstagramUserIdMigrationUtils").isPlaceholderLoadedIGID(
            e.instagram_actor_id,
          ) ||
            (r != null && r !== s));
        return babelHelpers.extends(
          {},
          e,
          u ? { instagram_actor_id: void 0 } : null,
          { object_story_spec: l },
        );
      }
      var c = i == null && (s == null || r === s);
      return c
        ? babelHelpers.extends({}, e, { object_story_spec: l })
        : babelHelpers.extends(
            {},
            e,
            o("AdsInstagramUserIdMigrationUtils").isPlaceholderLoadedIGID(
              e.instagram_actor_id,
            ) ||
              (r != null && r !== s)
              ? { instagram_actor_id: void 0 }
              : null,
            { instagram_user_id: void 0, object_story_spec: l },
          );
    }
    function S(e, t, n) {
      var r =
          o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
            e.instagram_user_id,
          ) != null
            ? e.instagram_user_id
            : void 0,
        a = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          e.instagram_actor_id,
        ),
        i = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          n == null ? void 0 : n.instagram_actor_id,
        ),
        l = n == null ? void 0 : n.instagram_user_id,
        s =
          o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(l) != null,
        u = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          t.instagram_actor_id,
        ),
        c = t.instagram_user_id,
        d =
          o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(c) != null;
      if (a != null) return u === a && d ? c : i === a && s ? l : r;
      var m =
        r == null &&
        o("AdsInstagramUserIdMigrationUtils").isPlaceholderLoadedIGID(
          e.instagram_actor_id,
        ) &&
        i == null &&
        s &&
        (d ? c === l : u == null);
      return m ? l : r;
    }
    function R(e) {
      var t, n;
      return L(e)
        ? ((t =
            e == null ||
            (n = e.object_story_spec) == null ||
            (n = n.link_data) == null ||
            (n = n.child_attachments) == null
              ? void 0
              : n.length) != null
            ? t
            : 0) === 0
        : !1;
    }
    function L(e) {
      var t,
        n,
        r = e == null ? void 0 : e.media_sourcing_spec;
      return []
        .concat(
          (t = r == null ? void 0 : r.images) != null ? t : [],
          (n = r == null ? void 0 : r.videos) != null ? n : [],
        )
        .some(function (e) {
          return e.source === "multi_media";
        });
    }
    function E(e) {
      var t, n, a, i, l, s, c, d, m, p, _, f, g, h, y, C;
      if (e)
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          acting_business_id:
            (t = e == null ? void 0 : e.acting_business_id) != null
              ? t
              : void 0,
          ad_format:
            e != null &&
            e.ad_format &&
            (n = o("enumUtils").coerceFromKey(
              e.ad_format,
              r("IGBrandedContentAdRenderFormat"),
            )) != null
              ? n
              : void 0,
          automated_adgroup_creation:
            (a = e == null ? void 0 : e.automated_adgroup_creation) != null
              ? a
              : void 0,
          content_list:
            e != null && e.content_list
              ? {
                  id: (i = e.content_list.id) != null ? i : void 0,
                  import_time:
                    (l = e.content_list.import_time) != null ? l : void 0,
                }
              : void 0,
          content_search_input:
            (s = e == null ? void 0 : e.content_search_input) != null
              ? s
              : void 0,
          creator_ad_permission_type:
            (c = r("getJSEnumSafe")(
              r("CreatorAdsPermissionType"),
              e == null ? void 0 : e.creator_ad_permission_type,
            )) != null
              ? c
              : void 0,
          deliver_dynamic_partner_content:
            (d = e == null ? void 0 : e.deliver_dynamic_partner_content) != null
              ? d
              : void 0,
          facebook_boost_post_access_token:
            (m = e == null ? void 0 : e.facebook_boost_post_access_token) !=
            null
              ? m
              : void 0,
          instagram_boost_post_access_token:
            (p = e == null ? void 0 : e.instagram_boost_post_access_token) !=
            null
              ? p
              : void 0,
          parent_source_facebook_post_id:
            (_ = e == null ? void 0 : e.parent_source_facebook_post_id) != null
              ? _
              : void 0,
          parent_source_instagram_media_id:
            (f = e == null ? void 0 : e.parent_source_instagram_media_id) !=
            null
              ? f
              : void 0,
          partners: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
            e == null
              ? void 0
              : e.partners.map(function (e) {
                  var t, n, o, a;
                  return {
                    fb_page_id: (t = e.fb_page_id) != null ? t : void 0,
                    identity_type:
                      (n = r("PartnershipAdsRankingIdentityType").cast(
                        e.identity_type,
                      )) != null
                        ? n
                        : void 0,
                    ig_asset_id: (o = e.ig_asset_id) != null ? o : void 0,
                    ig_user_id: (a = e.ig_user_id) != null ? a : void 0,
                  };
                }),
          ),
          permission_type: u,
          product_set_partner_selection_status:
            (g = r("getJSEnumSafe")(
              r("ProductSetPartnerSelectionStatusEnum"),
              e == null ? void 0 : e.product_set_partner_selection_status,
            )) != null
              ? g
              : void 0,
          promoted_page_id:
            (h = o("TypeCoercionUtils").coerceZeroToUndefined(
              e == null ? void 0 : e.promoted_page_id,
            )) != null
              ? h
              : void 0,
          testimonial:
            (y = e == null ? void 0 : e.testimonial) != null ? y : void 0,
          ui_version:
            (C = e == null ? void 0 : e.ui_version) != null ? C : void 0,
        });
    }
    function k(e) {
      var t, n;
      if (e != null) {
        var a = e.website_images,
          l = a == null || (t = a.action_metadata) == null ? void 0 : t.type,
          s = a == null ? void 0 : a.enroll_status,
          u = e.website_summary,
          c = u == null || (n = u.action_metadata) == null ? void 0 : n.type,
          d = u == null ? void 0 : u.enroll_status;
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          website_images:
            a != null
              ? {
                  action_metadata:
                    l != null
                      ? {
                          type: o("TypeCoercionUtils").coerceNonMaybeValue(
                            r("getJSEnumSafe")(
                              r("AdCreativeSourceActionType"),
                              l,
                            ),
                            "creative_sourcing_spec.dynamic_data_refresh_spec.website_images.action_metadata.type",
                            i.id,
                          ),
                        }
                      : void 0,
                  enroll_status:
                    s != null
                      ? o("TypeCoercionUtils").coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdCreativeSourceEnrollStatus"),
                            s,
                          ),
                          "creative_sourcing_spec.dynamic_data_refresh_spec.website_images.enroll_status",
                          i.id,
                        )
                      : void 0,
                }
              : void 0,
          website_summary:
            u != null
              ? {
                  action_metadata:
                    c != null
                      ? {
                          type: o("TypeCoercionUtils").coerceNonMaybeValue(
                            r("getJSEnumSafe")(
                              r("AdCreativeSourceActionType"),
                              c,
                            ),
                            "creative_sourcing_spec.dynamic_data_refresh_spec.website_summary.action_metadata.type",
                            i.id,
                          ),
                        }
                      : void 0,
                  enroll_status:
                    d != null
                      ? o("TypeCoercionUtils").coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdCreativeSourceEnrollStatus"),
                            d,
                          ),
                          "creative_sourcing_spec.dynamic_data_refresh_spec.website_summary.enroll_status",
                          i.id,
                        )
                      : void 0,
                }
              : void 0,
        });
      }
    }
    function I(e) {
      var t, n, a;
      if (e != null)
        return {
          action_metadata:
            e != null && (t = e.action_metadata) != null && t.type
              ? {
                  type: o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(
                      r("ContextualMultiAdsActionMetadataType"),
                      e.action_metadata.type,
                    ),
                    "contextual_multi_ads.action_metadata.type",
                    i.id,
                  ),
                }
              : void 0,
          eligibility:
            e != null &&
            e.eligibility &&
            (n = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
              e.eligibility,
            )) != null
              ? n
              : void 0,
          enroll_status:
            (a = e == null ? void 0 : e.enroll_status) != null ? a : void 0,
        };
    }
    function T(e) {
      var t;
      if (e != null)
        return {
          videos: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
            ((t = e.videos) != null ? t : [])
              .filter(function (e) {
                return (e == null ? void 0 : e.video_id) != null;
              })
              .map(function (e) {
                var t, n, a, l;
                return {
                  ai_video_shortening: e.ai_video_shortening
                    ? {
                        action_metadata:
                          (t = e.ai_video_shortening) != null &&
                          (t = t.action_metadata) != null &&
                          t.type
                            ? {
                                type: o(
                                  "TypeCoercionUtils",
                                ).coerceNonMaybeValue(
                                  r("getJSEnumSafe")(
                                    r("AdCreativeSourceActionType"),
                                    e.ai_video_shortening.action_metadata.type,
                                  ),
                                  "media_optimization_spec.videos.ai_video_shortening.action_metadata.type",
                                  i.id,
                                ),
                              }
                            : void 0,
                        enroll_status:
                          (n = e.ai_video_shortening) != null && n.enroll_status
                            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceEnrollStatus"),
                                  e.ai_video_shortening.enroll_status,
                                ),
                                "media_optimization_spec.videos.ai_video_shortening.enroll_status",
                                i.id,
                              )
                            : void 0,
                      }
                    : void 0,
                  auto_video_truncation: e.auto_video_truncation
                    ? {
                        action_metadata:
                          (a = e.auto_video_truncation) != null &&
                          (a = a.action_metadata) != null &&
                          a.type
                            ? {
                                type: o(
                                  "TypeCoercionUtils",
                                ).coerceNonMaybeValue(
                                  r("getJSEnumSafe")(
                                    r("AdCreativeSourceActionType"),
                                    e.auto_video_truncation.action_metadata
                                      .type,
                                  ),
                                  "media_optimization_spec.videos.auto_video_truncation.action_metadata.type",
                                  i.id,
                                ),
                              }
                            : void 0,
                        enroll_status:
                          (l = e.auto_video_truncation) != null &&
                          l.enroll_status
                            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceEnrollStatus"),
                                  e.auto_video_truncation.enroll_status,
                                ),
                                "media_optimization_spec.videos.auto_video_truncation.enroll_status",
                                i.id,
                              )
                            : void 0,
                      }
                    : void 0,
                  video_id: e.video_id,
                };
              }),
          ),
        };
    }
    function D(e) {
      var t,
        n =
          (t = r("getJSEnumSafe")(
            r("AdCreativeFormatTransformationFormatType"),
            e.format,
          )) != null
            ? t
            : void 0;
      if (n == null || n === void 0) return null;
      var o = r("filterNulls")(
          e.data_source.map(function (e) {
            var t;
            return (t = r("getJSEnumSafe")(
              r("AdCreativeFormatTransformationDataSourceType"),
              e,
            )) != null
              ? t
              : null;
          }),
        ),
        a =
          e.customizations != null && e.customizations.length > 0
            ? r("filterNulls")(
                e.customizations.map(function (e) {
                  var t = r("getJSEnumSafe")(
                      r(
                        "AdCreativeFormatTransformationCustomizationConfigName",
                      ),
                      e.name,
                    ),
                    n = r("getJSEnumSafe")(
                      r("AdCreativeFeatureEnrollStatus"),
                      e.enroll_status,
                    );
                  if (t == null || n == null) return null;
                  var o =
                    e.scope != null
                      ? r("filterNulls")(
                          e.scope.map(function (e) {
                            var t;
                            return (t = r("getJSEnumSafe")(
                              r("AdCreativeFormatTransformationDataSourceType"),
                              e,
                            )) != null
                              ? t
                              : null;
                          }),
                        )
                      : void 0;
                  return { enroll_status: n, name: t, scope: o };
                }),
              )
            : void 0,
        i = a != null ? c(a) : void 0;
      return babelHelpers.extends(
        {},
        i != null ? { customizations: i } : void 0,
        { data_source: o, format: n },
      );
    }
    function x(t) {
      var n,
        a,
        l,
        c,
        _,
        f,
        y,
        C,
        v,
        S,
        R,
        L,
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
        Zt,
        en,
        tn,
        nn,
        rn,
        on,
        an,
        ln,
        sn,
        un,
        cn,
        dn,
        mn,
        pn,
        _n,
        fn,
        gn,
        hn,
        yn,
        Cn,
        bn,
        vn,
        Sn,
        Rn,
        Ln,
        En,
        kn,
        In,
        Tn,
        Dn,
        xn,
        $n,
        Pn,
        Nn,
        Mn,
        wn,
        An,
        Fn,
        On,
        Bn,
        Wn,
        qn,
        Un,
        Vn,
        Hn,
        Gn,
        zn,
        jn,
        Kn,
        Qn,
        Xn,
        Yn,
        Jn,
        Zn,
        er,
        tr,
        nr,
        rr,
        or,
        ar,
        ir,
        lr,
        sr,
        ur,
        cr,
        dr,
        mr,
        pr,
        _r,
        fr,
        gr,
        hr,
        yr,
        Cr,
        br,
        vr,
        Sr,
        Rr,
        Lr,
        Er,
        kr,
        Ir,
        Tr,
        Dr,
        xr,
        $r,
        Pr,
        Nr,
        Mr,
        wr,
        Ar,
        Fr,
        Or,
        Br,
        Wr,
        qr,
        Ur,
        Vr,
        Hr,
        Gr,
        zr,
        jr,
        Kr,
        Qr,
        Xr,
        Yr,
        Jr,
        Zr,
        eo,
        to,
        no,
        ro,
        oo,
        ao,
        io,
        lo,
        so,
        uo,
        co,
        mo,
        po,
        _o,
        fo,
        go,
        ho,
        yo,
        Co,
        bo,
        vo,
        So,
        Ro,
        Lo,
        Eo,
        ko,
        Io,
        To,
        Do,
        xo,
        $o,
        Po,
        No,
        Mo,
        wo,
        Ao,
        Fo,
        Oo,
        Bo,
        Wo,
        qo,
        Uo,
        Vo,
        Ho,
        Go,
        zo,
        jo,
        Ko,
        Qo,
        Xo,
        Yo,
        Jo,
        Zo,
        ea,
        ta,
        na,
        ra,
        oa,
        aa,
        ia,
        la,
        sa,
        ua,
        ca,
        da,
        ma,
        pa,
        _a,
        fa,
        ga,
        ha,
        ya,
        Ca,
        ba,
        va,
        Sa,
        Ra,
        La,
        Ea,
        ka,
        Ia;
      r("isSEScaledAlphaEnabled")();
      var Ta =
          (n = t.dynamic_ad_creative_attachment) == null
            ? void 0
            : n.recommender_settings,
        Da =
          (a = t.dynamic_ad_creative_attachment) == null
            ? void 0
            : a.template_url_spec;
      Da == null && (Da = t.template_url_spec);
      var xa = {
        actor_type:
          (l = r("getJSEnumSafe")(r("AdActorTypes"), t.actor_type)) != null
            ? l
            : void 0,
        ad_disclaimer_spec: t.ad_disclaimer_spec
          ? {
              text:
                (c = (_ = t.ad_disclaimer_spec) == null ? void 0 : _.text) !=
                null
                  ? c
                  : void 0,
              title: o("TypeCoercionUtils").coerceNonMaybeValue(
                o("enumUtils").coerceFromKey(
                  o("TypeCoercionUtils").coerceNonMaybeValue(
                    t.ad_disclaimer_spec.title,
                    "ad_disclaimer_spec.title",
                    i.id,
                  ),
                  r("ApiAdCreativeAdDisclaimerTitles"),
                ),
                "ad_disclaimer_spec.title",
                i.id,
              ),
              url:
                (f = (y = t.ad_disclaimer_spec) == null ? void 0 : y.url) !=
                null
                  ? f
                  : void 0,
            }
          : void 0,
        app_experience_spec: d(t.app_experience_spec),
        applink_treatment:
          (C = r("getJSEnumSafe")(
            r("AdsApplinkTreatments"),
            t.applink_treatment,
          )) != null
            ? C
            : void 0,
        asset_feed_id: void 0,
        asset_feed_spec:
          (v = t.asset_feed_spec) != null && v.ad_creative_asset_feed_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                (S = t.asset_feed_spec) == null
                  ? void 0
                  : S.ad_creative_asset_feed_spec,
              )
            : void 0,
        authorization_category:
          (R = r("getJSEnumSafe")(
            r("AdCreativeAuthorizationCategory"),
            (L = t.authorization_attachment) == null
              ? void 0
              : L.authorization_category,
          )) != null
            ? R
            : void 0,
        biz_ai: m(t.biz_ai),
        body: (x = t.body_content) != null ? x : void 0,
        branded_content: E(t.branded_content),
        branded_content_boosting_type:
          ($ = r("getJSEnumSafe")(
            r("BrandedContentBoostingType"),
            t.branded_content_boosting_type,
          )) != null
            ? $
            : void 0,
        branded_content_sponsor_page_id: t.branded_content_sponsor_page_id,
        call_to_action:
          (P =
            (N = t.call_to_action) == null ? void 0 : N.call_to_action_spec) !=
          null
            ? P
            : void 0,
        call_to_action_type:
          (M = r("getJSEnumSafe")(
            r("CallToActionTypes"),
            t.call_to_action_type,
          )) != null
            ? M
            : void 0,
        categorization_criteria:
          (w = t.dynamic_category_ad_attachment) != null &&
          w.categorization_criteria &&
          (A = o("enumUtils").coerceFromKey(
            (F = t.dynamic_category_ad_attachment) == null
              ? void 0
              : F.categorization_criteria,
            r("DynamicCategorizationCriteria"),
          )) != null
            ? A
            : void 0,
        category_media_source:
          (O = r("getJSEnumSafe")(
            r("DynamicCategoryAdMediaSource"),
            (B = t.dynamic_category_ad_attachment) == null
              ? void 0
              : B.category_media_source,
          )) != null
            ? O
            : void 0,
        collaborative_ads_lsb_image_bank_id: void 0,
        contextual_multi_ads: I(t.contextual_multi_ads),
        creative_id: void 0,
        creative_optional: void 0,
        creative_sourcing_spec: t.creative_sourcing_spec
          ? o(
              "TypeCoercionUtils",
            ).coerceObjectWithNullAndEmptyArraysToUndefined({
              ad_extensions_relevancy_spec:
                (W = t.creative_sourcing_spec) != null &&
                W.ad_extensions_relevancy_spec
                  ? {
                      ai_relevancy_ent_id:
                        (q = t.creative_sourcing_spec) == null ||
                        (q = q.ad_extensions_relevancy_spec) == null
                          ? void 0
                          : q.ai_relevancy_ent_id,
                      extension_specs:
                        (U = t.creative_sourcing_spec) == null ||
                        (U = U.ad_extensions_relevancy_spec) == null ||
                        (U = U.extension_specs) == null
                          ? void 0
                          : U.map(function (e) {
                              return {
                                extension_type: e.extension_type,
                                selected_strategy_id: e.selected_strategy_id,
                                virtual_pset_id: e.virtual_pset_id,
                              };
                            }),
                      se_ai_relevancy_ent_id: r(
                        "shouldServeSERelevanceSessionSiteLinks",
                      )(!0)
                        ? (V = t.creative_sourcing_spec) == null ||
                          (V = V.ad_extensions_relevancy_spec) == null
                          ? void 0
                          : V.se_ai_relevancy_ent_id
                        : void 0,
                    }
                  : void 0,
              app_info_spec: (function (
                e,
                n,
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
              ) {
                var x =
                  (e = t.creative_sourcing_spec) == null
                    ? void 0
                    : e.app_info_spec;
                if (x) {
                  var $ = x.ratings_and_reviews;
                  return {
                    action_metadata:
                      (n = x.action_metadata) != null && n.type
                        ? {
                            type: o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceActionType"),
                                x.action_metadata.type,
                              ),
                              "creative_sourcing_spec.app_info_spec.action_metadata.type",
                              i.id,
                            ),
                          }
                        : void 0,
                    app_information: x.app_information
                      ? {
                          action_metadata:
                            (a = x.app_information) != null &&
                            (a = a.action_metadata) != null &&
                            a.type
                              ? {
                                  type: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    r("getJSEnumSafe")(
                                      r("AdCreativeSourceActionType"),
                                      x.app_information.action_metadata.type,
                                    ),
                                    "creative_sourcing_spec.app_info_spec.action_metadata.type",
                                    i.id,
                                  ),
                                }
                              : void 0,
                          app_author:
                            (l =
                              (s = x.app_information) == null
                                ? void 0
                                : s.app_author) != null
                              ? l
                              : void 0,
                          app_category:
                            (u =
                              (c = x.app_information) == null
                                ? void 0
                                : c.app_category) != null
                              ? u
                              : void 0,
                          app_description:
                            (d =
                              (m = x.app_information) == null
                                ? void 0
                                : m.app_description) != null
                              ? d
                              : void 0,
                          app_name:
                            (p =
                              (_ = x.app_information) == null
                                ? void 0
                                : _.app_name) != null
                              ? p
                              : void 0,
                          app_price:
                            (f =
                              (g = x.app_information) == null
                                ? void 0
                                : g.app_price) != null
                              ? f
                              : void 0,
                          app_subtitle:
                            (h =
                              (y = x.app_information) == null
                                ? void 0
                                : y.app_subtitle) != null
                              ? h
                              : void 0,
                          enroll_status:
                            (C = x.app_information) != null && C.enroll_status
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  r("getJSEnumSafe")(
                                    r("AdCreativeSourceEnrollStatus"),
                                    x.app_information.enroll_status,
                                  ),
                                  "creative_sourcing_spec.app_info_spec.app_information.enroll_status",
                                  i.id,
                                )
                              : void 0,
                        }
                      : void 0,
                    application_id: void 0,
                    enroll_status: x.enroll_status
                      ? o("TypeCoercionUtils").coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdCreativeSourceEnrollStatus"),
                            x.enroll_status,
                          ),
                          "creative_sourcing_spec.app_info_spec.enroll_status",
                          i.id,
                        )
                      : void 0,
                    media: x.media
                      ? {
                          action_metadata:
                            (b = x.media) != null &&
                            (b = b.action_metadata) != null &&
                            b.type
                              ? {
                                  type: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    r("getJSEnumSafe")(
                                      r("AdCreativeSourceActionType"),
                                      x.media.action_metadata.type,
                                    ),
                                    "creative_sourcing_spec.app_info_spec.media.action_metadata.type",
                                    i.id,
                                  ),
                                }
                              : void 0,
                          enroll_status:
                            (v = x.media) != null && v.enroll_status
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  r("getJSEnumSafe")(
                                    r("AdCreativeSourceEnrollStatus"),
                                    x.media.enroll_status,
                                  ),
                                  "creative_sourcing_spec.app_info_spec.media.enroll_status",
                                  i.id,
                                )
                              : void 0,
                          icon_image_url:
                            (S =
                              (R = x.media) == null
                                ? void 0
                                : R.icon_image_url) != null
                              ? S
                              : void 0,
                          screenshot_urls: o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (L =
                              (E = x.media) == null
                                ? void 0
                                : E.screenshot_urls) != null
                              ? L
                              : [],
                          ),
                        }
                      : void 0,
                    object_store_url: void 0,
                    ratings_and_reviews: $
                      ? {
                          action_metadata:
                            (k = $.action_metadata) != null && k.type
                              ? {
                                  type: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    r("getJSEnumSafe")(
                                      r("AdCreativeSourceActionType"),
                                      $.action_metadata.type,
                                    ),
                                    "creative_sourcing_spec.app_info_spec.ratings_and_reviews.action_metadata.type",
                                    i.id,
                                  ),
                                }
                              : void 0,
                          enroll_status: $.enroll_status
                            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceEnrollStatus"),
                                  $.enroll_status,
                                ),
                                "creative_sourcing_spec.app_info_spec.ratings_and_reviews.enroll_status",
                                i.id,
                              )
                            : void 0,
                          ratings: (I = $.ratings) != null ? I : void 0,
                          reviews_action_metadata:
                            (T = $.reviews_action_metadata) != null && T.type
                              ? {
                                  type: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    r("getJSEnumSafe")(
                                      r("AdCreativeSourceActionType"),
                                      $.reviews_action_metadata.type,
                                    ),
                                    "creative_sourcing_spec.app_info_spec.ratings_and_reviews.reviews_action_metadata.type",
                                    i.id,
                                  ),
                                }
                              : void 0,
                          star_reviews:
                            (D = $.star_reviews) != null ? D : void 0,
                          summary_rating: Array.isArray($.summary_rating)
                            ? [].concat($.summary_rating)
                            : void 0,
                          top_reviews: $.top_reviews
                            ? o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                $.top_reviews.map(function (e) {
                                  var t, n, r;
                                  return {
                                    is_checked:
                                      (t = e.is_checked) != null ? t : void 0,
                                    is_featured:
                                      (n = e.is_featured) != null ? n : void 0,
                                    review_text:
                                      (r = e.review_text) != null ? r : "",
                                  };
                                }),
                              )
                            : [],
                        }
                      : void 0,
                  };
                }
              })(),
              associated_product_set_id:
                (H =
                  (G = t.creative_sourcing_spec) == null
                    ? void 0
                    : G.associated_product_set_id) != null
                  ? H
                  : void 0,
              brand:
                (z = t.creative_sourcing_spec) != null && z.brand
                  ? {
                      action_metadata:
                        (j = t.creative_sourcing_spec) != null &&
                        (j = j.brand) != null &&
                        (j = j.action_metadata) != null &&
                        j.type
                          ? {
                              type: o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceActionType"),
                                  t.creative_sourcing_spec.brand.action_metadata
                                    .type,
                                ),
                                "creative_sourcing_spec.brand.action_metadata.type",
                                i.id,
                              ),
                            }
                          : void 0,
                      enroll_status:
                        (K = t.creative_sourcing_spec) != null &&
                        (K = K.brand) != null &&
                        K.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec.brand.enroll_status,
                              ),
                              "creative_sourcing_spec.brand.enroll_status",
                              i.id,
                            )
                          : void 0,
                      preset_id:
                        (Q = t.creative_sourcing_spec) == null ||
                        (Q = Q.brand) == null
                          ? void 0
                          : Q.preset_id,
                    }
                  : void 0,
              catalog:
                (X = t.creative_sourcing_spec) != null && X.catalog
                  ? {
                      action_metadata:
                        (Y = t.creative_sourcing_spec) != null &&
                        (Y = Y.catalog) != null &&
                        (Y = Y.action_metadata) != null &&
                        Y.type
                          ? {
                              type: o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceActionType"),
                                  t.creative_sourcing_spec.catalog
                                    .action_metadata.type,
                                ),
                                "creative_sourcing_spec.catalog.action_metadata.type",
                                i.id,
                              ),
                            }
                          : void 0,
                      enroll_status:
                        (J = t.creative_sourcing_spec) != null &&
                        (J = J.catalog) != null &&
                        J.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec.catalog.enroll_status,
                              ),
                              "creative_sourcing_spec.catalog.enroll_status",
                              i.id,
                            )
                          : void 0,
                      selection_enhancement_tag_source:
                        (Z = t.creative_sourcing_spec) != null &&
                        (Z = Z.catalog) != null &&
                        Z.selection_enhancement_tag_source
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceCatalogTagSource"),
                                t.creative_sourcing_spec.catalog
                                  .selection_enhancement_tag_source,
                              ),
                              "creative_sourcing_spec.catalog.selection_enhancement_tag_source",
                              i.id,
                            )
                          : void 0,
                    }
                  : void 0,
              destination_screenshot_spec:
                (ee = t.creative_sourcing_spec) != null &&
                ee.destination_screenshot_spec
                  ? {
                      enroll_status:
                        (te = t.creative_sourcing_spec) != null &&
                        (te = te.destination_screenshot_spec) != null &&
                        te.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec
                                  .destination_screenshot_spec.enroll_status,
                              ),
                              "creative_sourcing_spec.destination_screenshot_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                      screenshot_image_hash:
                        (ne =
                          (re = t.creative_sourcing_spec) == null ||
                          (re = re.destination_screenshot_spec) == null
                            ? void 0
                            : re.screenshot_image_hash) != null
                          ? ne
                          : void 0,
                    }
                  : void 0,
              dynamic_data_refresh_spec: k(
                (oe = t.creative_sourcing_spec) == null
                  ? void 0
                  : oe.dynamic_data_refresh_spec,
              ),
              dynamic_site_links_spec:
                (ae = t.creative_sourcing_spec) != null &&
                ae.dynamic_site_links_spec
                  ? {
                      action_metadata:
                        (ie = t.creative_sourcing_spec) != null &&
                        (ie = ie.dynamic_site_links_spec) != null &&
                        (ie = ie.action_metadata) != null &&
                        ie.type
                          ? {
                              type: o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceActionType"),
                                  t.creative_sourcing_spec
                                    .dynamic_site_links_spec.action_metadata
                                    .type,
                                ),
                                "creative_sourcing_spec.dynamic_site_links_spec.action_metadata.type",
                                i.id,
                              ),
                            }
                          : void 0,
                      enroll_status:
                        (le = t.creative_sourcing_spec) != null &&
                        (le = le.dynamic_site_links_spec) != null &&
                        le.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec.dynamic_site_links_spec
                                  .enroll_status,
                              ),
                              "creative_sourcing_spec.dynamic_site_links_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                    }
                  : void 0,
              enable_social_feedback_preservation:
                (se =
                  (ue = t.creative_sourcing_spec) == null
                    ? void 0
                    : ue.enable_social_feedback_preservation) != null
                  ? se
                  : void 0,
              featured_offering_spec:
                (ce = t.creative_sourcing_spec) != null &&
                ce.featured_offering_spec
                  ? o("TypeCoercionUtils").coerceObjectToUndefined({
                      action_metadata:
                        (de = t.creative_sourcing_spec) != null &&
                        (de = de.featured_offering_spec) != null &&
                        de.action_metadata
                          ? o("TypeCoercionUtils").coerceObjectToUndefined({
                              type:
                                (me = t.creative_sourcing_spec) != null &&
                                (me = me.featured_offering_spec) != null &&
                                (me = me.action_metadata) != null &&
                                me.type
                                  ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                      r("getJSEnumSafe")(
                                        r("AdCreativeSourceActionType"),
                                        (pe = t.creative_sourcing_spec) ==
                                          null ||
                                          (pe = pe.featured_offering_spec) ==
                                            null ||
                                          (pe = pe.action_metadata) == null
                                          ? void 0
                                          : pe.type,
                                      ),
                                      "creative_sourcing_spec.featured_offering_spec.action_metadata.type",
                                      i.id,
                                    )
                                  : void 0,
                            })
                          : void 0,
                      adex_had_data:
                        (_e =
                          (fe = t.creative_sourcing_spec) == null ||
                          (fe = fe.featured_offering_spec) == null
                            ? void 0
                            : fe.adex_had_data) != null
                          ? _e
                          : void 0,
                      adex_had_impression:
                        (ge =
                          (he = t.creative_sourcing_spec) == null ||
                          (he = he.featured_offering_spec) == null
                            ? void 0
                            : he.adex_had_impression) != null
                          ? ge
                          : void 0,
                      default_status:
                        (ye = t.creative_sourcing_spec) != null &&
                        (ye = ye.featured_offering_spec) != null &&
                        ye.default_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                (Ce = t.creative_sourcing_spec) == null ||
                                  (Ce = Ce.featured_offering_spec) == null
                                  ? void 0
                                  : Ce.default_status,
                              ),
                              "creative_sourcing_spec.featured_offering_spec.default_status",
                              i.id,
                            )
                          : void 0,
                      enroll_status:
                        (be = t.creative_sourcing_spec) != null &&
                        (be = be.featured_offering_spec) != null &&
                        be.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                (ve = t.creative_sourcing_spec) == null ||
                                  (ve = ve.featured_offering_spec) == null
                                  ? void 0
                                  : ve.enroll_status,
                              ),
                              "creative_sourcing_spec.featured_offering_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                      media:
                        (Se = t.creative_sourcing_spec) != null &&
                        (Se = Se.featured_offering_spec) != null &&
                        Se.media
                          ? t.creative_sourcing_spec.featured_offering_spec.media.map(
                              function (e) {
                                var t, n, r, o, a;
                                return {
                                  description:
                                    (t = e == null ? void 0 : e.description) !=
                                    null
                                      ? t
                                      : void 0,
                                  image_hash:
                                    (n = e == null ? void 0 : e.image_hash) !=
                                    null
                                      ? n
                                      : void 0,
                                  image_url:
                                    (r = e == null ? void 0 : e.image_url) !=
                                    null
                                      ? r
                                      : void 0,
                                  title:
                                    (o = e == null ? void 0 : e.title) != null
                                      ? o
                                      : void 0,
                                  url:
                                    (a = e == null ? void 0 : e.url) != null
                                      ? a
                                      : void 0,
                                };
                              },
                            )
                          : void 0,
                    })
                  : void 0,
              ncs_testimonial:
                (Re = t.creative_sourcing_spec) != null && Re.ncs_testimonial
                  ? {
                      auto_linked_with_campaign_group_id:
                        (Le =
                          (Ee = t.creative_sourcing_spec) == null ||
                          (Ee = Ee.ncs_testimonial) == null
                            ? void 0
                            : Ee.auto_linked_with_campaign_group_id) != null
                          ? Le
                          : void 0,
                      brief_id:
                        (ke =
                          (Ie = t.creative_sourcing_spec) == null ||
                          (Ie = Ie.ncs_testimonial) == null
                            ? void 0
                            : Ie.brief_id) != null
                          ? ke
                          : void 0,
                    }
                  : void 0,
              pca_spec:
                ((Te = t.creative_sourcing_spec) == null ||
                (Te = Te.pca_spec) == null
                  ? void 0
                  : Te.pca_use_case) != null
                  ? {
                      pca_use_case:
                        typeof t.creative_sourcing_spec.pca_spec.pca_use_case ==
                        "number"
                          ? t.creative_sourcing_spec.pca_spec.pca_use_case
                          : o("TypeCoercionUtils").coerceNonMaybeValue(
                              o("enumUtils").coerceFromKey(
                                t.creative_sourcing_spec.pca_spec.pca_use_case,
                                r("PCAFormatType"),
                              ),
                              "creative_sourcing_spec.pca_spec.pca_use_case",
                              i.id,
                            ),
                    }
                  : void 0,
              product_media_metadata_spec:
                (De = t.creative_sourcing_spec) != null &&
                De.product_media_metadata_spec
                  ? {
                      description:
                        (xe =
                          ($e = t.creative_sourcing_spec) == null ||
                          ($e = $e.product_media_metadata_spec) == null
                            ? void 0
                            : $e.description) != null
                          ? xe
                          : void 0,
                      format_option:
                        (Pe =
                          (Ne = t.creative_sourcing_spec) == null ||
                          (Ne = Ne.product_media_metadata_spec) == null
                            ? void 0
                            : Ne.format_option) != null
                          ? Pe
                          : void 0,
                      headline:
                        (Me =
                          (we = t.creative_sourcing_spec) == null ||
                          (we = we.product_media_metadata_spec) == null
                            ? void 0
                            : we.headline) != null
                          ? Me
                          : void 0,
                      image_layer_specs: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        (Ae = t.creative_sourcing_spec) == null ||
                          (Ae = Ae.product_media_metadata_spec) == null ||
                          (Ae = Ae.image_layer_specs) == null
                          ? void 0
                          : Ae.map(function (e) {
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
                                I;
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
                                            e == null || (a = e.content) == null
                                              ? void 0
                                              : a.auto_show_enroll_status) !=
                                          null
                                            ? n
                                            : void 0,
                                        high_price:
                                          (i =
                                            e == null || (l = e.content) == null
                                              ? void 0
                                              : l.high_price) != null
                                            ? i
                                            : void 0,
                                        low_price:
                                          (s =
                                            e == null || (u = e.content) == null
                                              ? void 0
                                              : u.low_price) != null
                                            ? s
                                            : void 0,
                                        price:
                                          (c =
                                            e == null || (d = e.content) == null
                                              ? void 0
                                              : d.price) != null
                                            ? c
                                            : void 0,
                                        type:
                                          (m = r("getJSEnumSafe")(
                                            r(
                                              "DynamicImageLayerTextOverlayContentTypes",
                                            ),
                                            e == null || (p = e.content) == null
                                              ? void 0
                                              : p.type,
                                          )) != null
                                            ? m
                                            : void 0,
                                      }
                                    : void 0,
                                crop_image:
                                  (_ = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.crop_image,
                                    r("DynamicImageLayerCroppingOptions"),
                                  )) != null
                                    ? _
                                    : void 0,
                                frame_auto_show_enroll_status:
                                  (f =
                                    e == null
                                      ? void 0
                                      : e.frame_auto_show_enroll_status) != null
                                    ? f
                                    : void 0,
                                frame_image_hash:
                                  (g =
                                    e == null ? void 0 : e.frame_image_hash) !=
                                  null
                                    ? g
                                    : void 0,
                                frame_source:
                                  (h = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.frame_source,
                                    r("DynamicImageLayerFrameSources"),
                                  )) != null
                                    ? h
                                    : void 0,
                                image_source:
                                  (y = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.image_source,
                                    r("DynamicImageLayerImageSources"),
                                  )) != null
                                    ? y
                                    : void 0,
                                layer_type:
                                  (C = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.layer_type,
                                    r("DynamicImageLayerTypes"),
                                  )) != null
                                    ? C
                                    : void 0,
                                opacity:
                                  (b = e == null ? void 0 : e.opacity) != null
                                    ? b
                                    : void 0,
                                overlay_position:
                                  (v = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.overlay_position,
                                    r("DynamicImageLayerOverlayPositions"),
                                  )) != null
                                    ? v
                                    : void 0,
                                overlay_shape:
                                  (S = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.overlay_shape,
                                    r("DynamicImageLayerTextOverlayShapes"),
                                  )) != null
                                    ? S
                                    : void 0,
                                pad_image:
                                  (R = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.pad_image,
                                    r("DynamicImageLayerPaddingOptions"),
                                  )) != null
                                    ? R
                                    : void 0,
                                scale:
                                  (L = e == null ? void 0 : e.scale) != null
                                    ? L
                                    : void 0,
                                shape_color:
                                  (E = e == null ? void 0 : e.shape_color) !=
                                  null
                                    ? E
                                    : void 0,
                                text_color:
                                  (k = e == null ? void 0 : e.text_color) !=
                                  null
                                    ? k
                                    : void 0,
                                text_font:
                                  (I = o("enumUtils").coerceFromKey(
                                    e == null ? void 0 : e.text_font,
                                    r("DynamicImageLayerTextFonts"),
                                  )) != null
                                    ? I
                                    : void 0,
                              };
                            }),
                      ),
                      image_template_id:
                        (Fe =
                          (Oe = t.creative_sourcing_spec) == null ||
                          (Oe = Oe.product_media_metadata_spec) == null
                            ? void 0
                            : Oe.image_template_id) != null
                          ? Fe
                          : void 0,
                      image_template_spec:
                        (Be =
                          (We = t.creative_sourcing_spec) == null ||
                          (We = We.product_media_metadata_spec) == null
                            ? void 0
                            : We.image_template_spec) != null
                          ? Be
                          : void 0,
                      message:
                        (qe =
                          (Ue = t.creative_sourcing_spec) == null ||
                          (Ue = Ue.product_media_metadata_spec) == null
                            ? void 0
                            : Ue.message) != null
                          ? qe
                          : void 0,
                      multi_share_end_card:
                        (Ve =
                          (He = t.creative_sourcing_spec) == null ||
                          (He = He.product_media_metadata_spec) == null
                            ? void 0
                            : He.multi_share_end_card) != null
                          ? Ve
                          : void 0,
                      pinned_product_ids:
                        (Ge =
                          (ze = t.creative_sourcing_spec) == null ||
                          (ze = ze.product_media_metadata_spec) == null
                            ? void 0
                            : ze.pinned_product_ids) != null
                          ? Ge
                          : void 0,
                      prioritize_video:
                        (je =
                          (Ke = t.creative_sourcing_spec) == null ||
                          (Ke = Ke.product_media_metadata_spec) == null
                            ? void 0
                            : Ke.prioritize_video) != null
                          ? je
                          : void 0,
                    }
                  : void 0,
              promotion_metadata_spec: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (Qe = t.creative_sourcing_spec) != null &&
                  Qe.promotion_metadata_spec
                  ? t.creative_sourcing_spec.promotion_metadata_spec.map(
                      function (e) {
                        return {
                          end_date: e.end_date,
                          id: e.id,
                          promotion_source: e.promotion_source,
                          promotion_type: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.promotion_type,
                            "creative_sourcing_spec.promotion_metadata_spec[].promotion_type",
                            i.id,
                          ),
                          promotion_value: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.promotion_value,
                            "creative_sourcing_spec.promotion_metadata_spec[].promotion_value",
                            i.id,
                          ),
                          required_code: e.required_code,
                          start_date: e.start_date,
                        };
                      },
                    )
                  : [],
              ),
              site_links_data_consented:
                (Xe = t.creative_sourcing_spec) != null &&
                Xe.site_links_data_consented
                  ? babelHelpers.extends(
                      {
                        action_metadata:
                          (Ye = t.creative_sourcing_spec) != null &&
                          (Ye = Ye.site_links_data_consented) != null &&
                          (Ye = Ye.action_metadata) != null &&
                          Ye.type
                            ? {
                                type: o(
                                  "TypeCoercionUtils",
                                ).coerceNonMaybeValue(
                                  r("getJSEnumSafe")(
                                    r("AdCreativeSourceActionType"),
                                    t.creative_sourcing_spec
                                      .site_links_data_consented.action_metadata
                                      .type,
                                  ),
                                  "creative_sourcing_spec.site_links_data_consented.action_metadata.type",
                                  i.id,
                                ),
                              }
                            : void 0,
                        enroll_status:
                          (Je = t.creative_sourcing_spec) != null &&
                          (Je = Je.site_links_data_consented) != null &&
                          Je.enroll_status
                            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceEnrollStatus"),
                                  t.creative_sourcing_spec
                                    .site_links_data_consented.enroll_status,
                                ),
                                "creative_sourcing_spec.site_links_data_consented.enroll_status",
                                i.id,
                              )
                            : void 0,
                      },
                      (Ze = t.creative_sourcing_spec) != null &&
                        (Ze = Ze.site_links_data_consented) != null &&
                        Ze.scope
                        ? {
                            scope: r("getJSEnumSafe")(
                              r("AdCreativeSEConsentScope"),
                              t.creative_sourcing_spec.site_links_data_consented
                                .scope,
                            ),
                          }
                        : {},
                    )
                  : void 0,
              site_links_spec: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (et = t.creative_sourcing_spec) != null && et.site_links_spec
                  ? t.creative_sourcing_spec.site_links_spec.map(function (e) {
                      return {
                        is_site_link_sticky: e.is_site_link_sticky,
                        site_link_extra_metadata: e.site_link_extra_metadata,
                        site_link_hash: e.site_link_hash,
                        site_link_id: e.site_link_id,
                        site_link_image_hash: e.site_link_image_hash,
                        site_link_image_url: e.site_link_image_url,
                        site_link_language: e.site_link_language,
                        site_link_onsite_destination_id:
                          e.site_link_onsite_destination_id,
                        site_link_onsite_destination_type:
                          e.site_link_onsite_destination_type,
                        site_link_recommendation_type:
                          e.site_link_recommendation_type,
                        site_link_title: e.site_link_title,
                        site_link_url: e.site_link_url,
                        site_link_url_anchor: e.site_link_url_anchor,
                      };
                    })
                  : [],
              ),
              source_url:
                (tt =
                  (nt = t.creative_sourcing_spec) == null
                    ? void 0
                    : nt.source_url) != null
                  ? tt
                  : void 0,
              ugc_spec: h(
                (rt = t.creative_sourcing_spec) == null ? void 0 : rt.ugc_spec,
                t.format_transformation_spec,
              ),
              website_media_spec:
                (ot = t.creative_sourcing_spec) != null && ot.website_media_spec
                  ? {
                      action_metadata:
                        (at = t.creative_sourcing_spec) != null &&
                        (at = at.website_media_spec) != null &&
                        (at = at.action_metadata) != null &&
                        at.type
                          ? {
                              type: o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceActionType"),
                                  t.creative_sourcing_spec.website_media_spec
                                    .action_metadata.type,
                                ),
                                "creative_sourcing_spec.website_media_spec.action_metadata.type",
                                i.id,
                              ),
                            }
                          : void 0,
                      adex_had_data:
                        (it =
                          (lt = t.creative_sourcing_spec) == null ||
                          (lt = lt.website_media_spec) == null
                            ? void 0
                            : lt.adex_had_data) != null
                          ? it
                          : void 0,
                      adex_had_impression:
                        (st =
                          (ut = t.creative_sourcing_spec) == null ||
                          (ut = ut.website_media_spec) == null
                            ? void 0
                            : ut.adex_had_impression) != null
                          ? st
                          : void 0,
                      enroll_status:
                        (ct = t.creative_sourcing_spec) != null &&
                        (ct = ct.website_media_spec) != null &&
                        ct.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec.website_media_spec
                                  .enroll_status,
                              ),
                              "creative_sourcing_spec.website_media_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                      image_clusters: void 0,
                      media: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (dt = t.creative_sourcing_spec) != null &&
                          (dt = dt.website_media_spec) != null &&
                          dt.media
                          ? t.creative_sourcing_spec.website_media_spec.media.map(
                              function (e) {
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
                                  O;
                                return {
                                  aesthetic_relevance:
                                    (t = e.aesthetic_relevance) != null
                                      ? t
                                      : void 0,
                                  background_cleanliness:
                                    (n = e.background_cleanliness) != null
                                      ? n
                                      : void 0,
                                  background_color:
                                    (r = e.background_color) != null
                                      ? r
                                      : void 0,
                                  description:
                                    (o = e.description) != null ? o : void 0,
                                  duplicate_site_link_recommendation_type:
                                    (a =
                                      e.duplicate_site_link_recommendation_type) !=
                                    null
                                      ? a
                                      : void 0,
                                  duplicate_site_link_title:
                                    (i = e.duplicate_site_link_title) != null
                                      ? i
                                      : void 0,
                                  duplicate_site_link_url:
                                    (l = e.duplicate_site_link_url) != null
                                      ? l
                                      : void 0,
                                  fanout_link:
                                    (s = e.fanout_link) != null ? s : void 0,
                                  human_face_detection:
                                    (u = e.human_face_detection) != null
                                      ? u
                                      : void 0,
                                  image_asset_fbid:
                                    (c = e.image_asset_fbid) != null
                                      ? c
                                      : void 0,
                                  image_blurry:
                                    (d = e.image_blurry) != null ? d : void 0,
                                  image_hash:
                                    (m = e.image_hash) != null ? m : void 0,
                                  image_height:
                                    (p = e.image_height) != null ? p : void 0,
                                  image_sources:
                                    (_ = e.image_sources) != null ? _ : void 0,
                                  image_url:
                                    (f = e.image_url) != null ? f : void 0,
                                  image_width:
                                    (g = e.image_width) != null ? g : void 0,
                                  is_duplicate:
                                    (h = e.is_duplicate) != null ? h : void 0,
                                  is_guardrail_pass:
                                    (y = e.is_guardrail_pass) != null
                                      ? y
                                      : void 0,
                                  is_human_and_product:
                                    (C = e.is_human_and_product) != null
                                      ? C
                                      : void 0,
                                  is_human_and_service:
                                    (b = e.is_human_and_service) != null
                                      ? b
                                      : void 0,
                                  is_icon: (v = e.is_icon) != null ? v : void 0,
                                  is_illustration:
                                    (S = e.is_illustration) != null
                                      ? S
                                      : void 0,
                                  is_immersive_product:
                                    (R = e.is_immersive_product) != null
                                      ? R
                                      : void 0,
                                  is_landscape:
                                    (L = e.is_landscape) != null ? L : void 0,
                                  is_logo: (E = e.is_logo) != null ? E : void 0,
                                  is_og_image:
                                    (k = e.is_og_image) != null ? k : void 0,
                                  is_photo_collage:
                                    (I = e.is_photo_collage) != null
                                      ? I
                                      : void 0,
                                  is_poster:
                                    (T = e.is_poster) != null ? T : void 0,
                                  is_text_wall:
                                    (D = e.is_text_wall) != null ? D : void 0,
                                  logo_icon_detection:
                                    (x = e.logo_icon_detection) != null
                                      ? x
                                      : void 0,
                                  message_relevance:
                                    ($ = e.message_relevance) != null
                                      ? $
                                      : void 0,
                                  overall_relevance:
                                    (P = e.overall_relevance) != null
                                      ? P
                                      : void 0,
                                  product_focus:
                                    (N = e.product_focus) != null ? N : void 0,
                                  product_relevance:
                                    (M = e.product_relevance) != null
                                      ? M
                                      : void 0,
                                  similarity_score:
                                    (w = e.similarity_score) != null
                                      ? w
                                      : void 0,
                                  text: (A = e.text) != null ? A : void 0,
                                  text_heavy:
                                    (F = e.text_heavy) != null ? F : void 0,
                                  user_sentiment:
                                    (O = e.user_sentiment) != null ? O : void 0,
                                };
                              },
                            )
                          : [],
                      ),
                      scope:
                        (mt =
                          (pt = t.creative_sourcing_spec) == null ||
                          (pt = pt.website_media_spec) == null
                            ? void 0
                            : pt.scope) != null
                          ? mt
                          : void 0,
                    }
                  : void 0,
              website_summary_spec:
                (_t = t.creative_sourcing_spec) != null &&
                _t.website_summary_spec
                  ? {
                      action_metadata:
                        (ft = t.creative_sourcing_spec) != null &&
                        (ft = ft.website_summary_spec) != null &&
                        (ft = ft.action_metadata) != null &&
                        ft.type
                          ? {
                              type: o("TypeCoercionUtils").coerceNonMaybeValue(
                                r("getJSEnumSafe")(
                                  r("AdCreativeSourceActionType"),
                                  t.creative_sourcing_spec.website_summary_spec
                                    .action_metadata.type,
                                ),
                                "creative_sourcing_spec.website_summary_spec.action_metadata.type",
                                i.id,
                              ),
                            }
                          : void 0,
                      enroll_status:
                        (gt = t.creative_sourcing_spec) != null &&
                        (gt = gt.website_summary_spec) != null &&
                        gt.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                t.creative_sourcing_spec.website_summary_spec
                                  .enroll_status,
                              ),
                              "creative_sourcing_spec.website_summary_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                      is_selling_points_available:
                        (ht =
                          (yt = t.creative_sourcing_spec) == null ||
                          (yt = yt.website_summary_spec) == null
                            ? void 0
                            : yt.is_selling_points_available) != null
                          ? ht
                          : void 0,
                      is_summary_text_available:
                        (Ct =
                          (bt = t.creative_sourcing_spec) == null ||
                          (bt = bt.website_summary_spec) == null
                            ? void 0
                            : bt.is_summary_text_available) != null
                          ? Ct
                          : void 0,
                      mgenai_website_entity_id:
                        (vt =
                          (St = t.creative_sourcing_spec) == null ||
                          (St = St.website_summary_spec) == null
                            ? void 0
                            : St.mgenai_website_entity_id) != null
                          ? vt
                          : void 0,
                      page_text_signals_asset_id:
                        (Rt =
                          (Lt = t.creative_sourcing_spec) == null ||
                          (Lt = Lt.website_summary_spec) == null
                            ? void 0
                            : Lt.page_text_signals_asset_id) != null
                          ? Rt
                          : void 0,
                      selling_points:
                        (Et = t.creative_sourcing_spec) != null &&
                        (Et = Et.website_summary_spec) != null &&
                        Et.selling_points
                          ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                              (kt = t.creative_sourcing_spec) == null ||
                                (kt = kt.website_summary_spec) == null
                                ? void 0
                                : kt.selling_points.map(function (e) {
                                    var t, n, r, o, a;
                                    return {
                                      anchor_text:
                                        (t =
                                          e == null ? void 0 : e.anchor_text) !=
                                        null
                                          ? t
                                          : void 0,
                                      category:
                                        (n = e == null ? void 0 : e.category) !=
                                        null
                                          ? n
                                          : void 0,
                                      is_verbatim:
                                        (r =
                                          e == null ? void 0 : e.is_verbatim) !=
                                        null
                                          ? r
                                          : void 0,
                                      text:
                                        (o = e == null ? void 0 : e.text) !=
                                        null
                                          ? o
                                          : "",
                                      text_format:
                                        (a =
                                          e == null ? void 0 : e.text_format) !=
                                        null
                                          ? a
                                          : void 0,
                                    };
                                  }),
                            )
                          : [],
                      subfeatures: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        (It = t.creative_sourcing_spec) != null &&
                          (It = It.website_summary_spec) != null &&
                          It.subfeatures
                          ? t.creative_sourcing_spec.website_summary_spec.subfeatures.map(
                              function (e) {
                                var t, n;
                                return {
                                  action_metadata:
                                    (t = e.action_metadata) != null && t.type
                                      ? {
                                          type: o(
                                            "TypeCoercionUtils",
                                          ).coerceNonMaybeValue(
                                            r("getJSEnumSafe")(
                                              r("AdCreativeSourceActionType"),
                                              (n = e.action_metadata) == null
                                                ? void 0
                                                : n.type,
                                            ),
                                            "creative_sourcing_spec.website_summary_spec.subfeatures[].action_metadata.type",
                                            i.id,
                                          ),
                                        }
                                      : void 0,
                                  enroll_status: e.enroll_status
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        r("getJSEnumSafe")(
                                          r("AdCreativeSourceEnrollStatus"),
                                          e.enroll_status,
                                        ),
                                        "creative_sourcing_spec.website_summary_spec.subfeatures[].enroll_status",
                                        i.id,
                                      )
                                    : void 0,
                                  feature_name: e.feature_name
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        r("getJSEnumSafe")(
                                          r("CreativeMetadataSubfeature"),
                                          e.feature_name,
                                        ),
                                        "creative_sourcing_spec.website_summary_spec.subfeatures[].feature_name",
                                        i.id,
                                      )
                                    : void 0,
                                };
                              },
                            )
                          : [],
                      ),
                      summary_text:
                        (Tt =
                          (Dt = t.creative_sourcing_spec) == null ||
                          (Dt = Dt.website_summary_spec) == null
                            ? void 0
                            : Dt.summary_text) != null
                          ? Tt
                          : void 0,
                      webu_request_id:
                        (xt =
                          ($t = t.creative_sourcing_spec) == null ||
                          ($t = $t.website_summary_spec) == null
                            ? void 0
                            : $t.webu_request_id) != null
                          ? xt
                          : void 0,
                    }
                  : void 0,
            })
          : void 0,
        degrees_of_freedom_spec:
          (Pt = t.degrees_of_freedom_spec) != null &&
          Pt.ads_degrees_of_freedom_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                (Nt = t.degrees_of_freedom_spec) == null
                  ? void 0
                  : Nt.ads_degrees_of_freedom_spec,
              )
            : void 0,
        destination_spec: g(t.destination_spec),
        dynamic_ad_voice:
          (Mt = t.dynamic_local_ad_creative_attachment) != null &&
          Mt.dynamic_ad_voice
            ? o("TypeCoercionUtils").coerceNonMaybeValue(
                r("getJSEnumSafe")(
                  r("AdsDynamicAdVoices"),
                  t.dynamic_local_ad_creative_attachment.dynamic_ad_voice,
                ),
                "dynamic_local_ad_creative_attachment.dynamic_ad_voice",
                i.id,
              )
            : void 0,
        effective_authorization_category: void 0,
        effective_instagram_media_id: void 0,
        effective_instagram_story_id: void 0,
        effective_object_story_id:
          (wt = t.effective_object_story_id) != null ? wt : void 0,
        enable_direct_install:
          (At =
            (Ft = t.mobile_app_install_attachment) == null
              ? void 0
              : Ft.enable_direct_install) != null
            ? At
            : !1,
        existing_post_title: (Ot = t.existing_post_title) != null ? Ot : void 0,
        facebook_branded_content: t.facebook_branded_content
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              sponsor_page_id:
                (Bt =
                  (Wt = t.facebook_branded_content) == null
                    ? void 0
                    : Wt.sponsor_page_id) != null
                  ? Bt
                  : void 0,
            })
          : void 0,
        format_transformation_spec: o(
          "TypeCoercionUtils",
        ).coerceEmptyArrayToUndefined(t.format_transformation_spec.map(D)),
        generative_asset_spec:
          t.generative_asset_spec != null
            ? o(
                "TypeCoercionUtils",
              ).coerceObjectWithNullAndEmptyArraysToUndefined(
                babelHelpers.extends({}, t.generative_asset_spec, {
                  images:
                    ((qt = t.generative_asset_spec) == null
                      ? void 0
                      : qt.images) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            (Ut = t.generative_asset_spec) == null
                              ? void 0
                              : Ut.images,
                            {
                              enroll_status: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (Vt = t.generative_asset_spec) == null ||
                                  (Vt = Vt.images) == null
                                  ? void 0
                                  : Vt.enroll_status,
                              ),
                              hero_image: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (Ht = t.generative_asset_spec) == null ||
                                  (Ht = Ht.images) == null
                                  ? void 0
                                  : Ht.hero_image,
                              ),
                              variations:
                                ((Gt = t.generative_asset_spec) == null ||
                                (Gt = Gt.images) == null
                                  ? void 0
                                  : Gt.variations) != null
                                  ? o(
                                      "TypeCoercionUtils",
                                    ).coerceEmptyArrayToUndefined(
                                      (zt = t.generative_asset_spec) == null ||
                                        (zt = zt.images) == null
                                        ? void 0
                                        : zt.variations.map(function (e) {
                                            var t, n;
                                            return babelHelpers.extends({}, e, {
                                              action_metadata:
                                                e != null &&
                                                e.action_metadata &&
                                                (t = r("getJSEnumSafe")(
                                                  r(
                                                    "AdCreativeFeatureActionType",
                                                  ),
                                                  e == null
                                                    ? void 0
                                                    : e.action_metadata,
                                                )) != null
                                                  ? t
                                                  : void 0,
                                              enroll_status:
                                                e != null &&
                                                e.enroll_status &&
                                                (n = r("getJSEnumSafe")(
                                                  r(
                                                    "AdCreativeFeatureEnrollStatus",
                                                  ),
                                                  e == null
                                                    ? void 0
                                                    : e.enroll_status,
                                                )) != null
                                                  ? n
                                                  : void 0,
                                              hash: o(
                                                "TypeCoercionUtils",
                                              ).coerceNonMaybeValue(
                                                e.hash,
                                                "generative_asset_spec.images.variations[].hash",
                                                i.id,
                                              ),
                                            });
                                          }),
                                    )
                                  : void 0,
                            },
                          ),
                        )
                      : void 0,
                  logo_overlay:
                    ((jt = t.generative_asset_spec) == null
                      ? void 0
                      : jt.logo_overlay) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.logo_overlay,
                            {
                              enroll_status:
                                t.generative_asset_spec.logo_overlay
                                  .enroll_status &&
                                (Kt = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.logo_overlay
                                    .enroll_status,
                                )) != null
                                  ? Kt
                                  : void 0,
                              logos: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (Qt =
                                  (Xt = t.generative_asset_spec) == null ||
                                  (Xt = Xt.logo_overlay) == null
                                    ? void 0
                                    : Xt.logos.map(function (e) {
                                        return babelHelpers.extends({}, e, {
                                          hash: o(
                                            "TypeCoercionUtils",
                                          ).coerceNonMaybeValue(
                                            e.hash,
                                            "generative_asset_spec.logo_overlay.logos[].hash",
                                            i.id,
                                          ),
                                          selected: o(
                                            "TypeCoercionUtils",
                                          ).coerceNonMaybeValue(
                                            e.selected,
                                            "generative_asset_spec.logo_overlay.logos[].selected",
                                            i.id,
                                          ),
                                          source: o(
                                            "TypeCoercionUtils",
                                          ).coerceEmptyStringToUndefined(
                                            e.source,
                                          ),
                                        });
                                      })) != null
                                  ? Qt
                                  : [],
                              ),
                            },
                          ),
                        )
                      : void 0,
                  text_overlay:
                    ((Yt = t.generative_asset_spec) == null
                      ? void 0
                      : Yt.text_overlay) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.text_overlay,
                            {
                              action_metadata:
                                (Jt = t.generative_asset_spec) != null &&
                                (Jt = Jt.text_overlay) != null &&
                                Jt.action_metadata &&
                                (Zt = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureActionType"),
                                  (en = t.generative_asset_spec.text_overlay) ==
                                    null
                                    ? void 0
                                    : en.action_metadata,
                                )) != null
                                  ? Zt
                                  : void 0,
                              enroll_status:
                                (tn = t.generative_asset_spec) != null &&
                                (tn = tn.text_overlay) != null &&
                                tn.enroll_status &&
                                (nn = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.text_overlay
                                    .enroll_status,
                                )) != null
                                  ? nn
                                  : void 0,
                              font_name: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (rn = t.generative_asset_spec) == null ||
                                  (rn = rn.text_overlay) == null
                                  ? void 0
                                  : rn.font_name,
                              ),
                              font_style: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (on = t.generative_asset_spec) == null ||
                                  (on = on.text_overlay) == null
                                  ? void 0
                                  : on.font_style,
                              ),
                              texts: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (an =
                                  (ln = t.generative_asset_spec) == null ||
                                  (ln = ln.text_overlay) == null ||
                                  (ln = ln.texts) == null
                                    ? void 0
                                    : ln.map(function (e) {
                                        return babelHelpers.extends({}, e, {
                                          source: o(
                                            "TypeCoercionUtils",
                                          ).coerceEmptyStringToUndefined(
                                            e.source,
                                          ),
                                          text: o(
                                            "TypeCoercionUtils",
                                          ).coerceNonMaybeValue(
                                            e.text,
                                            "generative_asset_spec.text_overlay.texts[].text",
                                            i.id,
                                          ),
                                        });
                                      })) != null
                                  ? an
                                  : [],
                              ),
                            },
                          ),
                        )
                      : void 0,
                  transparency_metadata:
                    ((sn = t.generative_asset_spec) == null
                      ? void 0
                      : sn.transparency_metadata) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.transparency_metadata,
                            {
                              self_disclosure:
                                (un = t.generative_asset_spec) != null &&
                                (un = un.transparency_metadata) != null &&
                                un.self_disclosure
                                  ? o(
                                      "TypeCoercionUtils",
                                    ).coerceObjectToUndefined({
                                      enroll_status:
                                        (cn = t.generative_asset_spec) !=
                                          null &&
                                        (cn = cn.transparency_metadata) !=
                                          null &&
                                        (cn = cn.self_disclosure) != null &&
                                        cn.enroll_status &&
                                        (dn = r("getJSEnumSafe")(
                                          r("AdCreativeFeatureEnrollStatus"),
                                          (mn =
                                            t.generative_asset_spec
                                              .transparency_metadata) == null ||
                                            (mn = mn.self_disclosure) == null
                                            ? void 0
                                            : mn.enroll_status,
                                        )) != null
                                          ? dn
                                          : void 0,
                                    })
                                  : void 0,
                            },
                          ),
                        )
                      : void 0,
                  videos:
                    ((pn = t.generative_asset_spec) == null
                      ? void 0
                      : pn.videos) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.videos,
                            {
                              ad_sourced_asset:
                                (_n =
                                  t.generative_asset_spec.videos
                                    .ad_sourced_asset) != null
                                  ? _n
                                  : void 0,
                              enroll_status:
                                t.generative_asset_spec.videos.enroll_status &&
                                (fn = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.videos.enroll_status,
                                )) != null
                                  ? fn
                                  : void 0,
                              request_id:
                                (gn =
                                  (hn = t.generative_asset_spec) == null ||
                                  (hn = hn.videos) == null
                                    ? void 0
                                    : hn.request_id) != null
                                  ? gn
                                  : void 0,
                              variations: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (yn =
                                  (Cn = t.generative_asset_spec) == null ||
                                  (Cn = Cn.videos) == null ||
                                  (Cn = Cn.variations) == null
                                    ? void 0
                                    : Cn.map(function (e) {
                                        return babelHelpers.extends({}, e, {
                                          source_hash: o(
                                            "TypeCoercionUtils",
                                          ).coerceEmptyStringToUndefined(
                                            e.source_hash,
                                          ),
                                          video_id: o(
                                            "TypeCoercionUtils",
                                          ).coerceNonMaybeValue(
                                            e.video_id,
                                            "generative_asset_spec.videos.variations[].video_id",
                                            i.id,
                                          ),
                                        });
                                      })) != null
                                  ? yn
                                  : [],
                              ),
                              video_generation_status_list: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (bn = t.generative_asset_spec) == null ||
                                  (bn = bn.videos) == null
                                  ? void 0
                                  : bn.video_generation_status_list,
                              ),
                            },
                          ),
                        )
                      : void 0,
                }),
              )
            : void 0,
        id: (vn = t.id) != null ? vn : void 0,
        image_crops:
          (Sn =
            (Rn = t.image_crops) == null
              ? void 0
              : Rn.ad_image_crops_per_dimension_spec) != null
            ? Sn
            : void 0,
        image_hash: (Ln = t.image_hash_api) != null ? Ln : void 0,
        image_url: (En = t.image_url) != null ? En : void 0,
        instagram_actor_id: (kn = t.instagram_actor_id) != null ? kn : void 0,
        instagram_branded_content: t.instagram_branded_content_attachment
          ? {
              sponsor_id:
                (In =
                  (Tn = t.instagram_branded_content_attachment) == null
                    ? void 0
                    : Tn.sponsor_id) != null
                  ? In
                  : void 0,
            }
          : void 0,
        instagram_permalink_url: void 0,
        instagram_story_id: (Dn = t.instagram_story_id) != null ? Dn : void 0,
        instagram_user_id:
          (xn = o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(
            t.instagram_user_id,
          )) != null
            ? xn
            : void 0,
        instant_checkout_setting:
          ($n = o("enumUtils").coerceFromKey(
            t.instant_checkout_setting,
            r("AdInstantCheckoutSetting"),
          )) != null
            ? $n
            : void 0,
        interactive_components_spec:
          (Pn = t.interactive_components_spec) != null &&
          Pn.ad_creative_interactive_component_spec
            ? babelHelpers.extends(
                {},
                t.interactive_components_spec
                  .ad_creative_interactive_component_spec,
                {
                  child_attachments: t.interactive_components_spec
                    .ad_creative_interactive_component_spec.child_attachments
                    ? t.interactive_components_spec.ad_creative_interactive_component_spec.child_attachments.map(
                        function (e) {
                          var t;
                          return {
                            components: (t = e.components) != null ? t : [],
                          };
                        },
                      )
                    : void 0,
                },
              )
            : void 0,
        link_og_id: void 0,
        link_url: (Nn = t.link_url_from_api) != null ? Nn : void 0,
        live_video_reminder:
          t.live_video_reminder != null
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                enroll_status:
                  (Mn = t.live_video_reminder) != null &&
                  Mn.enroll_status &&
                  (wn = r("getJSEnumSafe")(
                    r("AdCreativeFeatureEnrollStatus"),
                    t.live_video_reminder.enroll_status,
                  )) != null
                    ? wn
                    : void 0,
                start_time:
                  (An =
                    (Fn = t.live_video_reminder) == null
                      ? void 0
                      : Fn.start_time) != null
                    ? An
                    : void 0,
              })
            : void 0,
        marketing_message_spec: o(
          "TypeCoercionUtils",
        ).coerceEmptyStringToUndefined(
          (On = t.marketing_message_attachment) == null
            ? void 0
            : On.message_json,
        ),
        marketing_message_structured_spec: t.marketing_message_attachment
          ? {
              asset_customization:
                ((Bn = t.marketing_message_attachment) == null
                  ? void 0
                  : Bn.asset_customization) != null
                  ? {
                      body:
                        (Wn =
                          (qn = t.marketing_message_attachment) == null ||
                          (qn = qn.asset_customization) == null
                            ? void 0
                            : qn.body) != null
                          ? Wn
                          : "",
                    }
                  : void 0,
              automation_config:
                ((Un = t.marketing_message_attachment) == null ||
                (Un = Un.automation_config) == null
                  ? void 0
                  : Un.config_id) != null
                  ? {
                      config_id:
                        (Vn = t.marketing_message_attachment) == null ||
                        (Vn = Vn.automation_config) == null
                          ? void 0
                          : Vn.config_id,
                    }
                  : void 0,
              autoreply:
                ((Hn = t.marketing_message_attachment) == null
                  ? void 0
                  : Hn.auto_reply) != null
                  ? {
                      buttons: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        (Gn = t.marketing_message_attachment) == null
                          ? void 0
                          : Gn.auto_reply.buttons.map(function (e) {
                              var t, n;
                              return {
                                coupon_code: e.coupon_code,
                                phone_number: e.phone_number,
                                preconfigured_response:
                                  e.preconfigured_response,
                                text: (t = e.text) != null ? t : "",
                                type:
                                  (n = r("getJSEnumSafe")(
                                    r("MarketingMessageButtonType"),
                                    e.type,
                                  )) != null
                                    ? n
                                    : "URL",
                                url: e.url,
                              };
                            }),
                      ),
                      image_hash:
                        (zn = t.marketing_message_attachment) == null ||
                        (zn = zn.auto_reply) == null
                          ? void 0
                          : zn.image_hash,
                      is_optimized_auto_reply:
                        (jn = t.marketing_message_attachment) == null ||
                        (jn = jn.auto_reply) == null
                          ? void 0
                          : jn.is_optimized_auto_reply,
                      save_template:
                        (Kn = t.marketing_message_attachment) == null ||
                        (Kn = Kn.auto_reply) == null
                          ? void 0
                          : Kn.save_template,
                      template_name:
                        (Qn = t.marketing_message_attachment) == null ||
                        (Qn = Qn.auto_reply) == null
                          ? void 0
                          : Qn.template_name,
                      text:
                        (Xn = t.marketing_message_attachment) == null ||
                        (Xn = Xn.auto_reply) == null
                          ? void 0
                          : Xn.text,
                      video_id:
                        (Yn = t.marketing_message_attachment) == null ||
                        (Yn = Yn.auto_reply) == null
                          ? void 0
                          : Yn.video_id,
                      video_thumbnail_url:
                        (Jn = t.marketing_message_attachment) == null ||
                        (Jn = Jn.auto_reply) == null
                          ? void 0
                          : Jn.video_thumbnail_url,
                    }
                  : void 0,
              buttons: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                (Zn = t.marketing_message_attachment) == null
                  ? void 0
                  : Zn.buttons.map(function (e) {
                      var t, n, a, i, l, s, u, c, d, m, p;
                      return e.is_derived_from_cta !== !0
                        ? {
                            android_app_metadata:
                              e.android_app_metadata != null
                                ? {
                                    app_store_url:
                                      (t = e.android_app_metadata) == null
                                        ? void 0
                                        : t.app_store_url,
                                    deep_link_url:
                                      (n =
                                        (a = e.android_app_metadata) == null
                                          ? void 0
                                          : a.deep_link_url) != null
                                        ? n
                                        : "",
                                    type: o(
                                      "MarketingMessageButtonUtils",
                                    ).getWhatsAppAppLinkTreatmentTypeFromGraphQLType(
                                      (i = e.android_app_metadata.type) != null
                                        ? i
                                        : "DEEPLINK_WITH_WEB_FALLBACK",
                                    ),
                                  }
                                : void 0,
                            app_id: e.app_id,
                            coupon_code: e.coupon_code,
                            ios_app_metadata:
                              e.ios_app_metadata != null
                                ? {
                                    app_store_url:
                                      (l = e.ios_app_metadata) == null
                                        ? void 0
                                        : l.app_store_url,
                                    deep_link_url:
                                      (s =
                                        (u = e.ios_app_metadata) == null
                                          ? void 0
                                          : u.deep_link_url) != null
                                        ? s
                                        : "",
                                    type: o(
                                      "MarketingMessageButtonUtils",
                                    ).getWhatsAppAppLinkTreatmentTypeFromGraphQLType(
                                      (c =
                                        (d = e.ios_app_metadata) == null
                                          ? void 0
                                          : d.type) != null
                                        ? c
                                        : "DEEPLINK_WITH_WEB_FALLBACK",
                                    ),
                                  }
                                : void 0,
                            phone_number: e.phone_number,
                            preconfigured_response: e.preconfigured_response,
                            quick_reply_payload: e.quick_reply_payload,
                            text: (m = e.text) != null ? m : "",
                            type:
                              (p = r("getJSEnumSafe")(
                                r("MarketingMessageButtonType"),
                                e.type,
                              )) != null
                                ? p
                                : "URL",
                            url: e.url,
                          }
                        : null;
                    }),
              ),
              conversation_template_id:
                (er =
                  (tr = t.marketing_message_attachment) == null
                    ? void 0
                    : tr.conversation_template_id) != null
                  ? er
                  : void 0,
              dynamic_product_message_spec:
                ((nr = t.marketing_message_attachment) == null
                  ? void 0
                  : nr.dynamic_product_message_spec) != null
                  ? {
                      description:
                        (rr =
                          (or = t.marketing_message_attachment) == null ||
                          (or = or.dynamic_product_message_spec) == null
                            ? void 0
                            : or.description) != null
                          ? rr
                          : "",
                      headline:
                        (ar =
                          (ir = t.marketing_message_attachment) == null ||
                          (ir = ir.dynamic_product_message_spec) == null
                            ? void 0
                            : ir.headline) != null
                          ? ar
                          : "",
                      text:
                        (lr =
                          (sr = t.marketing_message_attachment) == null ||
                          (sr = sr.dynamic_product_message_spec) == null
                            ? void 0
                            : sr.text) != null
                          ? lr
                          : "",
                    }
                  : void 0,
              footer:
                (ur =
                  (cr = t.marketing_message_attachment) == null
                    ? void 0
                    : cr.footer) != null
                  ? ur
                  : void 0,
              greeting:
                (dr =
                  (mr = t.marketing_message_attachment) == null
                    ? void 0
                    : mr.greeting) != null
                  ? dr
                  : void 0,
              is_optimized_text:
                (pr =
                  (_r = t.marketing_message_attachment) == null
                    ? void 0
                    : _r.is_optimized_text) != null
                  ? pr
                  : void 0,
              language:
                (fr = Object.keys(r("HSMAvailableLanguagesType")).find(
                  function (e) {
                    var n;
                    return (
                      e ===
                      ((n = t.marketing_message_attachment) == null
                        ? void 0
                        : n.language)
                    );
                  },
                )) != null
                  ? fr
                  : void 0,
              offer:
                ((gr = t.marketing_message_attachment) == null
                  ? void 0
                  : gr.offer) != null
                  ? {
                      expiration_time:
                        (hr = t.marketing_message_attachment) == null ||
                        (hr = hr.offer) == null
                          ? void 0
                          : hr.expiration_time_iso_string,
                      is_offer_code_personalized:
                        (yr =
                          (Cr = t.marketing_message_attachment) == null ||
                          (Cr = Cr.offer) == null
                            ? void 0
                            : Cr.is_offer_code_personalized) != null
                          ? yr
                          : !1,
                      text:
                        (br = t.marketing_message_attachment) == null ||
                        (br = br.offer) == null
                          ? void 0
                          : br.text,
                    }
                  : void 0,
            }
          : void 0,
        media_optimization_spec: T(t.media_optimization_spec),
        media_sourcing_spec: t.media_sourcing_spec
          ? o(
              "TypeCoercionUtils",
            ).coerceObjectWithNullAndEmptyArraysToUndefined(
              babelHelpers.extends({}, t.media_sourcing_spec, {
                bodies: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                  (vr = t.media_sourcing_spec) == null ||
                    (vr = vr.bodies) == null
                    ? void 0
                    : vr.map(function (e) {
                        var t, n, a, l, s, u, c;
                        return {
                          action_type:
                            (t = o("enumUtils").coerceFromKey(
                              e.action_type,
                              r("AdsAPIAssetFeedTextActionType"),
                            )) != null
                              ? t
                              : void 0,
                          asset_source:
                            (n = e.asset_source) != null ? n : void 0,
                          language: (a = e.language) != null ? a : void 0,
                          target_audience:
                            (l = e.target_audience) != null ? l : void 0,
                          text:
                            e.text != null
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  e.text,
                                  "media_sourcing_spec.bodies[].text",
                                  i.id,
                                )
                              : void 0,
                          text_gen_input_text:
                            (s = e.text_gen_input_text) != null ? s : void 0,
                          text_gen_original_text:
                            (u = e.text_gen_original_text) != null ? u : void 0,
                          uuid: (c = e.uuid) != null ? c : void 0,
                        };
                      }),
                ),
                descriptions: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Sr = t.media_sourcing_spec) == null ||
                    (Sr = Sr.descriptions) == null
                    ? void 0
                    : Sr.map(function (e) {
                        return {
                          text:
                            e.text != null
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  e.text,
                                  "media_sourcing_spec.descriptions[].text",
                                  i.id,
                                )
                              : void 0,
                        };
                      }),
                ),
                destinations: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Rr = t.media_sourcing_spec) == null ||
                    (Rr = Rr.destinations) == null
                    ? void 0
                    : Rr.map(function (e) {
                        return {
                          display_url:
                            e.display_url != null
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  e.display_url,
                                  "media_sourcing_spec.destinations[].display_url",
                                  i.id,
                                )
                              : void 0,
                          url:
                            e.url != null
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  e.url,
                                  "media_sourcing_spec.destinations[].url",
                                  i.id,
                                )
                              : "",
                        };
                      }),
                ),
                images:
                  (Lr = t.media_sourcing_spec) != null && Lr.images
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (Er = t.media_sourcing_spec) == null ||
                          (Er = Er.images) == null
                          ? void 0
                          : Er.map(function (t) {
                              var n,
                                a,
                                l,
                                s,
                                u,
                                c,
                                d,
                                m,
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
                                L = t.creative_audience_pairing_persona,
                                E = t.gen_ai_metadata,
                                k = t.variant_types,
                                I = babelHelpers.objectWithoutPropertiesLoose(
                                  t,
                                  e,
                                );
                              return babelHelpers.extends({}, I, {
                                action_metadata:
                                  (n = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureActionType"),
                                    I.action_metadata,
                                  )) != null
                                    ? n
                                    : void 0,
                                creation_source:
                                  I.creation_source != null
                                    ? I.creation_source
                                    : void 0,
                                creative_audience_pairing_persona:
                                  L != null
                                    ? {
                                        age_max:
                                          (a = L.age_max) != null ? a : void 0,
                                        age_min:
                                          (l = L.age_min) != null ? l : void 0,
                                        genders: r("filterNulls")(
                                          L.genders.map(function (e) {
                                            var t;
                                            return (t = o("enumUtils").coerce(
                                              e,
                                              r("AdsTargetingGender"),
                                            )) != null
                                              ? t
                                              : null;
                                          }),
                                        ),
                                      }
                                    : void 0,
                                destination_customizations:
                                  (s = I.destination_customizations) == null
                                    ? void 0
                                    : s.map(function (e) {
                                        return {
                                          display_url:
                                            e.display_url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.display_url,
                                                  "media_sourcing_spec.images[].destination_customizations[].display_url",
                                                  i.id,
                                                )
                                              : void 0,
                                          url:
                                            e.url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.url,
                                                  "media_sourcing_spec.images[].destination_customizations[].url",
                                                  i.id,
                                                )
                                              : "",
                                        };
                                      }),
                                gen_ai_metadata:
                                  E != null && !r("justknobx")._("1042")
                                    ? {
                                        adoption_entrypoint: p(
                                          E.adoption_entrypoint,
                                        ),
                                        user_action:
                                          (u = r("getJSEnumSafe")(
                                            r("AdCreativeFeatureActionType"),
                                            E.user_action,
                                          )) != null
                                            ? u
                                            : void 0,
                                      }
                                    : void 0,
                                group_id:
                                  I.group_id != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        I.group_id,
                                        "media_sourcing_spec.images[].group_id",
                                        i.id,
                                      )
                                    : void 0,
                                hash:
                                  I.hash != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        I.hash,
                                        "media_sourcing_spec.images[].hash",
                                        i.id,
                                      )
                                    : void 0,
                                image_crops:
                                  (c = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (d = I.image_crops) == null
                                      ? void 0
                                      : d.map(function (e) {
                                          var t, n, a;
                                          return {
                                            crop_spec:
                                              e != null &&
                                              (t = e.crop_spec) != null &&
                                              t.ad_image_crops_per_dimension_spec
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceObjectToUndefined(
                                                    e == null ||
                                                      (n = e.crop_spec) == null
                                                      ? void 0
                                                      : n.ad_image_crops_per_dimension_spec,
                                                  )
                                                : void 0,
                                            type:
                                              (a = r("getJSEnumSafe")(
                                                r("MultiMediaCropType"),
                                                e == null ? void 0 : e.type,
                                              )) != null
                                                ? a
                                                : void 0,
                                          };
                                        }),
                                  )) != null
                                    ? c
                                    : void 0,
                                opt_in_status: o(
                                  "AdsCreativeFlexSpecUtils",
                                ).convertSpecStringToRelatedMediaSelection(
                                  I.opt_in_status,
                                ),
                                organic_media_source:
                                  I.organic_media_source != null
                                    ? {
                                        original_ig_account_fbid:
                                          (m =
                                            I.organic_media_source
                                              .original_ig_account_fbid) != null
                                            ? m
                                            : void 0,
                                        original_ig_media_fbid:
                                          (_ =
                                            I.organic_media_source
                                              .original_ig_media_fbid) != null
                                            ? _
                                            : void 0,
                                        original_ig_media_permalink:
                                          (f =
                                            I.organic_media_source
                                              .original_ig_media_permalink) !=
                                          null
                                            ? f
                                            : void 0,
                                      }
                                    : void 0,
                                placement_customizations:
                                  (g = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (h = I.placement_customizations) == null
                                      ? void 0
                                      : h.map(function (e) {
                                          var t, n;
                                          return babelHelpers.extends({}, e, {
                                            placement_exclusions:
                                              (t = o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                e.placement_exclusions,
                                              )) != null
                                                ? t
                                                : void 0,
                                            publisher_platform:
                                              (n = r("getJSEnumSafe")(
                                                r("AdsAPIPublisherPlatform"),
                                                e.publisher_platform,
                                              )) != null
                                                ? n
                                                : void 0,
                                          });
                                        }),
                                  )) != null
                                    ? g
                                    : void 0,
                                retriever_sources:
                                  (y =
                                    (C = I.retriever_sources) == null
                                      ? void 0
                                      : C.map(
                                          o("AdsCreativeFlexSpecUtils")
                                            .convertSpecStringToRetrieverSource,
                                        ).filter(Boolean)) != null
                                    ? y
                                    : void 0,
                                source:
                                  (b = r("getJSEnumSafe")(
                                    r("CreativeMultiMediaSource"),
                                    I == null ? void 0 : I.source,
                                  )) != null
                                    ? b
                                    : void 0,
                                text_customizations: {
                                  bodies: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (v = I.text_customizations) == null ||
                                      (v = v.bodies) == null
                                      ? void 0
                                      : v.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.images[].text_customizations.bodies[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  descriptions: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (S = I.text_customizations) == null ||
                                      (S = S.descriptions) == null
                                      ? void 0
                                      : S.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.images[].text_customizations.descriptions[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  titles: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (R = I.text_customizations) == null ||
                                      (R = R.titles) == null
                                      ? void 0
                                      : R.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.images[].text_customizations.titles[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                },
                                url:
                                  I.url != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        I.url,
                                        "media_sourcing_spec.images[].url",
                                        i.id,
                                      )
                                    : void 0,
                                variant_types:
                                  k != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceEmptyArrayToUndefined(
                                        r("filterNulls")(
                                          k.map(function (e) {
                                            var t;
                                            return (t = r("getJSEnumSafe")(
                                              r("AdsAspectRatioTypes"),
                                              e,
                                            )) != null
                                              ? t
                                              : null;
                                          }),
                                        ),
                                      )
                                    : void 0,
                              });
                            }),
                      )
                    : void 0,
                posts:
                  (kr = t.media_sourcing_spec) != null && kr.posts
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (Ir = t.media_sourcing_spec) == null ||
                          (Ir = Ir.posts) == null
                          ? void 0
                          : Ir.map(function (e) {
                              var t, n, a, l, s, u, c;
                              return {
                                destination_customizations:
                                  (t = e.destination_customizations) == null
                                    ? void 0
                                    : t.map(function (e) {
                                        return {
                                          display_url:
                                            e.display_url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.display_url,
                                                  "media_sourcing_spec.posts[].destination_customizations[].display_url",
                                                  i.id,
                                                )
                                              : void 0,
                                          url:
                                            e.url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.url,
                                                  "media_sourcing_spec.posts[].destination_customizations[].url",
                                                  i.id,
                                                )
                                              : "",
                                        };
                                      }),
                                placement_customizations:
                                  (n = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (a = e.placement_customizations) == null
                                      ? void 0
                                      : a.map(function (e) {
                                          var t, n;
                                          return babelHelpers.extends({}, e, {
                                            placement_exclusions:
                                              (t = o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                e.placement_exclusions,
                                              )) != null
                                                ? t
                                                : void 0,
                                            publisher_platform:
                                              (n = r("getJSEnumSafe")(
                                                r("AdsAPIPublisherPlatform"),
                                                e.publisher_platform,
                                              )) != null
                                                ? n
                                                : void 0,
                                          });
                                        }),
                                  )) != null
                                    ? n
                                    : void 0,
                                post_id:
                                  e.post_id != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        e.post_id,
                                        "media_sourcing_spec.posts[].post_id",
                                        i.id,
                                      )
                                    : void 0,
                                source:
                                  (l = o(
                                    "CreativeMultiMediaPostSourceUtils.facebook",
                                  ).toJSEnum(e == null ? void 0 : e.source)) !=
                                  null
                                    ? l
                                    : void 0,
                                text_customizations: {
                                  bodies: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (s = e.text_customizations) == null ||
                                      (s = s.bodies) == null
                                      ? void 0
                                      : s.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.posts[].text_customizations.bodies[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  descriptions: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (u = e.text_customizations) == null ||
                                      (u = u.descriptions) == null
                                      ? void 0
                                      : u.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.posts[].text_customizations.descriptions[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  titles: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (c = e.text_customizations) == null ||
                                      (c = c.titles) == null
                                      ? void 0
                                      : c.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.posts[].text_customizations.titles[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                },
                              };
                            }),
                      )
                    : void 0,
                push_metadata_ids: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Tr = t.media_sourcing_spec) == null ||
                    (Tr = Tr.push_metadata_ids) == null
                    ? void 0
                    : Tr.map(function (e) {
                        return o("TypeCoercionUtils").coerceMaybeNumberToString(
                          e,
                        );
                      }),
                ),
                related_media:
                  (Dr = t.media_sourcing_spec) != null && Dr.related_media
                    ? o(
                        "TypeCoercionUtils",
                      ).coerceObjectWithNullAndEmptyArraysToUndefined(
                        babelHelpers.extends(
                          {},
                          (xr = t.media_sourcing_spec) == null
                            ? void 0
                            : xr.related_media,
                          {
                            images:
                              ($r = t.media_sourcing_spec) != null &&
                              ($r = $r.related_media) != null &&
                              $r.images
                                ? o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (Pr = t.media_sourcing_spec) == null ||
                                      (Pr = Pr.related_media) == null
                                      ? void 0
                                      : Pr.images.map(function (e) {
                                          var t,
                                            n,
                                            a,
                                            l,
                                            s,
                                            u,
                                            c,
                                            d,
                                            m,
                                            p,
                                            _,
                                            f;
                                          return babelHelpers.extends({}, e, {
                                            action_metadata:
                                              e.action_metadata &&
                                              (t = r("getJSEnumSafe")(
                                                r(
                                                  "AdCreativeFeatureActionType",
                                                ),
                                                e.action_metadata,
                                              )) != null
                                                ? t
                                                : void 0,
                                            creation_source:
                                              e.creation_source != null
                                                ? e.creation_source
                                                : void 0,
                                            destination_customizations:
                                              (n =
                                                e.destination_customizations) ==
                                              null
                                                ? void 0
                                                : n.map(function (e) {
                                                    return {
                                                      display_url:
                                                        e.display_url != null
                                                          ? o(
                                                              "TypeCoercionUtils",
                                                            ).coerceNonMaybeValue(
                                                              e.display_url,
                                                              "media_sourcing_spec.related_media.images[].destination_customizations[].display_url",
                                                              i.id,
                                                            )
                                                          : void 0,
                                                      url:
                                                        e.url != null
                                                          ? o(
                                                              "TypeCoercionUtils",
                                                            ).coerceNonMaybeValue(
                                                              e.url,
                                                              "media_sourcing_spec.related_media.images[].destination_customizations[].url",
                                                              i.id,
                                                            )
                                                          : "",
                                                    };
                                                  }),
                                            hash:
                                              e.hash != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.hash,
                                                    "media_sourcing_spec.related_media.images[].hash",
                                                    i.id,
                                                  )
                                                : void 0,
                                            image_crops:
                                              (a = e.image_crops) != null &&
                                              a.ad_image_crops_per_dimension_spec
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceObjectToUndefined(
                                                    (l = e.image_crops) == null
                                                      ? void 0
                                                      : l.ad_image_crops_per_dimension_spec,
                                                  )
                                                : void 0,
                                            opt_in_status: o(
                                              "AdsCreativeFlexSpecUtils",
                                            ).convertSpecStringToRelatedMediaSelection(
                                              e.opt_in_status,
                                            ),
                                            organic_media_source:
                                              e.organic_media_source != null
                                                ? {
                                                    original_ig_account_fbid:
                                                      (s =
                                                        e.organic_media_source
                                                          .original_ig_account_fbid) !=
                                                      null
                                                        ? s
                                                        : void 0,
                                                    original_ig_media_fbid:
                                                      (u =
                                                        e.organic_media_source
                                                          .original_ig_media_fbid) !=
                                                      null
                                                        ? u
                                                        : void 0,
                                                    original_ig_media_permalink:
                                                      (c =
                                                        e.organic_media_source
                                                          .original_ig_media_permalink) !=
                                                      null
                                                        ? c
                                                        : void 0,
                                                  }
                                                : void 0,
                                            retriever_sources:
                                              (d =
                                                (m = e.retriever_sources) ==
                                                null
                                                  ? void 0
                                                  : m
                                                      .map(
                                                        o(
                                                          "AdsCreativeFlexSpecUtils",
                                                        )
                                                          .convertSpecStringToRetrieverSource,
                                                      )
                                                      .filter(Boolean)) != null
                                                ? d
                                                : void 0,
                                            text_customizations: {
                                              bodies: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (p = e.text_customizations) ==
                                                  null || (p = p.bodies) == null
                                                  ? void 0
                                                  : p.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.images[].text_customizations.bodies[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                              descriptions: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (_ = e.text_customizations) ==
                                                  null ||
                                                  (_ = _.descriptions) == null
                                                  ? void 0
                                                  : _.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.images[].text_customizations.descriptions[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                              titles: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (f = e.text_customizations) ==
                                                  null || (f = f.titles) == null
                                                  ? void 0
                                                  : f.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.images[].text_customizations.titles[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                            },
                                            url:
                                              e.url != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.url,
                                                    "media_sourcing_spec.related_media.images[].url",
                                                    i.id,
                                                  )
                                                : void 0,
                                          });
                                        }),
                                  )
                                : void 0,
                            videos:
                              (Nr = t.media_sourcing_spec) != null &&
                              (Nr = Nr.related_media) != null &&
                              Nr.videos
                                ? o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (Mr = t.media_sourcing_spec) == null ||
                                      (Mr = Mr.related_media) == null
                                      ? void 0
                                      : Mr.videos.map(function (e) {
                                          var t, n, a, l, s, u, c, d, m, p;
                                          return babelHelpers.extends({}, e, {
                                            action_metadata:
                                              e.action_metadata &&
                                              (t = r("getJSEnumSafe")(
                                                r(
                                                  "AdCreativeFeatureActionType",
                                                ),
                                                e.action_metadata,
                                              )) != null
                                                ? t
                                                : void 0,
                                            creation_source:
                                              e.creation_source != null
                                                ? e.creation_source
                                                : void 0,
                                            destination_customizations:
                                              (n =
                                                e.destination_customizations) ==
                                              null
                                                ? void 0
                                                : n.map(function (e) {
                                                    return {
                                                      display_url:
                                                        e.display_url != null
                                                          ? o(
                                                              "TypeCoercionUtils",
                                                            ).coerceNonMaybeValue(
                                                              e.display_url,
                                                              "media_sourcing_spec.related_media.videos[].destination_customizations[].display_url",
                                                              i.id,
                                                            )
                                                          : void 0,
                                                      url:
                                                        e.url != null
                                                          ? o(
                                                              "TypeCoercionUtils",
                                                            ).coerceNonMaybeValue(
                                                              e.url,
                                                              "media_sourcing_spec.related_media.videos[].destination_customizations[].url",
                                                              i.id,
                                                            )
                                                          : "",
                                                    };
                                                  }),
                                            opt_in_status: o(
                                              "AdsCreativeFlexSpecUtils",
                                            ).convertSpecStringToRelatedMediaSelection(
                                              e.opt_in_status,
                                            ),
                                            organic_media_source:
                                              e.organic_media_source != null
                                                ? {
                                                    original_ig_account_fbid:
                                                      (a =
                                                        e.organic_media_source
                                                          .original_ig_account_fbid) !=
                                                      null
                                                        ? a
                                                        : void 0,
                                                    original_ig_media_fbid:
                                                      (l =
                                                        e.organic_media_source
                                                          .original_ig_media_fbid) !=
                                                      null
                                                        ? l
                                                        : void 0,
                                                    original_ig_media_permalink:
                                                      (s =
                                                        e.organic_media_source
                                                          .original_ig_media_permalink) !=
                                                      null
                                                        ? s
                                                        : void 0,
                                                  }
                                                : void 0,
                                            retriever_sources:
                                              (u =
                                                (c = e.retriever_sources) ==
                                                null
                                                  ? void 0
                                                  : c
                                                      .map(
                                                        o(
                                                          "AdsCreativeFlexSpecUtils",
                                                        )
                                                          .convertSpecStringToRetrieverSource,
                                                      )
                                                      .filter(Boolean)) != null
                                                ? u
                                                : void 0,
                                            text_customizations: {
                                              bodies: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (d = e.text_customizations) ==
                                                  null || (d = d.bodies) == null
                                                  ? void 0
                                                  : d.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.videos[].text_customizations.bodies[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                              descriptions: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (m = e.text_customizations) ==
                                                  null ||
                                                  (m = m.descriptions) == null
                                                  ? void 0
                                                  : m.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.videos[].text_customizations.descriptions[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                              titles: o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                (p = e.text_customizations) ==
                                                  null || (p = p.titles) == null
                                                  ? void 0
                                                  : p.map(function (e) {
                                                      return {
                                                        text:
                                                          e.text != null
                                                            ? o(
                                                                "TypeCoercionUtils",
                                                              ).coerceNonMaybeValue(
                                                                e.text,
                                                                "media_sourcing_spec.related_media.videos[].text_customizations.titles[].text",
                                                                i.id,
                                                              )
                                                            : void 0,
                                                      };
                                                    }),
                                              ),
                                            },
                                            video_id: o(
                                              "TypeCoercionUtils",
                                            ).coerceNonMaybeValue(
                                              e.video_id,
                                              "media_sourcing_spec.related_media.videos[].video_id",
                                              i.id,
                                            ),
                                          });
                                        }),
                                  )
                                : void 0,
                          },
                        ),
                      )
                    : void 0,
                titles: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                  (wr = t.media_sourcing_spec) == null ||
                    (wr = wr.titles) == null
                    ? void 0
                    : wr.map(function (e) {
                        var t, n, a, l, s, u, c;
                        return {
                          action_type:
                            (t = o("enumUtils").coerceFromKey(
                              e.action_type,
                              r("AdsAPIAssetFeedTextActionType"),
                            )) != null
                              ? t
                              : void 0,
                          asset_source:
                            (n = e.asset_source) != null ? n : void 0,
                          language: (a = e.language) != null ? a : void 0,
                          target_audience:
                            (l = e.target_audience) != null ? l : void 0,
                          text:
                            e.text != null
                              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                  e.text,
                                  "media_sourcing_spec.titles[].text",
                                  i.id,
                                )
                              : void 0,
                          text_gen_input_text:
                            (s = e.text_gen_input_text) != null ? s : void 0,
                          text_gen_original_text:
                            (u = e.text_gen_original_text) != null ? u : void 0,
                          uuid: (c = e.uuid) != null ? c : void 0,
                        };
                      }),
                ),
                videos:
                  (Ar = t.media_sourcing_spec) != null && Ar.videos
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (Fr = t.media_sourcing_spec) == null ||
                          (Fr = Fr.videos) == null
                          ? void 0
                          : Fr.map(function (e) {
                              var t,
                                n,
                                a,
                                l,
                                u,
                                c,
                                d,
                                m,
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
                                E = e.creative_audience_pairing_persona,
                                k = e.gen_ai_metadata,
                                I = e.thumbnail_gen_ai_metadata,
                                T = e.variant_types,
                                D = babelHelpers.objectWithoutPropertiesLoose(
                                  e,
                                  s,
                                );
                              return babelHelpers.extends({}, D, {
                                action_metadata:
                                  (t = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureActionType"),
                                    D.action_metadata,
                                  )) != null
                                    ? t
                                    : void 0,
                                creation_source:
                                  D.creation_source != null
                                    ? D.creation_source
                                    : void 0,
                                creative_audience_pairing_persona:
                                  E != null
                                    ? {
                                        age_max:
                                          (n = E.age_max) != null ? n : void 0,
                                        age_min:
                                          (a = E.age_min) != null ? a : void 0,
                                        genders: r("filterNulls")(
                                          E.genders.map(function (e) {
                                            var t;
                                            return (t = o("enumUtils").coerce(
                                              e,
                                              r("AdsTargetingGender"),
                                            )) != null
                                              ? t
                                              : null;
                                          }),
                                        ),
                                      }
                                    : void 0,
                                destination_customizations:
                                  (l = D.destination_customizations) == null
                                    ? void 0
                                    : l.map(function (e) {
                                        return {
                                          display_url:
                                            e.display_url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.display_url,
                                                  "media_sourcing_spec.videos[].destination_customizations[].display_url",
                                                  i.id,
                                                )
                                              : void 0,
                                          url:
                                            e.url != null
                                              ? o(
                                                  "TypeCoercionUtils",
                                                ).coerceNonMaybeValue(
                                                  e.url,
                                                  "media_sourcing_spec.videos[].destination_customizations[].url",
                                                  i.id,
                                                )
                                              : "",
                                        };
                                      }),
                                gen_ai_metadata:
                                  k != null && !r("justknobx")._("1042")
                                    ? {
                                        adoption_entrypoint: p(
                                          k.adoption_entrypoint,
                                        ),
                                      }
                                    : void 0,
                                opt_in_status: o(
                                  "AdsCreativeFlexSpecUtils",
                                ).convertSpecStringToRelatedMediaSelection(
                                  D.opt_in_status,
                                ),
                                organic_media_source:
                                  D.organic_media_source != null
                                    ? {
                                        original_ig_account_fbid:
                                          (u =
                                            D.organic_media_source
                                              .original_ig_account_fbid) != null
                                            ? u
                                            : void 0,
                                        original_ig_media_fbid:
                                          (c =
                                            D.organic_media_source
                                              .original_ig_media_fbid) != null
                                            ? c
                                            : void 0,
                                        original_ig_media_permalink:
                                          (d =
                                            D.organic_media_source
                                              .original_ig_media_permalink) !=
                                          null
                                            ? d
                                            : void 0,
                                      }
                                    : void 0,
                                original_video_id: o(
                                  "TypeCoercionUtils",
                                ).coerceMaybeNumberToString(
                                  D.original_video_id,
                                ),
                                placement_customizations:
                                  (m = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (_ = D.placement_customizations) == null
                                      ? void 0
                                      : _.map(function (e) {
                                          var t, n;
                                          return babelHelpers.extends({}, e, {
                                            placement_exclusions:
                                              (t = o(
                                                "TypeCoercionUtils",
                                              ).coerceEmptyArrayToUndefined(
                                                e.placement_exclusions,
                                              )) != null
                                                ? t
                                                : void 0,
                                            publisher_platform:
                                              (n = r("getJSEnumSafe")(
                                                r("AdsAPIPublisherPlatform"),
                                                e.publisher_platform,
                                              )) != null
                                                ? n
                                                : void 0,
                                          });
                                        }),
                                  )) != null
                                    ? m
                                    : void 0,
                                retriever_sources:
                                  (f =
                                    (g = D.retriever_sources) == null
                                      ? void 0
                                      : g
                                          .map(
                                            o("AdsCreativeFlexSpecUtils")
                                              .convertSpecStringToRetrieverSource,
                                          )
                                          .filter(Boolean)) != null
                                    ? f
                                    : void 0,
                                source:
                                  (h = r("getJSEnumSafe")(
                                    r("CreativeMultiMediaSource"),
                                    D == null ? void 0 : D.source,
                                  )) != null
                                    ? h
                                    : void 0,
                                text_customizations: {
                                  bodies: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (y = D.text_customizations) == null ||
                                      (y = y.bodies) == null
                                      ? void 0
                                      : y.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.videos[].text_customizations.bodies[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  descriptions: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (C = D.text_customizations) == null ||
                                      (C = C.descriptions) == null
                                      ? void 0
                                      : C.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.videos[].text_customizations.descriptions[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                  titles: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (b = D.text_customizations) == null ||
                                      (b = b.titles) == null
                                      ? void 0
                                      : b.map(function (e) {
                                          return {
                                            text:
                                              e.text != null
                                                ? o(
                                                    "TypeCoercionUtils",
                                                  ).coerceNonMaybeValue(
                                                    e.text,
                                                    "media_sourcing_spec.videos[].text_customizations.titles[].text",
                                                    i.id,
                                                  )
                                                : void 0,
                                          };
                                        }),
                                  ),
                                },
                                thumbnail_gen_ai_metadata:
                                  I != null && !r("justknobx")._("5957")
                                    ? {
                                        image_variation_id:
                                          (v = I.image_variation_id) != null
                                            ? v
                                            : void 0,
                                        recipe_name:
                                          (S = I.recipe_name) != null
                                            ? S
                                            : void 0,
                                      }
                                    : void 0,
                                thumbnail_id: o(
                                  "TypeCoercionUtils",
                                ).coerceMaybeNumberToString(D.thumbnail_id),
                                thumbnail_source:
                                  (R = r("getJSEnumSafe")(
                                    r("VideoThumbnailSource"),
                                    D.thumbnail_source,
                                  )) != null
                                    ? R
                                    : void 0,
                                thumbnail_url:
                                  (L = D.thumbnail_url) != null ? L : void 0,
                                variant_types:
                                  T != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceEmptyArrayToUndefined(
                                        r("filterNulls")(
                                          T.map(function (e) {
                                            var t;
                                            return (t = r("getJSEnumSafe")(
                                              r("AdsAspectRatioTypes"),
                                              e,
                                            )) != null
                                              ? t
                                              : null;
                                          }),
                                        ),
                                      )
                                    : void 0,
                                video_id: o(
                                  "TypeCoercionUtils",
                                ).coerceNonMaybeValue(
                                  D.video_id,
                                  "media_sourcing_spec.videos[].video_id",
                                  i.id,
                                ),
                              });
                            }),
                      )
                    : void 0,
              }),
            )
          : void 0,
        media_type:
          (Or = r("getJSEnumSafe")(
            r("AdCreativeMediaType"),
            t == null ? void 0 : t.media_type,
          )) != null
            ? Or
            : void 0,
        mockup_id: (Br = t.mockup_id) != null ? Br : void 0,
        object_id: (Wr = t.object_id) != null ? Wr : void 0,
        object_story_id: (qr = t.object_story_id) != null ? qr : void 0,
        object_story_spec:
          (Ur = t.object_story_specification) != null ? Ur : void 0,
        object_type:
          (Vr = r("getJSEnumSafe")(r("ApiAdObjectTypes"), t.object_type)) !=
          null
            ? Vr
            : void 0,
        object_url: (Hr = t.object_url) != null ? Hr : void 0,
        omnichannel_link_spec:
          (Gr = t.omnichannel_link_spec) != null &&
          Gr.omnichannel_link_spec_ad_object_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                (zr = t.omnichannel_link_spec) == null
                  ? void 0
                  : zr.omnichannel_link_spec_ad_object_spec,
              )
            : void 0,
        page_welcome_message:
          (jr = t.page_welcome_message) != null ? jr : void 0,
        page_whatsapp_number_id:
          (Kr = t.page_whatsapp_number_id) != null ? Kr : void 0,
        place_page_set_id:
          (Qr =
            (Xr = t.dynamic_local_ad_creative_attachment) == null
              ? void 0
              : Xr.place_page_set_id) != null
            ? Qr
            : void 0,
        platform_customizations: t.platform_customizations
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              instagram:
                (Yr = t.platform_customizations) != null && Yr.instagram
                  ? o("TypeCoercionUtils").coerceObjectToUndefined({
                      caption_ids:
                        (Jr = o(
                          "TypeCoercionUtils",
                        ).coerceEmptyArrayToUndefined(
                          (Zr = t.platform_customizations) == null
                            ? void 0
                            : Zr.instagram.caption_ids,
                        )) != null
                          ? Jr
                          : void 0,
                      image_crops:
                        (eo = t.platform_customizations) != null &&
                        (eo = eo.instagram) != null &&
                        (eo = eo.image_crops) != null &&
                        eo.ad_image_crops_per_dimension_spec
                          ? o("TypeCoercionUtils").coerceObjectToUndefined(
                              t.platform_customizations.instagram.image_crops
                                .ad_image_crops_per_dimension_spec,
                            )
                          : void 0,
                      image_hash:
                        (to =
                          (no = t.platform_customizations) == null ||
                          (no = no.instagram) == null
                            ? void 0
                            : no.image_hash) != null
                          ? to
                          : void 0,
                      image_url:
                        (ro =
                          (oo = t.platform_customizations) == null ||
                          (oo = oo.instagram) == null
                            ? void 0
                            : oo.image_url) != null
                          ? ro
                          : void 0,
                      thumbnail_source: u,
                      video_id:
                        (ao =
                          (io = t.platform_customizations) == null ||
                          (io = io.instagram) == null
                            ? void 0
                            : io.video_id) != null
                          ? ao
                          : void 0,
                    })
                  : void 0,
            })
          : void 0,
        playable_asset_id: (lo = t.playable_asset_id) != null ? lo : void 0,
        portrait_customizations: t.portrait_customizations_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              carousel_delivery_mode:
                (so = o("enumUtils").coerceFromKey(
                  (uo = t.portrait_customizations_attachment) == null
                    ? void 0
                    : uo.carousel_delivery_mode,
                  r("ApiCarouselDeliveryMode"),
                )) != null
                  ? so
                  : void 0,
              specifications: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (co = t.portrait_customizations_attachment) == null
                  ? void 0
                  : co.specifications.map(function (e) {
                      var t, n, r, o;
                      return {
                        background_color: e.background_color
                          ? {
                              bottom_color:
                                (t =
                                  (n = e.background_color) == null
                                    ? void 0
                                    : n.bottom_color) != null
                                  ? t
                                  : void 0,
                              top_color:
                                (r =
                                  (o = e.background_color) == null
                                    ? void 0
                                    : o.top_color) != null
                                  ? r
                                  : void 0,
                            }
                          : void 0,
                      };
                    }),
              ),
            })
          : void 0,
        product_data: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
          t != null && t.product_data
            ? t.product_data.map(function (e) {
                var t;
                return {
                  product_decision: o(
                    "XFBCTMSMCProductDataDecisionUtils.facebook",
                  ).toJSEnum(e.product_decision),
                  product_id: (t = e.product_id) != null ? t : "0",
                  product_source: o(
                    "XFBCTMSMCProductDataSourceUtils.facebook",
                  ).toJSEnum(e.product_source),
                };
              })
            : [],
        ),
        product_set_id: (mo = t.product_set_id) != null ? mo : void 0,
        product_suggestion_settings: t.product_suggestion_settings
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              enabled:
                (po =
                  (_o = t.product_suggestion_settings) == null
                    ? void 0
                    : _o.enabled) != null
                  ? po
                  : void 0,
            })
          : void 0,
        recommender_settings: Ta
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              preferred_events: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                Ta.preferred_events.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    o("enumUtils").coerceFromKey(
                      e,
                      r("AdsPixelConversionEventsEnum"),
                    ),
                    "dynamic_ad_creative_attachment.recommender_settings.preferred_events[].event",
                    i.id,
                  );
                }),
              ),
              product_sales_channel:
                (fo = Ta.product_sales_channel) != null ? fo : void 0,
            })
          : void 0,
        shop_spec: t.shop_spec
          ? {
              collection_id:
                (go = (ho = t.shop_spec) == null ? void 0 : ho.collection_id) !=
                null
                  ? go
                  : void 0,
              landing_view:
                (yo = r("getJSEnumSafe")(
                  r("AdsAPIAdCreativeShopSpecLandingViews"),
                  (Co = t.shop_spec) == null ? void 0 : Co.landing_view,
                )) != null
                  ? yo
                  : void 0,
              shop_id:
                (bo = (vo = t.shop_spec) == null ? void 0 : vo.shop_id) != null
                  ? bo
                  : void 0,
            }
          : void 0,
        source_facebook_post_id:
          (So = t.source_facebook_post_id) != null ? So : void 0,
        source_instagram_media_id:
          (Ro = t.source_instagram_media_id) != null ? Ro : void 0,
        template_url:
          (Lo =
            (Eo = t.dynamic_ad_creative_attachment) == null
              ? void 0
              : Eo.template_url) != null
            ? Lo
            : void 0,
        template_url_spec: Da
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              android: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (ko = (Io = Da.android) == null ? void 0 : Io.app_name) !=
                  null
                    ? ko
                    : void 0,
                package:
                  (To = (Do = Da.android) == null ? void 0 : Do.package) != null
                    ? To
                    : void 0,
                url:
                  (xo = ($o = Da.android) == null ? void 0 : $o.url) != null
                    ? xo
                    : void 0,
              }),
              config: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_id:
                  (Po = (No = Da.config) == null ? void 0 : No.app_id) != null
                    ? Po
                    : void 0,
                enable_third_party_deeplink:
                  (Mo =
                    (wo = Da.config) == null
                      ? void 0
                      : wo.enable_third_party_deeplink) != null
                    ? Mo
                    : void 0,
              }),
              ios: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (Ao = (Fo = Da.ios) == null ? void 0 : Fo.app_name) != null
                    ? Ao
                    : void 0,
                app_store_id:
                  (Oo = (Bo = Da.ios) == null ? void 0 : Bo.app_store_id) !=
                  null
                    ? Oo
                    : void 0,
                url:
                  (Wo = (qo = Da.ios) == null ? void 0 : qo.url) != null
                    ? Wo
                    : void 0,
              }),
              ipad: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (Uo = (Vo = Da.ipad) == null ? void 0 : Vo.app_name) != null
                    ? Uo
                    : void 0,
                app_store_id:
                  (Ho = (Go = Da.ipad) == null ? void 0 : Go.app_store_id) !=
                  null
                    ? Ho
                    : void 0,
                url:
                  (zo = (jo = Da.ipad) == null ? void 0 : jo.url) != null
                    ? zo
                    : void 0,
              }),
              iphone: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (Ko = (Qo = Da.iphone) == null ? void 0 : Qo.app_name) != null
                    ? Ko
                    : void 0,
                app_store_id:
                  (Xo = (Yo = Da.iphone) == null ? void 0 : Yo.app_store_id) !=
                  null
                    ? Xo
                    : void 0,
                url:
                  (Jo = (Zo = Da.iphone) == null ? void 0 : Zo.url) != null
                    ? Jo
                    : void 0,
              }),
              web: o("TypeCoercionUtils").coerceObjectToUndefined({
                should_fallback:
                  (ea = (ta = Da.web) == null ? void 0 : ta.should_fallback) !=
                  null
                    ? ea
                    : void 0,
                url:
                  (na = (ra = Da.web) == null ? void 0 : ra.url) != null
                    ? na
                    : void 0,
              }),
              windows_phone: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_id:
                  (oa = (aa = Da.windows_phone) == null ? void 0 : aa.app_id) !=
                  null
                    ? oa
                    : void 0,
                app_name:
                  (ia =
                    (la = Da.windows_phone) == null ? void 0 : la.app_name) !=
                  null
                    ? ia
                    : void 0,
                url:
                  (sa = (ua = Da.windows_phone) == null ? void 0 : ua.url) !=
                  null
                    ? sa
                    : void 0,
              }),
            })
          : void 0,
        text_type: void 0,
        threads_user_id: (ca = t.threads_user_id) != null ? ca : void 0,
        thumbnail_height: void 0,
        thumbnail_url: (da = t.thumbnail_url) != null ? da : void 0,
        thumbnail_width: void 0,
        title: (ma = t.title_content) != null ? ma : void 0,
        uca_draft_version: (pa = t.uca_draft_version) != null ? pa : void 0,
        url_tags: (_a = t.url_tags) != null ? _a : void 0,
        use_page_actor_override:
          (fa =
            (ga = t.mobile_app_install_attachment) == null
              ? void 0
              : ga.use_page_actor_override) != null
            ? fa
            : !1,
        video_id: (ha = t.video_id) != null ? ha : void 0,
        wamo_whatsapp_identity_spec: t.wamo_whatsapp_identity_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              wamo_whatsapp_identity_id:
                (ya =
                  (Ca = t.wamo_whatsapp_identity_attachment) == null
                    ? void 0
                    : Ca.wamo_whatsapp_identity_id) != null
                  ? ya
                  : void 0,
            })
          : void 0,
        whats_app_business_asset_id:
          (ba = t.whats_app_business_asset_id) != null ? ba : void 0,
        whatsapp_business_phone_number_id:
          (va = t.whatsapp_business_phone_number_id) != null ? va : void 0,
        whatsapp_business_profile_id:
          (Sa = t.whatsapp_business_profile_id) != null ? Sa : void 0,
        whatsapp_channel_spec: t.whatsapp_channel_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              channel_id:
                (Ra =
                  (La = t.whatsapp_channel_attachment) == null
                    ? void 0
                    : La.channel_id) != null
                  ? Ra
                  : void 0,
              channel_url:
                (Ea =
                  (ka = t.whatsapp_channel_attachment) == null
                    ? void 0
                    : ka.channel_url) != null
                  ? Ea
                  : void 0,
            })
          : void 0,
        whatsapp_mm_business_phone_number_id:
          (Ia = t.whatsapp_mm_business_phone_number_id) != null ? Ia : void 0,
      };
      return b(
        xa,
        t.mmu_object_story_spec_json == null
          ? void 0
          : JSON.parse(t.mmu_object_story_spec_json),
        r("gkx")("1600"),
      );
    }
    ((l.coerceAppExperienceSpec = d),
      (l.coerceNativeCommerceExperience = f),
      (l.coerceUGCSpec = h),
      (l.projectCreativeForMMUAuthoring = b),
      (l.isMMUAuthoringCreative = R),
      (l.coerceGraphQLSpecToGraphAPI = x));
  },
  98,
);
