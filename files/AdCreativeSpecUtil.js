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
    "AdCreativeFeatureGenerationPathType",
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
    function _(e) {
      return p(e) === "ads_manager__pre_publish_ad_copy";
    }
    function f(e) {
      return e === "LIVE_GEN"
        ? "live_gen"
        : e === "OFFLINE_GEN"
          ? "offline_gen"
          : e === "PREGEN"
            ? "pregen"
            : void 0;
    }
    function g(e, t) {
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
    function h(e) {
      if (e != null) {
        var t = "destination_spec.native_commerce_experience";
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          agentic_checkout: g(e.agentic_checkout, t + ".agentic_checkout"),
          product_browsing: g(e.product_browsing, t + ".product_browsing"),
          shop: g(e.shop, t + ".shop"),
          shopping_experience: g(
            e.shopping_experience,
            t + ".shopping_experience",
          ),
        });
      }
    }
    function y(e) {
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
          native_commerce_experience: h(e.native_commerce_experience),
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
    function C(e, t) {
      var n = v(e);
      return (n == null ? void 0 : n.enroll_status) !== "OPT_IN" ||
        r("gkx")("23914")
        ? n
        : b(t)
          ? void 0
          : { action_metadata: void 0, enroll_status: "OPT_OUT" };
    }
    function b(e) {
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
    function v(e) {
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
    function S(e, t, n) {
      if (!n || e == null || t == null || !k(e)) return e;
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
      return r("gkx")("9636") ? R(a, t, e.object_story_spec) : a;
    }
    function R(e, t, n) {
      var r = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          e.instagram_actor_id,
        ),
        a = o("AdsInstagramUserIdMigrationUtils").normalizeLoadedIGID(
          e.instagram_user_id,
        ),
        i = L(t, e, n),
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
    function L(e, t, n) {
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
    function E(e) {
      var t, n;
      return k(e)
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
    function k(e) {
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
    function I(e) {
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
    function T(e) {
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
    function D(e) {
      var t;
      if (e != null) {
        var n = e == null || (t = e.action_metadata) == null ? void 0 : t.type,
          a = e == null ? void 0 : e.enroll_status,
          l = e == null ? void 0 : e.scope;
        return babelHelpers.extends(
          {
            action_metadata: n
              ? {
                  type: o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(r("AdCreativeSourceActionType"), n),
                    "creative_sourcing_spec.site_links_data_consented.action_metadata.type",
                    i.id,
                  ),
                }
              : void 0,
            enroll_status: a
              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                  r("getJSEnumSafe")(r("AdCreativeSourceEnrollStatus"), a),
                  "creative_sourcing_spec.site_links_data_consented.enroll_status",
                  i.id,
                )
              : void 0,
          },
          l
            ? { scope: r("getJSEnumSafe")(r("AdCreativeSEConsentScope"), l) }
            : {},
        );
      }
    }
    function x(e) {
      var t;
      if (e != null)
        return {
          action_metadata:
            e != null && (t = e.action_metadata) != null && t.type
              ? {
                  type: o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(
                      r("AdCreativeSourceActionType"),
                      e.action_metadata.type,
                    ),
                    "creative_sourcing_spec.catalog.action_metadata.type",
                    i.id,
                  ),
                }
              : void 0,
          enroll_status:
            e != null && e.enroll_status
              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                  r("getJSEnumSafe")(
                    r("AdCreativeSourceEnrollStatus"),
                    e.enroll_status,
                  ),
                  "creative_sourcing_spec.catalog.enroll_status",
                  i.id,
                )
              : void 0,
          selection_enhancement_tag_source:
            e != null && e.selection_enhancement_tag_source
              ? o("TypeCoercionUtils").coerceNonMaybeValue(
                  r("getJSEnumSafe")(
                    r("AdCreativeSourceCatalogTagSource"),
                    e.selection_enhancement_tag_source,
                  ),
                  "creative_sourcing_spec.catalog.selection_enhancement_tag_source",
                  i.id,
                )
              : void 0,
        };
    }
    function $(e) {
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
    function P(e) {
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
    function N(e) {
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
    function M(e) {
      var t, n, r, a, i, l, s, c;
      if (e != null)
        return o("TypeCoercionUtils").coerceObjectToUndefined({
          instagram:
            e != null && e.instagram
              ? o("TypeCoercionUtils").coerceObjectToUndefined({
                  caption_ids:
                    (t = o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                      e == null ? void 0 : e.instagram.caption_ids,
                    )) != null
                      ? t
                      : void 0,
                  image_crops:
                    e != null &&
                    (n = e.instagram) != null &&
                    (n = n.image_crops) != null &&
                    n.ad_image_crops_per_dimension_spec
                      ? o("TypeCoercionUtils").coerceObjectToUndefined(
                          e.instagram.image_crops
                            .ad_image_crops_per_dimension_spec,
                        )
                      : void 0,
                  image_hash:
                    (r =
                      e == null || (a = e.instagram) == null
                        ? void 0
                        : a.image_hash) != null
                      ? r
                      : void 0,
                  image_url:
                    (i =
                      e == null || (l = e.instagram) == null
                        ? void 0
                        : l.image_url) != null
                      ? i
                      : void 0,
                  thumbnail_source: u,
                  video_id:
                    (s =
                      e == null || (c = e.instagram) == null
                        ? void 0
                        : c.video_id) != null
                      ? s
                      : void 0,
                })
              : void 0,
        });
    }
    function w(t) {
      var n,
        a,
        l,
        u,
        c,
        g,
        h,
        b,
        v,
        R,
        L,
        E,
        k,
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
        fa;
      r("isSEScaledAlphaEnabled")();
      var ga =
          (n = t.dynamic_ad_creative_attachment) == null
            ? void 0
            : n.recommender_settings,
        ha =
          (a = t.dynamic_ad_creative_attachment) == null
            ? void 0
            : a.template_url_spec;
      ha == null && (ha = t.template_url_spec);
      var ya = {
        actor_type:
          (l = r("getJSEnumSafe")(r("AdActorTypes"), t.actor_type)) != null
            ? l
            : void 0,
        ad_disclaimer_spec: t.ad_disclaimer_spec
          ? {
              text:
                (u = (c = t.ad_disclaimer_spec) == null ? void 0 : c.text) !=
                null
                  ? u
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
                (g = (h = t.ad_disclaimer_spec) == null ? void 0 : h.url) !=
                null
                  ? g
                  : void 0,
            }
          : void 0,
        app_experience_spec: d(t.app_experience_spec),
        applink_treatment:
          (b = r("getJSEnumSafe")(
            r("AdsApplinkTreatments"),
            t.applink_treatment,
          )) != null
            ? b
            : void 0,
        asset_feed_id: void 0,
        asset_feed_spec:
          (v = t.asset_feed_spec) != null && v.ad_creative_asset_feed_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                (R = t.asset_feed_spec) == null
                  ? void 0
                  : R.ad_creative_asset_feed_spec,
              )
            : void 0,
        authorization_category:
          (L = r("getJSEnumSafe")(
            r("AdCreativeAuthorizationCategory"),
            (E = t.authorization_attachment) == null
              ? void 0
              : E.authorization_category,
          )) != null
            ? L
            : void 0,
        biz_ai: m(t.biz_ai),
        body: (k = t.body_content) != null ? k : void 0,
        branded_content: I(t.branded_content),
        branded_content_boosting_type:
          (w = r("getJSEnumSafe")(
            r("BrandedContentBoostingType"),
            t.branded_content_boosting_type,
          )) != null
            ? w
            : void 0,
        branded_content_sponsor_page_id: t.branded_content_sponsor_page_id,
        call_to_action:
          (A =
            (F = t.call_to_action) == null ? void 0 : F.call_to_action_spec) !=
          null
            ? A
            : void 0,
        call_to_action_type:
          (O = r("getJSEnumSafe")(
            r("CallToActionTypes"),
            t.call_to_action_type,
          )) != null
            ? O
            : void 0,
        categorization_criteria:
          (B = t.dynamic_category_ad_attachment) != null &&
          B.categorization_criteria &&
          (W = o("enumUtils").coerceFromKey(
            (q = t.dynamic_category_ad_attachment) == null
              ? void 0
              : q.categorization_criteria,
            r("DynamicCategorizationCriteria"),
          )) != null
            ? W
            : void 0,
        category_media_source:
          (U = r("getJSEnumSafe")(
            r("DynamicCategoryAdMediaSource"),
            (V = t.dynamic_category_ad_attachment) == null
              ? void 0
              : V.category_media_source,
          )) != null
            ? U
            : void 0,
        collaborative_ads_lsb_image_bank_id: void 0,
        contextual_multi_ads: $(t.contextual_multi_ads),
        creative_id: void 0,
        creative_optional: void 0,
        creative_sourcing_spec: t.creative_sourcing_spec
          ? o(
              "TypeCoercionUtils",
            ).coerceObjectWithNullAndEmptyArraysToUndefined({
              ad_extensions_relevancy_spec:
                (H = t.creative_sourcing_spec) != null &&
                H.ad_extensions_relevancy_spec
                  ? {
                      ai_relevancy_ent_id:
                        (G = t.creative_sourcing_spec) == null ||
                        (G = G.ad_extensions_relevancy_spec) == null
                          ? void 0
                          : G.ai_relevancy_ent_id,
                      extension_specs:
                        (z = t.creative_sourcing_spec) == null ||
                        (z = z.ad_extensions_relevancy_spec) == null ||
                        (z = z.extension_specs) == null
                          ? void 0
                          : z.map(function (e) {
                              return {
                                extension_type: e.extension_type,
                                selected_strategy_id: e.selected_strategy_id,
                                virtual_pset_id: e.virtual_pset_id,
                              };
                            }),
                      se_ai_relevancy_ent_id: r(
                        "shouldServeSERelevanceSessionSiteLinks",
                      )(!0)
                        ? (j = t.creative_sourcing_spec) == null ||
                          (j = j.ad_extensions_relevancy_spec) == null
                          ? void 0
                          : j.se_ai_relevancy_ent_id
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
                (K =
                  (Q = t.creative_sourcing_spec) == null
                    ? void 0
                    : Q.associated_product_set_id) != null
                  ? K
                  : void 0,
              brand:
                (X = t.creative_sourcing_spec) != null && X.brand
                  ? {
                      action_metadata:
                        (Y = t.creative_sourcing_spec) != null &&
                        (Y = Y.brand) != null &&
                        (Y = Y.action_metadata) != null &&
                        Y.type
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
                        (J = t.creative_sourcing_spec) != null &&
                        (J = J.brand) != null &&
                        J.enroll_status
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
                        (Z = t.creative_sourcing_spec) == null ||
                        (Z = Z.brand) == null
                          ? void 0
                          : Z.preset_id,
                    }
                  : void 0,
              catalog: x(
                (ee = t.creative_sourcing_spec) == null ? void 0 : ee.catalog,
              ),
              destination_screenshot_spec:
                (te = t.creative_sourcing_spec) != null &&
                te.destination_screenshot_spec
                  ? {
                      enroll_status:
                        (ne = t.creative_sourcing_spec) != null &&
                        (ne = ne.destination_screenshot_spec) != null &&
                        ne.enroll_status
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
                        (re =
                          (oe = t.creative_sourcing_spec) == null ||
                          (oe = oe.destination_screenshot_spec) == null
                            ? void 0
                            : oe.screenshot_image_hash) != null
                          ? re
                          : void 0,
                    }
                  : void 0,
              dynamic_data_refresh_spec: T(
                (ae = t.creative_sourcing_spec) == null
                  ? void 0
                  : ae.dynamic_data_refresh_spec,
              ),
              dynamic_site_links_spec:
                (ie = t.creative_sourcing_spec) != null &&
                ie.dynamic_site_links_spec
                  ? {
                      action_metadata:
                        (le = t.creative_sourcing_spec) != null &&
                        (le = le.dynamic_site_links_spec) != null &&
                        (le = le.action_metadata) != null &&
                        le.type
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
                        (se = t.creative_sourcing_spec) != null &&
                        (se = se.dynamic_site_links_spec) != null &&
                        se.enroll_status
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
                (ue =
                  (ce = t.creative_sourcing_spec) == null
                    ? void 0
                    : ce.enable_social_feedback_preservation) != null
                  ? ue
                  : void 0,
              featured_offering_spec:
                (de = t.creative_sourcing_spec) != null &&
                de.featured_offering_spec
                  ? o("TypeCoercionUtils").coerceObjectToUndefined({
                      action_metadata:
                        (me = t.creative_sourcing_spec) != null &&
                        (me = me.featured_offering_spec) != null &&
                        me.action_metadata
                          ? o("TypeCoercionUtils").coerceObjectToUndefined({
                              type:
                                (pe = t.creative_sourcing_spec) != null &&
                                (pe = pe.featured_offering_spec) != null &&
                                (pe = pe.action_metadata) != null &&
                                pe.type
                                  ? o("TypeCoercionUtils").coerceNonMaybeValue(
                                      r("getJSEnumSafe")(
                                        r("AdCreativeSourceActionType"),
                                        (_e = t.creative_sourcing_spec) ==
                                          null ||
                                          (_e = _e.featured_offering_spec) ==
                                            null ||
                                          (_e = _e.action_metadata) == null
                                          ? void 0
                                          : _e.type,
                                      ),
                                      "creative_sourcing_spec.featured_offering_spec.action_metadata.type",
                                      i.id,
                                    )
                                  : void 0,
                            })
                          : void 0,
                      adex_had_data:
                        (fe =
                          (ge = t.creative_sourcing_spec) == null ||
                          (ge = ge.featured_offering_spec) == null
                            ? void 0
                            : ge.adex_had_data) != null
                          ? fe
                          : void 0,
                      adex_had_impression:
                        (he =
                          (ye = t.creative_sourcing_spec) == null ||
                          (ye = ye.featured_offering_spec) == null
                            ? void 0
                            : ye.adex_had_impression) != null
                          ? he
                          : void 0,
                      default_status:
                        (Ce = t.creative_sourcing_spec) != null &&
                        (Ce = Ce.featured_offering_spec) != null &&
                        Ce.default_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                (be = t.creative_sourcing_spec) == null ||
                                  (be = be.featured_offering_spec) == null
                                  ? void 0
                                  : be.default_status,
                              ),
                              "creative_sourcing_spec.featured_offering_spec.default_status",
                              i.id,
                            )
                          : void 0,
                      enroll_status:
                        (ve = t.creative_sourcing_spec) != null &&
                        (ve = ve.featured_offering_spec) != null &&
                        ve.enroll_status
                          ? o("TypeCoercionUtils").coerceNonMaybeValue(
                              r("getJSEnumSafe")(
                                r("AdCreativeSourceEnrollStatus"),
                                (Se = t.creative_sourcing_spec) == null ||
                                  (Se = Se.featured_offering_spec) == null
                                  ? void 0
                                  : Se.enroll_status,
                              ),
                              "creative_sourcing_spec.featured_offering_spec.enroll_status",
                              i.id,
                            )
                          : void 0,
                      media:
                        (Re = t.creative_sourcing_spec) != null &&
                        (Re = Re.featured_offering_spec) != null &&
                        Re.media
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
                (Le = t.creative_sourcing_spec) != null && Le.ncs_testimonial
                  ? {
                      auto_linked_with_campaign_group_id:
                        (Ee =
                          (ke = t.creative_sourcing_spec) == null ||
                          (ke = ke.ncs_testimonial) == null
                            ? void 0
                            : ke.auto_linked_with_campaign_group_id) != null
                          ? Ee
                          : void 0,
                      brief_id:
                        (Ie =
                          (Te = t.creative_sourcing_spec) == null ||
                          (Te = Te.ncs_testimonial) == null
                            ? void 0
                            : Te.brief_id) != null
                          ? Ie
                          : void 0,
                    }
                  : void 0,
              pca_spec:
                ((De = t.creative_sourcing_spec) == null ||
                (De = De.pca_spec) == null
                  ? void 0
                  : De.pca_use_case) != null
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
                (xe = t.creative_sourcing_spec) != null &&
                xe.product_media_metadata_spec
                  ? {
                      description:
                        ($e =
                          (Pe = t.creative_sourcing_spec) == null ||
                          (Pe = Pe.product_media_metadata_spec) == null
                            ? void 0
                            : Pe.description) != null
                          ? $e
                          : void 0,
                      format_option:
                        (Ne =
                          (Me = t.creative_sourcing_spec) == null ||
                          (Me = Me.product_media_metadata_spec) == null
                            ? void 0
                            : Me.format_option) != null
                          ? Ne
                          : void 0,
                      headline:
                        (we =
                          (Ae = t.creative_sourcing_spec) == null ||
                          (Ae = Ae.product_media_metadata_spec) == null
                            ? void 0
                            : Ae.headline) != null
                          ? we
                          : void 0,
                      image_layer_specs: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        (Fe = t.creative_sourcing_spec) == null ||
                          (Fe = Fe.product_media_metadata_spec) == null ||
                          (Fe = Fe.image_layer_specs) == null
                          ? void 0
                          : Fe.map(function (e) {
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
                        (Oe =
                          (Be = t.creative_sourcing_spec) == null ||
                          (Be = Be.product_media_metadata_spec) == null
                            ? void 0
                            : Be.image_template_id) != null
                          ? Oe
                          : void 0,
                      image_template_spec:
                        (We =
                          (qe = t.creative_sourcing_spec) == null ||
                          (qe = qe.product_media_metadata_spec) == null
                            ? void 0
                            : qe.image_template_spec) != null
                          ? We
                          : void 0,
                      message:
                        (Ue =
                          (Ve = t.creative_sourcing_spec) == null ||
                          (Ve = Ve.product_media_metadata_spec) == null
                            ? void 0
                            : Ve.message) != null
                          ? Ue
                          : void 0,
                      multi_share_end_card:
                        (He =
                          (Ge = t.creative_sourcing_spec) == null ||
                          (Ge = Ge.product_media_metadata_spec) == null
                            ? void 0
                            : Ge.multi_share_end_card) != null
                          ? He
                          : void 0,
                      pinned_product_ids:
                        (ze =
                          (je = t.creative_sourcing_spec) == null ||
                          (je = je.product_media_metadata_spec) == null
                            ? void 0
                            : je.pinned_product_ids) != null
                          ? ze
                          : void 0,
                      prioritize_video:
                        (Ke =
                          (Qe = t.creative_sourcing_spec) == null ||
                          (Qe = Qe.product_media_metadata_spec) == null
                            ? void 0
                            : Qe.prioritize_video) != null
                          ? Ke
                          : void 0,
                    }
                  : void 0,
              promotion_metadata_spec: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (Xe = t.creative_sourcing_spec) != null &&
                  Xe.promotion_metadata_spec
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
              site_links_data_consented: D(
                (Ye = t.creative_sourcing_spec) == null
                  ? void 0
                  : Ye.site_links_data_consented,
              ),
              site_links_spec: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (Je = t.creative_sourcing_spec) != null && Je.site_links_spec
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
                (Ze =
                  (et = t.creative_sourcing_spec) == null
                    ? void 0
                    : et.source_url) != null
                  ? Ze
                  : void 0,
              ugc_spec: C(
                (tt = t.creative_sourcing_spec) == null ? void 0 : tt.ugc_spec,
                t.format_transformation_spec,
              ),
              website_media_spec:
                (nt = t.creative_sourcing_spec) != null && nt.website_media_spec
                  ? {
                      action_metadata:
                        (rt = t.creative_sourcing_spec) != null &&
                        (rt = rt.website_media_spec) != null &&
                        (rt = rt.action_metadata) != null &&
                        rt.type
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
                        (ot =
                          (at = t.creative_sourcing_spec) == null ||
                          (at = at.website_media_spec) == null
                            ? void 0
                            : at.adex_had_data) != null
                          ? ot
                          : void 0,
                      adex_had_impression:
                        (it =
                          (lt = t.creative_sourcing_spec) == null ||
                          (lt = lt.website_media_spec) == null
                            ? void 0
                            : lt.adex_had_impression) != null
                          ? it
                          : void 0,
                      enroll_status:
                        (st = t.creative_sourcing_spec) != null &&
                        (st = st.website_media_spec) != null &&
                        st.enroll_status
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
                        (ut = t.creative_sourcing_spec) != null &&
                          (ut = ut.website_media_spec) != null &&
                          ut.media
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
                        (ct =
                          (dt = t.creative_sourcing_spec) == null ||
                          (dt = dt.website_media_spec) == null
                            ? void 0
                            : dt.scope) != null
                          ? ct
                          : void 0,
                    }
                  : void 0,
              website_summary_spec:
                (mt = t.creative_sourcing_spec) != null &&
                mt.website_summary_spec
                  ? {
                      action_metadata:
                        (pt = t.creative_sourcing_spec) != null &&
                        (pt = pt.website_summary_spec) != null &&
                        (pt = pt.action_metadata) != null &&
                        pt.type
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
                        (_t = t.creative_sourcing_spec) != null &&
                        (_t = _t.website_summary_spec) != null &&
                        _t.enroll_status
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
                        (ft =
                          (gt = t.creative_sourcing_spec) == null ||
                          (gt = gt.website_summary_spec) == null
                            ? void 0
                            : gt.is_selling_points_available) != null
                          ? ft
                          : void 0,
                      is_summary_text_available:
                        (ht =
                          (yt = t.creative_sourcing_spec) == null ||
                          (yt = yt.website_summary_spec) == null
                            ? void 0
                            : yt.is_summary_text_available) != null
                          ? ht
                          : void 0,
                      mgenai_website_entity_id:
                        (Ct =
                          (bt = t.creative_sourcing_spec) == null ||
                          (bt = bt.website_summary_spec) == null
                            ? void 0
                            : bt.mgenai_website_entity_id) != null
                          ? Ct
                          : void 0,
                      page_text_signals_asset_id:
                        (vt =
                          (St = t.creative_sourcing_spec) == null ||
                          (St = St.website_summary_spec) == null
                            ? void 0
                            : St.page_text_signals_asset_id) != null
                          ? vt
                          : void 0,
                      selling_points:
                        (Rt = t.creative_sourcing_spec) != null &&
                        (Rt = Rt.website_summary_spec) != null &&
                        Rt.selling_points
                          ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                              (Lt = t.creative_sourcing_spec) == null ||
                                (Lt = Lt.website_summary_spec) == null
                                ? void 0
                                : Lt.selling_points.map(function (e) {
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
                        (Et = t.creative_sourcing_spec) != null &&
                          (Et = Et.website_summary_spec) != null &&
                          Et.subfeatures
                          ? t.creative_sourcing_spec.website_summary_spec.subfeatures.map(
                              function (e) {
                                var t, n, a;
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
                                  scope: (a = e.scope) != null ? a : void 0,
                                };
                              },
                            )
                          : [],
                      ),
                      summary_text:
                        (kt =
                          (It = t.creative_sourcing_spec) == null ||
                          (It = It.website_summary_spec) == null
                            ? void 0
                            : It.summary_text) != null
                          ? kt
                          : void 0,
                      webu_request_id:
                        (Tt =
                          (Dt = t.creative_sourcing_spec) == null ||
                          (Dt = Dt.website_summary_spec) == null
                            ? void 0
                            : Dt.webu_request_id) != null
                          ? Tt
                          : void 0,
                    }
                  : void 0,
            })
          : void 0,
        degrees_of_freedom_spec:
          (xt = t.degrees_of_freedom_spec) != null &&
          xt.ads_degrees_of_freedom_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                ($t = t.degrees_of_freedom_spec) == null
                  ? void 0
                  : $t.ads_degrees_of_freedom_spec,
              )
            : void 0,
        destination_spec: y(t.destination_spec),
        dynamic_ad_voice:
          (Pt = t.dynamic_local_ad_creative_attachment) != null &&
          Pt.dynamic_ad_voice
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
          (Nt = t.effective_object_story_id) != null ? Nt : void 0,
        enable_direct_install:
          (Mt =
            (wt = t.mobile_app_install_attachment) == null
              ? void 0
              : wt.enable_direct_install) != null
            ? Mt
            : !1,
        existing_post_title: (At = t.existing_post_title) != null ? At : void 0,
        facebook_branded_content: t.facebook_branded_content
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              sponsor_page_id:
                (Ft =
                  (Ot = t.facebook_branded_content) == null
                    ? void 0
                    : Ot.sponsor_page_id) != null
                  ? Ft
                  : void 0,
            })
          : void 0,
        format_transformation_spec: o(
          "TypeCoercionUtils",
        ).coerceEmptyArrayToUndefined(t.format_transformation_spec.map(N)),
        generative_asset_spec:
          t.generative_asset_spec != null
            ? o(
                "TypeCoercionUtils",
              ).coerceObjectWithNullAndEmptyArraysToUndefined(
                babelHelpers.extends({}, t.generative_asset_spec, {
                  images:
                    ((Bt = t.generative_asset_spec) == null
                      ? void 0
                      : Bt.images) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            (Wt = t.generative_asset_spec) == null
                              ? void 0
                              : Wt.images,
                            {
                              enroll_status: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (qt = t.generative_asset_spec) == null ||
                                  (qt = qt.images) == null
                                  ? void 0
                                  : qt.enroll_status,
                              ),
                              hero_image: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (Ut = t.generative_asset_spec) == null ||
                                  (Ut = Ut.images) == null
                                  ? void 0
                                  : Ut.hero_image,
                              ),
                              variations:
                                ((Vt = t.generative_asset_spec) == null ||
                                (Vt = Vt.images) == null
                                  ? void 0
                                  : Vt.variations) != null
                                  ? o(
                                      "TypeCoercionUtils",
                                    ).coerceEmptyArrayToUndefined(
                                      (Ht = t.generative_asset_spec) == null ||
                                        (Ht = Ht.images) == null
                                        ? void 0
                                        : Ht.variations.map(function (e) {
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
                    ((Gt = t.generative_asset_spec) == null
                      ? void 0
                      : Gt.logo_overlay) != null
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
                                (zt = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.logo_overlay
                                    .enroll_status,
                                )) != null
                                  ? zt
                                  : void 0,
                              logos: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (jt =
                                  (Kt = t.generative_asset_spec) == null ||
                                  (Kt = Kt.logo_overlay) == null
                                    ? void 0
                                    : Kt.logos.map(function (e) {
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
                                  ? jt
                                  : [],
                              ),
                            },
                          ),
                        )
                      : void 0,
                  text_overlay:
                    ((Qt = t.generative_asset_spec) == null
                      ? void 0
                      : Qt.text_overlay) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.text_overlay,
                            {
                              action_metadata:
                                (Xt = t.generative_asset_spec) != null &&
                                (Xt = Xt.text_overlay) != null &&
                                Xt.action_metadata &&
                                (Yt = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureActionType"),
                                  (Jt = t.generative_asset_spec.text_overlay) ==
                                    null
                                    ? void 0
                                    : Jt.action_metadata,
                                )) != null
                                  ? Yt
                                  : void 0,
                              enroll_status:
                                (Zt = t.generative_asset_spec) != null &&
                                (Zt = Zt.text_overlay) != null &&
                                Zt.enroll_status &&
                                (en = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.text_overlay
                                    .enroll_status,
                                )) != null
                                  ? en
                                  : void 0,
                              font_name: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (tn = t.generative_asset_spec) == null ||
                                  (tn = tn.text_overlay) == null
                                  ? void 0
                                  : tn.font_name,
                              ),
                              font_style: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyStringToUndefined(
                                (nn = t.generative_asset_spec) == null ||
                                  (nn = nn.text_overlay) == null
                                  ? void 0
                                  : nn.font_style,
                              ),
                              texts: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (rn =
                                  (on = t.generative_asset_spec) == null ||
                                  (on = on.text_overlay) == null ||
                                  (on = on.texts) == null
                                    ? void 0
                                    : on.map(function (e) {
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
                                  ? rn
                                  : [],
                              ),
                            },
                          ),
                        )
                      : void 0,
                  transparency_metadata:
                    ((an = t.generative_asset_spec) == null
                      ? void 0
                      : an.transparency_metadata) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.transparency_metadata,
                            {
                              self_disclosure:
                                (ln = t.generative_asset_spec) != null &&
                                (ln = ln.transparency_metadata) != null &&
                                ln.self_disclosure
                                  ? o(
                                      "TypeCoercionUtils",
                                    ).coerceObjectToUndefined({
                                      enroll_status:
                                        (sn = t.generative_asset_spec) !=
                                          null &&
                                        (sn = sn.transparency_metadata) !=
                                          null &&
                                        (sn = sn.self_disclosure) != null &&
                                        sn.enroll_status &&
                                        (un = r("getJSEnumSafe")(
                                          r("AdCreativeFeatureEnrollStatus"),
                                          (cn =
                                            t.generative_asset_spec
                                              .transparency_metadata) == null ||
                                            (cn = cn.self_disclosure) == null
                                            ? void 0
                                            : cn.enroll_status,
                                        )) != null
                                          ? un
                                          : void 0,
                                    })
                                  : void 0,
                            },
                          ),
                        )
                      : void 0,
                  videos:
                    ((dn = t.generative_asset_spec) == null
                      ? void 0
                      : dn.videos) != null
                      ? o(
                          "TypeCoercionUtils",
                        ).coerceObjectWithNullAndEmptyArraysToUndefined(
                          babelHelpers.extends(
                            {},
                            t.generative_asset_spec.videos,
                            {
                              ad_sourced_asset:
                                (mn =
                                  t.generative_asset_spec.videos
                                    .ad_sourced_asset) != null
                                  ? mn
                                  : void 0,
                              enroll_status:
                                t.generative_asset_spec.videos.enroll_status &&
                                (pn = r("getJSEnumSafe")(
                                  r("AdCreativeFeatureEnrollStatus"),
                                  t.generative_asset_spec.videos.enroll_status,
                                )) != null
                                  ? pn
                                  : void 0,
                              request_id:
                                (_n =
                                  (fn = t.generative_asset_spec) == null ||
                                  (fn = fn.videos) == null
                                    ? void 0
                                    : fn.request_id) != null
                                  ? _n
                                  : void 0,
                              variations: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (gn =
                                  (hn = t.generative_asset_spec) == null ||
                                  (hn = hn.videos) == null ||
                                  (hn = hn.variations) == null
                                    ? void 0
                                    : hn.map(function (e) {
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
                                  ? gn
                                  : [],
                              ),
                              video_generation_status_list: o(
                                "TypeCoercionUtils",
                              ).coerceEmptyArrayToUndefined(
                                (yn = t.generative_asset_spec) == null ||
                                  (yn = yn.videos) == null
                                  ? void 0
                                  : yn.video_generation_status_list,
                              ),
                            },
                          ),
                        )
                      : void 0,
                }),
              )
            : void 0,
        id: (Cn = t.id) != null ? Cn : void 0,
        image_crops:
          (bn =
            (vn = t.image_crops) == null
              ? void 0
              : vn.ad_image_crops_per_dimension_spec) != null
            ? bn
            : void 0,
        image_hash: (Sn = t.image_hash_api) != null ? Sn : void 0,
        image_url: (Rn = t.image_url) != null ? Rn : void 0,
        instagram_actor_id: (Ln = t.instagram_actor_id) != null ? Ln : void 0,
        instagram_branded_content: t.instagram_branded_content_attachment
          ? {
              sponsor_id:
                (En =
                  (kn = t.instagram_branded_content_attachment) == null
                    ? void 0
                    : kn.sponsor_id) != null
                  ? En
                  : void 0,
            }
          : void 0,
        instagram_permalink_url: void 0,
        instagram_story_id: (In = t.instagram_story_id) != null ? In : void 0,
        instagram_user_id:
          (Tn = o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(
            t.instagram_user_id,
          )) != null
            ? Tn
            : void 0,
        instant_checkout_setting:
          (Dn = o("enumUtils").coerceFromKey(
            t.instant_checkout_setting,
            r("AdInstantCheckoutSetting"),
          )) != null
            ? Dn
            : void 0,
        interactive_components_spec:
          (xn = t.interactive_components_spec) != null &&
          xn.ad_creative_interactive_component_spec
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
        link_url: ($n = t.link_url_from_api) != null ? $n : void 0,
        live_video_reminder:
          t.live_video_reminder != null
            ? o("TypeCoercionUtils").coerceObjectToUndefined({
                enroll_status:
                  (Pn = t.live_video_reminder) != null &&
                  Pn.enroll_status &&
                  (Nn = r("getJSEnumSafe")(
                    r("AdCreativeFeatureEnrollStatus"),
                    t.live_video_reminder.enroll_status,
                  )) != null
                    ? Nn
                    : void 0,
                start_time:
                  (Mn =
                    (wn = t.live_video_reminder) == null
                      ? void 0
                      : wn.start_time) != null
                    ? Mn
                    : void 0,
              })
            : void 0,
        marketing_message_spec: o(
          "TypeCoercionUtils",
        ).coerceEmptyStringToUndefined(
          (An = t.marketing_message_attachment) == null
            ? void 0
            : An.message_json,
        ),
        marketing_message_structured_spec: t.marketing_message_attachment
          ? {
              asset_customization:
                ((Fn = t.marketing_message_attachment) == null
                  ? void 0
                  : Fn.asset_customization) != null
                  ? {
                      body:
                        (On =
                          (Bn = t.marketing_message_attachment) == null ||
                          (Bn = Bn.asset_customization) == null
                            ? void 0
                            : Bn.body) != null
                          ? On
                          : "",
                    }
                  : void 0,
              automation_config:
                ((Wn = t.marketing_message_attachment) == null ||
                (Wn = Wn.automation_config) == null
                  ? void 0
                  : Wn.config_id) != null
                  ? {
                      config_id:
                        (qn = t.marketing_message_attachment) == null ||
                        (qn = qn.automation_config) == null
                          ? void 0
                          : qn.config_id,
                    }
                  : void 0,
              autoreply:
                ((Un = t.marketing_message_attachment) == null
                  ? void 0
                  : Un.auto_reply) != null
                  ? {
                      buttons: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        (Vn = t.marketing_message_attachment) == null
                          ? void 0
                          : Vn.auto_reply.buttons.map(function (e) {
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
                        (Hn = t.marketing_message_attachment) == null ||
                        (Hn = Hn.auto_reply) == null
                          ? void 0
                          : Hn.image_hash,
                      is_optimized_auto_reply:
                        (Gn = t.marketing_message_attachment) == null ||
                        (Gn = Gn.auto_reply) == null
                          ? void 0
                          : Gn.is_optimized_auto_reply,
                      save_template:
                        (zn = t.marketing_message_attachment) == null ||
                        (zn = zn.auto_reply) == null
                          ? void 0
                          : zn.save_template,
                      template_name:
                        (jn = t.marketing_message_attachment) == null ||
                        (jn = jn.auto_reply) == null
                          ? void 0
                          : jn.template_name,
                      text:
                        (Kn = t.marketing_message_attachment) == null ||
                        (Kn = Kn.auto_reply) == null
                          ? void 0
                          : Kn.text,
                      video_id:
                        (Qn = t.marketing_message_attachment) == null ||
                        (Qn = Qn.auto_reply) == null
                          ? void 0
                          : Qn.video_id,
                      video_thumbnail_url:
                        (Xn = t.marketing_message_attachment) == null ||
                        (Xn = Xn.auto_reply) == null
                          ? void 0
                          : Xn.video_thumbnail_url,
                    }
                  : void 0,
              buttons: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                (Yn = t.marketing_message_attachment) == null
                  ? void 0
                  : Yn.buttons.map(function (e) {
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
                (Jn =
                  (Zn = t.marketing_message_attachment) == null
                    ? void 0
                    : Zn.conversation_template_id) != null
                  ? Jn
                  : void 0,
              dynamic_product_message_spec:
                ((er = t.marketing_message_attachment) == null
                  ? void 0
                  : er.dynamic_product_message_spec) != null
                  ? {
                      description:
                        (tr =
                          (nr = t.marketing_message_attachment) == null ||
                          (nr = nr.dynamic_product_message_spec) == null
                            ? void 0
                            : nr.description) != null
                          ? tr
                          : "",
                      headline:
                        (rr =
                          (or = t.marketing_message_attachment) == null ||
                          (or = or.dynamic_product_message_spec) == null
                            ? void 0
                            : or.headline) != null
                          ? rr
                          : "",
                      text:
                        (ar =
                          (ir = t.marketing_message_attachment) == null ||
                          (ir = ir.dynamic_product_message_spec) == null
                            ? void 0
                            : ir.text) != null
                          ? ar
                          : "",
                    }
                  : void 0,
              footer:
                (lr =
                  (sr = t.marketing_message_attachment) == null
                    ? void 0
                    : sr.footer) != null
                  ? lr
                  : void 0,
              greeting:
                (ur =
                  (cr = t.marketing_message_attachment) == null
                    ? void 0
                    : cr.greeting) != null
                  ? ur
                  : void 0,
              is_optimized_text:
                (dr =
                  (mr = t.marketing_message_attachment) == null
                    ? void 0
                    : mr.is_optimized_text) != null
                  ? dr
                  : void 0,
              language:
                (pr = Object.keys(r("HSMAvailableLanguagesType")).find(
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
                  ? pr
                  : void 0,
              offer:
                ((_r = t.marketing_message_attachment) == null
                  ? void 0
                  : _r.offer) != null
                  ? {
                      expiration_time:
                        (fr = t.marketing_message_attachment) == null ||
                        (fr = fr.offer) == null
                          ? void 0
                          : fr.expiration_time_iso_string,
                      is_offer_code_personalized:
                        (gr =
                          (hr = t.marketing_message_attachment) == null ||
                          (hr = hr.offer) == null
                            ? void 0
                            : hr.is_offer_code_personalized) != null
                          ? gr
                          : !1,
                      text:
                        (yr = t.marketing_message_attachment) == null ||
                        (yr = yr.offer) == null
                          ? void 0
                          : yr.text,
                    }
                  : void 0,
            }
          : void 0,
        media_optimization_spec: P(t.media_optimization_spec),
        media_sourcing_spec: t.media_sourcing_spec
          ? o(
              "TypeCoercionUtils",
            ).coerceObjectWithNullAndEmptyArraysToUndefined(
              babelHelpers.extends({}, t.media_sourcing_spec, {
                bodies: o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                  (Cr = t.media_sourcing_spec) == null ||
                    (Cr = Cr.bodies) == null
                    ? void 0
                    : Cr.map(function (e) {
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
                  (br = t.media_sourcing_spec) == null ||
                    (br = br.descriptions) == null
                    ? void 0
                    : br.map(function (e) {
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
                  (vr = t.media_sourcing_spec) == null ||
                    (vr = vr.destinations) == null
                    ? void 0
                    : vr.map(function (e) {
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
                  (Sr = t.media_sourcing_spec) != null && Sr.images
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (Rr = t.media_sourcing_spec) == null ||
                          (Rr = Rr.images) == null
                          ? void 0
                          : Rr.map(function (t) {
                              var n,
                                a,
                                l,
                                s,
                                u,
                                c,
                                d,
                                m,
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
                                x = t.creative_audience_pairing_persona,
                                $ = t.gen_ai_metadata,
                                P = t.variant_types,
                                N = babelHelpers.objectWithoutPropertiesLoose(
                                  t,
                                  e,
                                );
                              return babelHelpers.extends({}, N, {
                                action_metadata:
                                  (n = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureActionType"),
                                    N.action_metadata,
                                  )) != null
                                    ? n
                                    : void 0,
                                creation_source:
                                  N.creation_source != null
                                    ? N.creation_source
                                    : void 0,
                                creative_audience_pairing_persona:
                                  x != null
                                    ? {
                                        age_max:
                                          (a = x.age_max) != null ? a : void 0,
                                        age_min:
                                          (l = x.age_min) != null ? l : void 0,
                                        genders: r("filterNulls")(
                                          x.genders.map(function (e) {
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
                                  (s = N.destination_customizations) == null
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
                                  $ != null && !r("justknobx")._("1042")
                                    ? babelHelpers.extends(
                                        {
                                          adoption_entrypoint: p(
                                            $.adoption_entrypoint,
                                          ),
                                        },
                                        _($.adoption_entrypoint)
                                          ? {
                                              generation_path:
                                                (u = r("getJSEnumSafe")(
                                                  r(
                                                    "AdCreativeFeatureGenerationPathType",
                                                  ),
                                                  $.generation_path,
                                                )) != null
                                                  ? u
                                                  : void 0,
                                              generation_type: f(
                                                $.generation_type,
                                              ),
                                              image_variation_id:
                                                (c = $.image_variation_id) !=
                                                null
                                                  ? c
                                                  : void 0,
                                              model_name:
                                                (d = $.model_name) != null
                                                  ? d
                                                  : void 0,
                                              recipe_name:
                                                (m = $.recipe_name) != null
                                                  ? m
                                                  : void 0,
                                            }
                                          : {},
                                        {
                                          user_action:
                                            (g = r("getJSEnumSafe")(
                                              r("AdCreativeFeatureActionType"),
                                              $.user_action,
                                            )) != null
                                              ? g
                                              : void 0,
                                        },
                                      )
                                    : void 0,
                                group_id:
                                  N.group_id != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        N.group_id,
                                        "media_sourcing_spec.images[].group_id",
                                        i.id,
                                      )
                                    : void 0,
                                hash:
                                  N.hash != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        N.hash,
                                        "media_sourcing_spec.images[].hash",
                                        i.id,
                                      )
                                    : void 0,
                                image_crops:
                                  (h = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (y = N.image_crops) == null
                                      ? void 0
                                      : y.map(function (e) {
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
                                    ? h
                                    : void 0,
                                opt_in_status: o(
                                  "AdsCreativeFlexSpecUtils",
                                ).convertSpecStringToRelatedMediaSelection(
                                  N.opt_in_status,
                                ),
                                organic_media_source:
                                  N.organic_media_source != null
                                    ? {
                                        original_ig_account_fbid:
                                          (C =
                                            N.organic_media_source
                                              .original_ig_account_fbid) != null
                                            ? C
                                            : void 0,
                                        original_ig_media_fbid:
                                          (b =
                                            N.organic_media_source
                                              .original_ig_media_fbid) != null
                                            ? b
                                            : void 0,
                                        original_ig_media_permalink:
                                          (v =
                                            N.organic_media_source
                                              .original_ig_media_permalink) !=
                                          null
                                            ? v
                                            : void 0,
                                      }
                                    : void 0,
                                placement_customizations:
                                  (S = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (R = N.placement_customizations) == null
                                      ? void 0
                                      : R.map(function (e) {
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
                                    ? S
                                    : void 0,
                                retriever_sources:
                                  (L =
                                    (E = N.retriever_sources) == null
                                      ? void 0
                                      : E.map(
                                          o("AdsCreativeFlexSpecUtils")
                                            .convertSpecStringToRetrieverSource,
                                        ).filter(Boolean)) != null
                                    ? L
                                    : void 0,
                                source:
                                  (k = r("getJSEnumSafe")(
                                    r("CreativeMultiMediaSource"),
                                    N == null ? void 0 : N.source,
                                  )) != null
                                    ? k
                                    : void 0,
                                text_customizations: {
                                  bodies: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (I = N.text_customizations) == null ||
                                      (I = I.bodies) == null
                                      ? void 0
                                      : I.map(function (e) {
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
                                    (T = N.text_customizations) == null ||
                                      (T = T.descriptions) == null
                                      ? void 0
                                      : T.map(function (e) {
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
                                    (D = N.text_customizations) == null ||
                                      (D = D.titles) == null
                                      ? void 0
                                      : D.map(function (e) {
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
                                  N.url != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceNonMaybeValue(
                                        N.url,
                                        "media_sourcing_spec.images[].url",
                                        i.id,
                                      )
                                    : void 0,
                                variant_types:
                                  P != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceEmptyArrayToUndefined(
                                        r("filterNulls")(
                                          P.map(function (e) {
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
                  (Lr = t.media_sourcing_spec) != null && Lr.posts
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (Er = t.media_sourcing_spec) == null ||
                          (Er = Er.posts) == null
                          ? void 0
                          : Er.map(function (e) {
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
                  (kr = t.media_sourcing_spec) == null ||
                    (kr = kr.push_metadata_ids) == null
                    ? void 0
                    : kr.map(function (e) {
                        return o("TypeCoercionUtils").coerceMaybeNumberToString(
                          e,
                        );
                      }),
                ),
                related_media:
                  (Ir = t.media_sourcing_spec) != null && Ir.related_media
                    ? o(
                        "TypeCoercionUtils",
                      ).coerceObjectWithNullAndEmptyArraysToUndefined(
                        babelHelpers.extends(
                          {},
                          (Tr = t.media_sourcing_spec) == null
                            ? void 0
                            : Tr.related_media,
                          {
                            images:
                              (Dr = t.media_sourcing_spec) != null &&
                              (Dr = Dr.related_media) != null &&
                              Dr.images
                                ? o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (xr = t.media_sourcing_spec) == null ||
                                      (xr = xr.related_media) == null
                                      ? void 0
                                      : xr.images.map(function (e) {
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
                              ($r = t.media_sourcing_spec) != null &&
                              ($r = $r.related_media) != null &&
                              $r.videos
                                ? o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (Pr = t.media_sourcing_spec) == null ||
                                      (Pr = Pr.related_media) == null
                                      ? void 0
                                      : Pr.videos.map(function (e) {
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
                  (Nr = t.media_sourcing_spec) == null ||
                    (Nr = Nr.titles) == null
                    ? void 0
                    : Nr.map(function (e) {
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
                  (Mr = t.media_sourcing_spec) != null && Mr.videos
                    ? o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
                        (wr = t.media_sourcing_spec) == null ||
                          (wr = wr.videos) == null
                          ? void 0
                          : wr.map(function (e) {
                              var t,
                                n,
                                a,
                                l,
                                u,
                                c,
                                d,
                                m,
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
                                I = e.creative_audience_pairing_persona,
                                T = e.gen_ai_metadata,
                                D = e.thumbnail_gen_ai_metadata,
                                x = e.variant_types,
                                $ = babelHelpers.objectWithoutPropertiesLoose(
                                  e,
                                  s,
                                );
                              return babelHelpers.extends({}, $, {
                                action_metadata:
                                  (t = r("getJSEnumSafe")(
                                    r("AdCreativeFeatureActionType"),
                                    $.action_metadata,
                                  )) != null
                                    ? t
                                    : void 0,
                                creation_source:
                                  $.creation_source != null
                                    ? $.creation_source
                                    : void 0,
                                creative_audience_pairing_persona:
                                  I != null
                                    ? {
                                        age_max:
                                          (n = I.age_max) != null ? n : void 0,
                                        age_min:
                                          (a = I.age_min) != null ? a : void 0,
                                        genders: r("filterNulls")(
                                          I.genders.map(function (e) {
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
                                  (l = $.destination_customizations) == null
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
                                  T != null && !r("justknobx")._("1042")
                                    ? babelHelpers.extends(
                                        {
                                          adoption_entrypoint: p(
                                            T.adoption_entrypoint,
                                          ),
                                        },
                                        _(T.adoption_entrypoint)
                                          ? {
                                              generation_path:
                                                (u = r("getJSEnumSafe")(
                                                  r(
                                                    "AdCreativeFeatureGenerationPathType",
                                                  ),
                                                  T.generation_path,
                                                )) != null
                                                  ? u
                                                  : void 0,
                                            }
                                          : {},
                                      )
                                    : void 0,
                                opt_in_status: o(
                                  "AdsCreativeFlexSpecUtils",
                                ).convertSpecStringToRelatedMediaSelection(
                                  $.opt_in_status,
                                ),
                                organic_media_source:
                                  $.organic_media_source != null
                                    ? {
                                        original_ig_account_fbid:
                                          (c =
                                            $.organic_media_source
                                              .original_ig_account_fbid) != null
                                            ? c
                                            : void 0,
                                        original_ig_media_fbid:
                                          (d =
                                            $.organic_media_source
                                              .original_ig_media_fbid) != null
                                            ? d
                                            : void 0,
                                        original_ig_media_permalink:
                                          (m =
                                            $.organic_media_source
                                              .original_ig_media_permalink) !=
                                          null
                                            ? m
                                            : void 0,
                                      }
                                    : void 0,
                                original_video_id: o(
                                  "TypeCoercionUtils",
                                ).coerceMaybeNumberToString(
                                  $.original_video_id,
                                ),
                                placement_customizations:
                                  (f = o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (g = $.placement_customizations) == null
                                      ? void 0
                                      : g.map(function (e) {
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
                                    ? f
                                    : void 0,
                                retriever_sources:
                                  (h =
                                    (y = $.retriever_sources) == null
                                      ? void 0
                                      : y
                                          .map(
                                            o("AdsCreativeFlexSpecUtils")
                                              .convertSpecStringToRetrieverSource,
                                          )
                                          .filter(Boolean)) != null
                                    ? h
                                    : void 0,
                                source:
                                  (C = r("getJSEnumSafe")(
                                    r("CreativeMultiMediaSource"),
                                    $ == null ? void 0 : $.source,
                                  )) != null
                                    ? C
                                    : void 0,
                                text_customizations: {
                                  bodies: o(
                                    "TypeCoercionUtils",
                                  ).coerceEmptyArrayToUndefined(
                                    (b = $.text_customizations) == null ||
                                      (b = b.bodies) == null
                                      ? void 0
                                      : b.map(function (e) {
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
                                    (v = $.text_customizations) == null ||
                                      (v = v.descriptions) == null
                                      ? void 0
                                      : v.map(function (e) {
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
                                    (S = $.text_customizations) == null ||
                                      (S = S.titles) == null
                                      ? void 0
                                      : S.map(function (e) {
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
                                  D != null && !r("justknobx")._("5957")
                                    ? {
                                        image_variation_id:
                                          (R = D.image_variation_id) != null
                                            ? R
                                            : void 0,
                                        recipe_name:
                                          (L = D.recipe_name) != null
                                            ? L
                                            : void 0,
                                      }
                                    : void 0,
                                thumbnail_id: o(
                                  "TypeCoercionUtils",
                                ).coerceMaybeNumberToString($.thumbnail_id),
                                thumbnail_source:
                                  (E = r("getJSEnumSafe")(
                                    r("VideoThumbnailSource"),
                                    $.thumbnail_source,
                                  )) != null
                                    ? E
                                    : void 0,
                                thumbnail_url:
                                  (k = $.thumbnail_url) != null ? k : void 0,
                                variant_types:
                                  x != null
                                    ? o(
                                        "TypeCoercionUtils",
                                      ).coerceEmptyArrayToUndefined(
                                        r("filterNulls")(
                                          x.map(function (e) {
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
                                  $.video_id,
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
          (Ar = r("getJSEnumSafe")(
            r("AdCreativeMediaType"),
            t == null ? void 0 : t.media_type,
          )) != null
            ? Ar
            : void 0,
        mockup_id: (Fr = t.mockup_id) != null ? Fr : void 0,
        object_id: (Or = t.object_id) != null ? Or : void 0,
        object_story_id: (Br = t.object_story_id) != null ? Br : void 0,
        object_story_spec:
          (Wr = t.object_story_specification) != null ? Wr : void 0,
        object_type:
          (qr = r("getJSEnumSafe")(r("ApiAdObjectTypes"), t.object_type)) !=
          null
            ? qr
            : void 0,
        object_url: (Ur = t.object_url) != null ? Ur : void 0,
        omnichannel_link_spec:
          (Vr = t.omnichannel_link_spec) != null &&
          Vr.omnichannel_link_spec_ad_object_spec
            ? o("TypeCoercionUtils").coerceObjectToUndefined(
                (Hr = t.omnichannel_link_spec) == null
                  ? void 0
                  : Hr.omnichannel_link_spec_ad_object_spec,
              )
            : void 0,
        page_welcome_message:
          (Gr = t.page_welcome_message) != null ? Gr : void 0,
        page_whatsapp_number_id:
          (zr = t.page_whatsapp_number_id) != null ? zr : void 0,
        place_page_set_id:
          (jr =
            (Kr = t.dynamic_local_ad_creative_attachment) == null
              ? void 0
              : Kr.place_page_set_id) != null
            ? jr
            : void 0,
        platform_customizations: M(t.platform_customizations),
        playable_asset_id: (Qr = t.playable_asset_id) != null ? Qr : void 0,
        portrait_customizations: t.portrait_customizations_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              carousel_delivery_mode:
                (Xr = o("enumUtils").coerceFromKey(
                  (Yr = t.portrait_customizations_attachment) == null
                    ? void 0
                    : Yr.carousel_delivery_mode,
                  r("ApiCarouselDeliveryMode"),
                )) != null
                  ? Xr
                  : void 0,
              specifications: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                (Jr = t.portrait_customizations_attachment) == null
                  ? void 0
                  : Jr.specifications.map(function (e) {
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
        product_set_id: (Zr = t.product_set_id) != null ? Zr : void 0,
        product_suggestion_settings: t.product_suggestion_settings
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              enabled:
                (eo =
                  (to = t.product_suggestion_settings) == null
                    ? void 0
                    : to.enabled) != null
                  ? eo
                  : void 0,
            })
          : void 0,
        recommender_settings: ga
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              preferred_events: o(
                "TypeCoercionUtils",
              ).coerceEmptyArrayToUndefined(
                ga.preferred_events.map(function (e) {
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
                (no = ga.product_sales_channel) != null ? no : void 0,
            })
          : void 0,
        shop_spec: t.shop_spec
          ? {
              collection_id:
                (ro = (oo = t.shop_spec) == null ? void 0 : oo.collection_id) !=
                null
                  ? ro
                  : void 0,
              landing_view:
                (ao = r("getJSEnumSafe")(
                  r("AdsAPIAdCreativeShopSpecLandingViews"),
                  (io = t.shop_spec) == null ? void 0 : io.landing_view,
                )) != null
                  ? ao
                  : void 0,
              shop_id:
                (lo = (so = t.shop_spec) == null ? void 0 : so.shop_id) != null
                  ? lo
                  : void 0,
            }
          : void 0,
        source_facebook_post_id:
          (uo = t.source_facebook_post_id) != null ? uo : void 0,
        source_instagram_media_id:
          (co = t.source_instagram_media_id) != null ? co : void 0,
        template_url:
          (mo =
            (po = t.dynamic_ad_creative_attachment) == null
              ? void 0
              : po.template_url) != null
            ? mo
            : void 0,
        template_url_spec: ha
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              android: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (_o = (fo = ha.android) == null ? void 0 : fo.app_name) !=
                  null
                    ? _o
                    : void 0,
                package:
                  (go = (ho = ha.android) == null ? void 0 : ho.package) != null
                    ? go
                    : void 0,
                url:
                  (yo = (Co = ha.android) == null ? void 0 : Co.url) != null
                    ? yo
                    : void 0,
              }),
              config: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_id:
                  (bo = (vo = ha.config) == null ? void 0 : vo.app_id) != null
                    ? bo
                    : void 0,
                enable_third_party_deeplink:
                  (So =
                    (Ro = ha.config) == null
                      ? void 0
                      : Ro.enable_third_party_deeplink) != null
                    ? So
                    : void 0,
              }),
              ios: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (Lo = (Eo = ha.ios) == null ? void 0 : Eo.app_name) != null
                    ? Lo
                    : void 0,
                app_store_id:
                  (ko = (Io = ha.ios) == null ? void 0 : Io.app_store_id) !=
                  null
                    ? ko
                    : void 0,
                url:
                  (To = (Do = ha.ios) == null ? void 0 : Do.url) != null
                    ? To
                    : void 0,
              }),
              ipad: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (xo = ($o = ha.ipad) == null ? void 0 : $o.app_name) != null
                    ? xo
                    : void 0,
                app_store_id:
                  (Po = (No = ha.ipad) == null ? void 0 : No.app_store_id) !=
                  null
                    ? Po
                    : void 0,
                url:
                  (Mo = (wo = ha.ipad) == null ? void 0 : wo.url) != null
                    ? Mo
                    : void 0,
              }),
              iphone: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_name:
                  (Ao = (Fo = ha.iphone) == null ? void 0 : Fo.app_name) != null
                    ? Ao
                    : void 0,
                app_store_id:
                  (Oo = (Bo = ha.iphone) == null ? void 0 : Bo.app_store_id) !=
                  null
                    ? Oo
                    : void 0,
                url:
                  (Wo = (qo = ha.iphone) == null ? void 0 : qo.url) != null
                    ? Wo
                    : void 0,
              }),
              web: o("TypeCoercionUtils").coerceObjectToUndefined({
                should_fallback:
                  (Uo = (Vo = ha.web) == null ? void 0 : Vo.should_fallback) !=
                  null
                    ? Uo
                    : void 0,
                url:
                  (Ho = (Go = ha.web) == null ? void 0 : Go.url) != null
                    ? Ho
                    : void 0,
              }),
              windows_phone: o("TypeCoercionUtils").coerceObjectToUndefined({
                app_id:
                  (zo = (jo = ha.windows_phone) == null ? void 0 : jo.app_id) !=
                  null
                    ? zo
                    : void 0,
                app_name:
                  (Ko =
                    (Qo = ha.windows_phone) == null ? void 0 : Qo.app_name) !=
                  null
                    ? Ko
                    : void 0,
                url:
                  (Xo = (Yo = ha.windows_phone) == null ? void 0 : Yo.url) !=
                  null
                    ? Xo
                    : void 0,
              }),
            })
          : void 0,
        text_type: void 0,
        threads_user_id: (Jo = t.threads_user_id) != null ? Jo : void 0,
        thumbnail_height: void 0,
        thumbnail_url: (Zo = t.thumbnail_url) != null ? Zo : void 0,
        thumbnail_width: void 0,
        title: (ea = t.title_content) != null ? ea : void 0,
        uca_draft_version: (ta = t.uca_draft_version) != null ? ta : void 0,
        url_tags: (na = t.url_tags) != null ? na : void 0,
        use_page_actor_override:
          (ra =
            (oa = t.mobile_app_install_attachment) == null
              ? void 0
              : oa.use_page_actor_override) != null
            ? ra
            : !1,
        video_id: (aa = t.video_id) != null ? aa : void 0,
        wamo_whatsapp_identity_spec: t.wamo_whatsapp_identity_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              wamo_whatsapp_identity_id:
                (ia =
                  (la = t.wamo_whatsapp_identity_attachment) == null
                    ? void 0
                    : la.wamo_whatsapp_identity_id) != null
                  ? ia
                  : void 0,
            })
          : void 0,
        whats_app_business_asset_id:
          (sa = t.whats_app_business_asset_id) != null ? sa : void 0,
        whatsapp_business_phone_number_id:
          (ua = t.whatsapp_business_phone_number_id) != null ? ua : void 0,
        whatsapp_business_profile_id:
          (ca = t.whatsapp_business_profile_id) != null ? ca : void 0,
        whatsapp_channel_spec: t.whatsapp_channel_attachment
          ? o("TypeCoercionUtils").coerceObjectToUndefined({
              channel_id:
                (da =
                  (ma = t.whatsapp_channel_attachment) == null
                    ? void 0
                    : ma.channel_id) != null
                  ? da
                  : void 0,
              channel_url:
                (pa =
                  (_a = t.whatsapp_channel_attachment) == null
                    ? void 0
                    : _a.channel_url) != null
                  ? pa
                  : void 0,
            })
          : void 0,
        whatsapp_mm_business_phone_number_id:
          (fa = t.whatsapp_mm_business_phone_number_id) != null ? fa : void 0,
      };
      return S(
        ya,
        t.mmu_object_story_spec_json == null
          ? void 0
          : JSON.parse(t.mmu_object_story_spec_json),
        r("gkx")("1600"),
      );
    }
    ((l.coerceAppExperienceSpec = d),
      (l.coerceNativeCommerceExperience = h),
      (l.coerceUGCSpec = C),
      (l.projectCreativeForMMUAuthoring = S),
      (l.isMMUAuthoringCreative = E),
      (l.coerceGraphQLSpecToGraphAPI = w));
  },
  98,
);
