__d(
  "AdsUserSettingsDataManager",
  [
    "AdsAMUIQualityFixesExperiment",
    "AdsAPIUserSettingsRecord",
    "AdsGraphAPI",
    "AdsMgmtPreloadingUtils",
    "AdsPageSelectorInitDataAction",
    "AdsReportDatePresetTypeToPERangeType",
    "AdsUserSettingsCreatedDataAction",
    "AdsUserSettingsDataFields",
    "AdsUserSettingsDataManagerPreloader",
    "AdsUserSettingsProductsCooldownShadowLogger",
    "AdsUserSettingsUpdateDataAction",
    "AdsUserSettingsWrittenStamps",
    "BusinessAssetGrouping.brands",
    "DateTime",
    "Promise",
    "immutable",
    "justknobx",
    "observeRuntimeType",
    "promiseDone",
    "setTimeout",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [1e3, 2e3, 4e3],
      u = "pe_ai_relevancy_opt_out_ts";
    function c() {
      try {
        if (r("justknobx")._("8973")) return "old";
      } catch (e) {
        return "old";
      }
      try {
        return r("justknobx")._("8974") ? "shadow" : "new";
      } catch (e) {
        return "shadow";
      }
    }
    function d(e) {
      return typeof e == "string"
        ? Math.floor(r("DateTime").fromISOString(e, 0).getUnixTimestamp() / 1e3)
        : Number(e != null ? e : 0);
    }
    function m(e) {
      var t = d(e);
      return t > 0 ? new Map([[u, t]]) : new Map();
    }
    function p() {
      return !r("justknobx")._("8071");
    }
    function _(e, t) {
      var n = String(t),
        r = String(e).split(":")[0];
      if (!r.endsWith(n)) return !1;
      var o = r.charAt(r.length - n.length - 1);
      return o === "" || !/\d/.test(o);
    }
    function f(e, t, n, r) {
      var o,
        a =
          e == null ||
          (o = e.find(function (e) {
            return String(e.original_format) === t;
          })) == null ||
          (o = o.sticky_settings) == null ||
          (o = o.find(function (e) {
            return String(e.key) === n;
          })) == null ||
          (o = o.value) == null ||
          (o = o.find(function (e) {
            return String(e.data_source) === r;
          })) == null
            ? void 0
            : o.status;
      return a == null ? "absent" : String(a);
    }
    function g(e) {
      var t = [];
      return (
        e == null ||
          e.forEach(function (e, n) {
            return t.push(String(n) + ":" + String(e));
          }),
        t.sort().join(",")
      );
    }
    function h(e) {
      return e.kind === "saved_choice"
        ? [e.originalFormat, e.format, e.dataSource].join("|")
        : e.kind;
    }
    function y(e, t) {
      switch (t.kind) {
        case "opt_in_status":
          return String(e.ads_cs_sitelinks_opt_in_status);
        case "pause":
          return g(e.ads_cs_sitelinks_opt_out_timestamp);
        case "saved_choice":
          return f(
            e.reactive_control_settings,
            t.originalFormat,
            t.format,
            t.dataSource,
          );
      }
    }
    var C = (function () {
        function t() {
          var e;
          ((this.$1 = new Map()),
            (this.$2 = new (e = r("AdsUserSettingsWrittenStamps"))()),
            (this.$3 = new Map()),
            (this.$4 = new e()),
            (this.$5 = new e()),
            (this.$6 = new Map()),
            (this.$7 = new e()),
            (this.setFocusModeDefault = function (e, t) {
              var n;
              o("AdsGraphAPI")
                .get(i.id)
                .object("settings", e)
                .post(((n = {}), (n.focus_mode_default = t), n));
            }));
        }
        var a = t.prototype;
        return (
          (a.load = function (t) {
            this.$8(t, []);
          }),
          (a.hasPendingSiteLinksSettingsWrite = function (t, n) {
            var e = this.$6.get(String(t));
            if (e == null) return !1;
            if (e.inFlight > 0 || e.failed) return !0;
            for (var r of e.expected.values()) {
              var o = r.target,
                a = r.value;
              if (n == null || y(n, o) !== a) return !0;
            }
            return !1;
          }),
          (a.createUserSettings = function (t) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("user", t)
                .edge("ads_user_settings")
                .post(),
              function (t) {
                (r("AdsUserSettingsCreatedDataAction").dispatch(
                  { userSettingsID: t.id },
                  {
                    line: "357",
                    module: "AdsUserSettingsDataManager.js",
                    moduleID: i.id,
                  },
                ),
                  e.$8(t.id, s));
              },
            );
          }),
          (a.setDefaultCreationMode = function (t, n) {
            var e,
              r = ((e = {}), (e.default_creation_mode = n), e);
            this.$9(t, r);
          }),
          (a.setSaOffPublishedL2ConvLocSeen = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.saoff_published_l2_conv_loc_seen = n), e));
          }),
          (a.setAdgroupNameTemplate = function (t, n) {
            this.$10(t, n, "adgroup_name_template");
          }),
          (a.setSaOnMigrationOnsiteCheckoutRemovedNoticeSeenStatus = function (
            t,
            n,
          ) {
            var e;
            this.$9(t, ((e = {}), (e.saon_migr_l1_seen_status = n), e));
          }),
          (a.setCampaignNameTemplate = function (t, n) {
            this.$10(t, n, "campaign_name_template");
          }),
          (a.setCampaignGroupNameTemplate = function (t, n) {
            this.$10(t, n, "campaign_group_name_template");
          }),
          (a.setLastUsedPostFormat = function (t, n) {
            var e = {};
            ((e.last_used_post_format = n), this.$9(t, e));
          }),
          (a.setLastUsedRegulatedCategory = function (t, n) {
            var e = {};
            ((e.last_used_regulated_category = n), this.$9(t, e));
          }),
          (a.setPagesInfo = function (t, n, r, o) {
            var e = {};
            ((e.selected_page_id = n),
              (e.selected_page_section = r),
              (e.bookmarked_pages = o),
              this.$9(t, e));
          }),
          (a.setSYDCampaignTrendsMetric = function (t, n) {
            var e,
              r = ((e = {}), (e.syd_campaign_trends_metric = n), e);
            this.$9(t, r);
          }),
          (a.setAutoFlowLiteOptInStatus = function (t, n, r) {
            var e,
              o,
              a = babelHelpers.extends(
                ((e = {}), (e.autoflow_lite_opt_in_status = n), e),
                r && ((o = {}), (o.sticky_setting_after_default_on = n), o),
              );
            this.$9(t, a);
          }),
          (a.setAPlusCAIAgentOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_ai_agent_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCEPAOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_epa_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCCarouselCDAOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_carousel_cda_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCCarouselInlineCommentOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.aplusc_carousel_inline_comment_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setAPlusCEnhanceCTAOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_enhance_cta_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCVideoFilterOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_videofilter_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCVideoUncropOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_videouncrop_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAPlusCLocalStoreExtensionOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.aplusc_local_store_extension_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setPacRelaxationOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.pac_relaxation_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setCreativeFlexOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.creative_flex_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setCreativeFlexOptOutCount = function (t, n) {
            var e,
              r = ((e = {}), (e.creative_flex_opt_out_count = n), e);
            this.$9(t, r);
          }),
          (a.setPushModelOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.push_model_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setDACreativeFlexOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.da_creative_flex_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setShowOriginalVideosOptIn = function (t, n) {
            var e,
              r = ((e = {}), (e.show_original_videos_opt_in = n), e);
            this.$9(t, r);
          }),
          (a.setCarouselToVideoOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.carousel_to_video_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setProductExtensionsOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.product_extensions_opt_in = n), e);
            this.$9(t, r);
          }),
          (a.setStaticAdProductExtensionsOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.static_ad_product_extensions_opt_in = n), e);
            this.$9(t, r);
          }),
          (a.setAddOverlaysOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.add_overlays_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setDAAddOverlaysOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.da_add_overlays_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setDAAdaptImagesOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.da_adapt_images_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setTextTranslationOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.text_translation_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setTextUnificationOptInStatusV2 = function (t, n) {
            var e,
              r = ((e = {}), (e.text_unification_opt_in_status_v2 = n), e);
            this.$9(t, r);
          }),
          (a.setImageTextTranslationOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.image_text_translation_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setVoiceoverTranslationOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.voiceover_trans_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setReplaceMediaTextOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.replace_media_text_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setDAHidePriceOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.da_hide_price_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setShowSummaryOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.show_summary_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setAppDetailsDataOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.app_details_data_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setDCOToMMUOptOutStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.dco_to_mmu_opt_out_status = n), e);
            this.$9(t, r);
          }),
          (a.setFFToMMUOptOutStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.ff_to_mmu_opt_out_status = n), e);
            this.$9(t, r);
          }),
          (a.setMultiMediaOptOutStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.multi_media_opt_out_status = n), e);
            this.$9(t, r);
          }),
          (a.setWebsiteMediaDataOptInStatus = function (t, n, r) {
            var e,
              o,
              a = babelHelpers.extends(
                ((e = {}), (e.website_media_opt_in_status = n), e),
                r != null
                  ? ((o = {}), (o.website_media_opt_out_ts = r), o)
                  : {},
              );
            this.$9(t, a);
          }),
          (a.setWebsiteReviewsDataOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.website_reviews_data_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setWebsiteSellingPointsDataOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.website_selling_points_data_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setPlacementGroupsSquareOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.placement_group_square_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setPlacementGroupsVerticalOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.placement_group_vertical_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setEnhanceCTATextExtractionOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.enhance_cta_text_extraction_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setTextOptimizationsTextExtractionOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.text_optimizations_text_extraction_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setImageTemplatesTextExtractionOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.image_templates_text_extraction_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setImageExpansionOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.image_expansion_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setCreateCTAStickerOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.create_cta_sticker_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setMetadataBrandKitOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.metadata_brand_kit_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setMetadataBrandKitLastOptOutTimestamp = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.metadata_brand_kit_last_opt_out_timestamp = n),
                e);
            this.$9(t, r);
          }),
          (a.setReactiveControlSettings = function (t, n, o) {
            var e,
              a = this;
            if (!(n == null || n.length === 0)) {
              var i = n.map(function (e) {
                  return babelHelpers.extends({}, e, {
                    sticky_settings:
                      e.sticky_settings != null
                        ? r("immutable").Map(
                            e.sticky_settings.map(function (e, t) {
                              return [e.key, e.value];
                            }),
                          )
                        : r("immutable").Map({}),
                  });
                }),
                l = ((e = {}), (e.reactive_control_settings = i), e),
                s = "reactive_control_settings",
                u = this.$7.record(t, new Map([[s, n]]), new Set([s]));
              this.$9(
                t,
                l,
                function (e) {
                  return a.$7.settle(t, u, e);
                },
                this.$11(
                  t,
                  o.kind === "choice" && o.originalFormat != null
                    ? o.changed
                        .map(function (e) {
                          var t = e.dataSource,
                            r = e.format,
                            a = {
                              dataSource: t,
                              format: r,
                              kind: "saved_choice",
                              originalFormat: String(o.originalFormat),
                            };
                          return {
                            target: a,
                            value: f(n, a.originalFormat, r, t),
                          };
                        })
                        .filter(function (e) {
                          var t = e.value;
                          return t !== "absent";
                        })
                    : [],
                ),
              );
            }
          }),
          (a.setLocalStoreExtensionOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.aplusc_local_store_extension_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setImageBackgrounGenerationOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.image_background_generation_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setImageBrightnessAndContrastOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.image_brightness_and_contrast_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setConnectedSourcesCatalogOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.connected_sources_catalog_opt_in_status = n
                  ? "OPTED_IN"
                  : "OPTED_OUT"),
                e);
            this.$9(t, r);
          }),
          (a.setConnectedSourcesSitelinksOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.ads_cs_sitelinks_opt_in_status = n
                  ? "OPTED_IN"
                  : "OPTED_OUT"),
                e);
            this.$9(
              t,
              r,
              void 0,
              this.$11(t, [
                {
                  target: { kind: "opt_in_status" },
                  value: String(r.ads_cs_sitelinks_opt_in_status),
                },
              ]),
            );
          }),
          (a.setConnectedSourcesDynamicSEOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.ads_cs_dynamic_se_opt_in_status = n
                  ? "OPTED_IN"
                  : "OPTED_OUT"),
                e);
            this.$9(t, r);
          }),
          (a.setDAOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.aplusc_da_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.setConnectedSourcesCatalogOptOutTimestamp = function (t, n, a) {
            var e = this,
              i,
              l = c();
            if (l === "new" && a != null) {
              var s,
                u = this.$12(t, n, a),
                d = this.$5.withWrites(t, n, u),
                m = this.$5.record(t, d, u);
              this.$9(
                t,
                ((s = {}),
                (s.ads_cs_catalog_opt_out_timestamp = r("immutable").Map(d)),
                s),
                function (n) {
                  return e.$5.settle(t, m, n);
                },
              );
              return;
            }
            var p =
                ((i = {}),
                (i.ads_cs_catalog_opt_out_timestamp = r("immutable").Map(n)),
                i),
              _ = null;
            (l === "shadow" &&
              o(
                "AdsUserSettingsProductsCooldownShadowLogger",
              ).runProductsCooldownShadow("catalog_post", function () {
                var r = e.$5.writtenStamps(t);
                if (a == null) {
                  o(
                    "AdsUserSettingsProductsCooldownShadowLogger",
                  ).logProductsCooldownShadowDelta(
                    "catalog_post",
                    n,
                    n,
                    r,
                    r.size > 0,
                  );
                  return;
                }
                var i = e.$12(t, n, a),
                  l = e.$5.withWrites(t, n, i);
                o(
                  "AdsUserSettingsProductsCooldownShadowLogger",
                ).logProductsCooldownShadowDelta(
                  "catalog_post",
                  n,
                  l,
                  r,
                  r.size > 0,
                );
                var s = e.$5.record(t, l, i);
                _ = function (r) {
                  return o(
                    "AdsUserSettingsProductsCooldownShadowLogger",
                  ).runProductsCooldownShadow("catalog_post", function () {
                    return e.$5.settle(t, s, r);
                  });
                };
              }),
              this.$9(t, p, _));
          }),
          (a.$12 = function (t, n, r) {
            var e = new Set(),
              o = function (n, o) {
                _(o, r) && e.add(o);
              };
            return (n.forEach(o), this.$5.withWrites(t).forEach(o), e);
          }),
          (a.setConnectedSourcesSitelinksOptOutTimestamp = function (t, n, o) {
            var e,
              a = this;
            if (o == null || !p()) {
              var i;
              this.$9(
                t,
                ((i = {}),
                (i.ads_cs_sitelinks_opt_out_timestamp = r("immutable").Map(n)),
                i),
                void 0,
                this.$11(t, [{ target: { kind: "pause" }, value: g(n) }]),
              );
              return;
            }
            var l = new Set([o]),
              s = this.$4.withWrites(t, n, l),
              u = this.$4.record(t, s, l);
            this.$9(
              t,
              ((e = {}),
              (e.ads_cs_sitelinks_opt_out_timestamp = r("immutable").Map(s)),
              e),
              function (e) {
                return a.$4.settle(t, u, e);
              },
              this.$11(t, [{ target: { kind: "pause" }, value: g(s) }]),
            );
          }),
          (a.setConnectedSourcesUGCOptOutTimestamp = function (t, n) {
            var e;
            this.$9(
              t,
              ((e = {}),
              (e.ads_cs_ugc_opt_out_timestamp = r("immutable").Map(n)),
              e),
            );
          }),
          (a.setDestinationOptimizationOptOutTimestamp = function (t, n) {
            var e,
              o =
                ((e = {}),
                (e.ads_destination_optimization_opt_out_timestamp =
                  r("immutable").Map(n)),
                e);
            this.$9(t, o);
          }),
          (a.setAdaptiveGeoExclusionBannerSeen = function (t, n) {
            var e,
              o =
                ((e = {}),
                (e.adaptive_geo_excl_banner_seen_ts = r("immutable").Map(n)),
                e);
            this.$9(t, o);
          }),
          (a.setConnectedSourcesDynamicSEOptOutTimestamp = function (t, n) {
            var e,
              o =
                ((e = {}),
                (e.ads_cs_dynamic_se_opt_out_timestamp = r("immutable").Map(n)),
                e);
            this.$9(t, o);
          }),
          (a.setTextVariationsStickyOptOut = function (t) {
            var e,
              n =
                ((e = {}),
                (e.text_variations_sticky_opt_in_status = "DEFAULT_OFF"),
                e);
            this.$9(t, n);
          }),
          (a.setUrlPrefillRemovalTimestamp = function (t, n) {
            var e,
              r = ((e = {}), (e.url_prefill_removal_timestamp = n), e);
            this.$9(t, r);
          }),
          (a.setOnsiteDestinationOptimizationOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.onsite_destination_optimization_opt_in = n), e);
            this.$9(t, r);
          }),
          (a.setBlendedAdsCreationDefaultingOptInStatus = function (t, n) {
            var e,
              r =
                ((e = {}),
                (e.blended_ads_creation_defaulting_opt_in_status = n),
                e);
            this.$9(t, r);
          }),
          (a.setUserPreferenceForPublishMessageOnEditorClose = function (t, n) {
            var e = {};
            ((e.should_not_show_publish_message_on_editor_close = n),
              this.$9(t, e));
          }),
          (a.setUserPreferenceForCBOCampaignToggleOffConfirmationMessage =
            function (t, n) {
              var e = {};
              ((e.should_not_show_cbo_campaign_toggle_off_confirmation_message =
                n),
                this.$9(t, e));
            }),
          (a.setUserPreferenceForCBOMidflightEducationMessages = function (
            t,
            n,
          ) {
            var e;
            this.$9(
              t,
              ((e = {}),
              (e.muted_cbo_midflight_education_messages = n.toJS()),
              e),
            );
          }),
          (a.setIsSERemovalGuidanceCardDismissed = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.is_se_removal_guidance_dismissed = n), e));
          }),
          (a.setIsNegativeKeywordsDismissed = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.is_negative_keywords_dismissed = n), e));
          }),
          (a.setAPlusCOptOutFriction = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.aplusc_opt_out_friction = n), e));
          }),
          (a.setFeedbackSurveys = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.feedback_surveys = n), e));
          }),
          (a.setPcauCatalogOptoutSurveyImpressions = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.pcau_cat_optout_survey_impr = n), e));
          }),
          (a.incrementPcauCatalogOptoutSurveyImpressions = function (t) {
            var e = this,
              n = o("AdsGraphAPI")
                .get(i.id)
                .object("ads_user_settings", t)
                .get({ fields: ["pcau_cat_optout_survey_impr"] });
            r("promiseDone")(n, function (n) {
              var r,
                o = (r = n.pcau_cat_optout_survey_impr) != null ? r : 0;
              e.setPcauCatalogOptoutSurveyImpressions(t, o + 1);
            });
          }),
          (a.setPcauCatalogOptoutSurveyResponseTimestamp = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.pcau_cat_optout_survey_resp_ts = n), e));
          }),
          (a.setPeAiRelevancyOptOutTimestamp = function (t, n) {
            var e,
              r = this,
              a = ((e = {}), (e.pe_ai_relevancy_opt_out_ts = n), e),
              i = c();
            if (i === "new") {
              var l = this.$13(t, n);
              this.$9(t, a, function (e) {
                return r.$2.settle(t, l, e);
              });
              return;
            }
            var s = null;
            (i === "shadow" &&
              o(
                "AdsUserSettingsProductsCooldownShadowLogger",
              ).runProductsCooldownShadow("pe_ts_post", function () {
                var e = r.$13(t, n);
                s = function (a) {
                  return o(
                    "AdsUserSettingsProductsCooldownShadowLogger",
                  ).runProductsCooldownShadow("pe_ts_post", function () {
                    return r.$2.settle(t, e, a);
                  });
                };
              }),
              this.$1.set(t, n),
              this.$9(t, a, s));
          }),
          (a.$13 = function (t, n) {
            return this.$2.record(t, new Map([[u, n]]), new Set([u]));
          }),
          (a.setPeShowProductsSurveyImpressions = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.pe_show_products_survey_impr = n), e));
          }),
          (a.incrementPeShowProductsSurveyImpressions = function (t) {
            var e = this,
              n = o("AdsGraphAPI")
                .get(i.id)
                .object("ads_user_settings", t)
                .get({ fields: ["pe_show_products_survey_impr"] });
            r("promiseDone")(n, function (n) {
              var r,
                o = (r = n.pe_show_products_survey_impr) != null ? r : 0;
              e.setPeShowProductsSurveyImpressions(t, o + 1);
            });
          }),
          (a.setPeShowProductsSurveyResponseTimestamp = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.pe_show_products_survey_resp_ts = n), e));
          }),
          (a.setCatalogTemplatesSurveyImpressions = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.catalog_templates_survey_impr = n), e));
          }),
          (a.incrementCatalogTemplatesSurveyImpressions = function (t) {
            var e = this,
              n = o("AdsGraphAPI")
                .get(i.id)
                .object("ads_user_settings", t)
                .get({ fields: ["catalog_templates_survey_impr"] });
            r("promiseDone")(n, function (n) {
              var r,
                o = (r = n.catalog_templates_survey_impr) != null ? r : 0;
              e.setCatalogTemplatesSurveyImpressions(t, o + 1);
            });
          }),
          (a.setCatalogTemplatesSurveyResponseTimestamp = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.catalog_templates_survey_resp_ts = n), e));
          }),
          (a.setCatalogTemplatesSurveyLastImpressionTimestamp = function (
            t,
            n,
          ) {
            var e;
            this.$9(
              t,
              ((e = {}), (e.catalog_templates_survey_last_impr_ts = n), e),
            );
          }),
          (a.recordSEOptOutSurveyImpression = function (t, n) {
            var e,
              a = this;
            this.$9(t, ((e = {}), (e.se_optout_survey_last_impr_ts = n), e));
            var l = o("AdsGraphAPI")
              .get(i.id)
              .object("ads_user_settings", t)
              .get({ fields: ["se_optout_survey_impr"] });
            r("promiseDone")(l, function (e) {
              var n,
                r,
                o = (n = e.se_optout_survey_impr) != null ? n : 0;
              a.$9(t, ((r = {}), (r.se_optout_survey_impr = o + 1), r));
            });
          }),
          (a.setSEOptOutSurveyResponseTimestamp = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.se_optout_survey_resp_ts = n), e));
          }),
          (a.setGenAIAlphaTestStatus = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.gen_ai_alpha_test_status = n), e));
          }),
          (a.setTotalCouponUpsellDismissals = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.total_coupon_upsell_dismissals = n), e));
          }),
          (a.setTotalCouponSydDismissals = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.total_coupon_syd_dismissals = n), e));
          }),
          (a.setExportFormatDefault = function (t, n, r, o) {
            var e;
            this.$9(
              t,
              ((e = {}),
              (e.export_format_default = n),
              (e.should_export_filter_empty_cols = o),
              (e.should_export_rows_without_unsupported_feature = r),
              e),
            );
          }),
          (a.setCreativeFeatureDefaultConfig = function (t, n) {
            var e,
              o,
              a,
              i,
              l = this,
              s = babelHelpers.extends({}, n, {
                aplusc_personalized_recommendation:
                  n.aplusc_personalized_recommendation != null
                    ? r("immutable").Map(
                        n.aplusc_personalized_recommendation.map(
                          function (e, t) {
                            return [e.key, e.value];
                          },
                        ),
                      )
                    : void 0,
                aplusc_sticky_opt_in_status:
                  n.aplusc_sticky_opt_in_status != null
                    ? r("immutable").Map(
                        n.aplusc_sticky_opt_in_status.map(function (e, t) {
                          return [e.key, e.value];
                        }),
                      )
                    : void 0,
                aplusc_sticky_opt_in_status_v2:
                  n.aplusc_sticky_opt_in_status_v2 != null
                    ? r("immutable").Map(
                        n.aplusc_sticky_opt_in_status_v2.map(function (e, t) {
                          return [e.key, e.value];
                        }),
                      )
                    : void 0,
              }),
              u =
                ((i = {}),
                (i.creative_feature_default_config = {
                  autoflow_duplication_modal: s.autoflow_duplication_modal,
                  aplusc_personalized_recommendation:
                    (e = s.aplusc_personalized_recommendation) != null
                      ? e
                      : void 0,
                  aplusc_sticky_opt_in_status:
                    (o = s.aplusc_sticky_opt_in_status) != null ? o : void 0,
                  aplusc_sticky_opt_in_status_v2:
                    (a = s.aplusc_sticky_opt_in_status_v2) != null ? a : void 0,
                }),
                i),
              c = this.$14(t, n.aplusc_sticky_opt_in_status_v2);
            this.$9(t, u, function (e) {
              e || l.$15(t, c);
            });
          }),
          (a.setMusicOnReelsOptIn = function (t, n, r) {
            var e,
              o,
              a =
                ((o = {}),
                (o.music_on_reels_opt_in =
                  ((e = {}), (e.carousel = n), (e.single_image = r), e)),
                o);
            this.$9(t, a);
          }),
          (a.setPreviouslySeenRecommendations = function (t, n) {
            var e;
            this.$9(
              t,
              ((e = {}), (e.previously_seen_recommendations = n.toJS()), e),
            );
          }),
          (a.setIsAdsAIConsented = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.is_ads_ai_consented = n), e));
          }),
          (a.setIsCBODefaultOn = function (t, n) {
            var e;
            (r("vulture")("jCbCkzWAi6VZ1rUUWKe1VFjgPks="),
              this.$9(t, ((e = {}), (e.is_cbo_default_on = n), e)));
          }),
          (a.setSelectedAccountID = function (t, n) {
            var e = {};
            ((e.selected_ad_account_id = "act_" + n), this.$9(t, e));
          }),
          (a.setSelectedStatRange = function (t, n, o, a, i, l) {
            var e = {},
              s = {
                range_type: r("AdsReportDatePresetTypeToPERangeType").get(n),
              };
            (o &&
              ((s.start = r("DateTime")
                .fromISOString(o.start, l)
                .getParallel(l)
                .startOfDay().instant),
              (s.end = r("DateTime")
                .fromISOString(o.end, l)
                .getParallel(l)
                .startOfDay().instant)),
              (e.selected_stat_range = s),
              a
                ? (e.selected_comparison_timerange = {
                    range_type: i,
                    start: r("DateTime")
                      .fromISOString(a.start, l)
                      .getParallel(l)
                      .startOfDay().instant,
                    end: r("DateTime")
                      .fromISOString(a.end, l)
                      .getParallel(l)
                      .startOfDay().instant,
                  })
                : (e.selected_comparison_timerange = { range_type: "NONE" }),
              this.$9(t, e));
          }),
          (a.setSelectedMetricsCIC = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.selected_metrics_cic = n), e));
          }),
          (a.setSelectedMetricCIC = function (t, n) {
            var e;
            this.$9(t, ((e = {}), (e.selected_metric_cic = n), e));
          }),
          (a.setGenAIAutoSelectOptInStatus = function (t, n) {
            var e,
              r = ((e = {}), (e.gen_ai_auto_select_opt_in_status = n), e);
            this.$9(t, r);
          }),
          (a.$16 = function (t, n) {
            var e = this,
              r = c();
            if (r === "new") return this.$17(t, n);
            var a = r === "shadow" && this.$1.has(t),
              i = this.$18(t, n);
            return (
              r === "shadow" &&
                o(
                  "AdsUserSettingsProductsCooldownShadowLogger",
                ).runProductsCooldownShadow("pe_ts_reload", function () {
                  var r = new Map();
                  (e.$2.writtenStamps(t).forEach(function (e, t) {
                    return r.set(t, e != null && e > 0 ? e : null);
                  }),
                    o(
                      "AdsUserSettingsProductsCooldownShadowLogger",
                    ).logProductsCooldownShadowDelta(
                      "pe_ts_reload",
                      m(i),
                      m(e.$17(t, n)),
                      r,
                      a || r.size > 0,
                    ));
                }),
              i
            );
          }),
          (a.$17 = function (t, n) {
            var e = d(n),
              r = this.$2.resolve(t, m(n)).get(u);
            return r == null || r === e ? n : r;
          }),
          (a.$18 = function (t, n) {
            var e = this.$1.get(t);
            if (e == null) return n;
            var o =
              typeof n == "string"
                ? Math.floor(
                    r("DateTime").fromISOString(n, 0).getUnixTimestamp() / 1e3,
                  )
                : Number(n != null ? n : 0);
            return o === e ? (this.$1.delete(t), n) : e;
          }),
          (a.$14 = function (t, n) {
            var e,
              r = new Map();
            if (n == null || n.length === 0) return r;
            var o = (e = this.$3.get(t)) != null ? e : new Map();
            return (
              n.forEach(function (e) {
                var t = e.key,
                  n = e.value;
                (o.set(t, n), r.set(t, n));
              }),
              this.$3.set(t, o),
              r
            );
          }),
          (a.$15 = function (t, n) {
            var e = this.$3.get(t);
            e != null &&
              (n.forEach(function (t, n) {
                e.get(n) === t && e.delete(n);
              }),
              e.size === 0 && this.$3.delete(t));
          }),
          (a.$19 = function (t, n) {
            var e = this.$3.get(t);
            if (e == null || e.size === 0) return n;
            var r = n == null ? void 0 : n.aplusc_sticky_opt_in_status_v2,
              o = Array.isArray(r) ? r : [],
              a = new Map(
                o.map(function (e) {
                  return [e.key, e.value];
                }),
              );
            if (
              (e.forEach(function (t, n) {
                var r,
                  o = Number(
                    (r = a.get(n)) == null ? void 0 : r.latest_action_timestamp,
                  );
                o >= Number(t.latest_action_timestamp) && e.delete(n);
              }),
              e.size === 0)
            )
              return (this.$3.delete(t), n);
            var i = o.map(function (t) {
              var n = e.get(t.key);
              return n != null ? babelHelpers.extends({}, t, { value: n }) : t;
            });
            return (
              e.forEach(function (e, t) {
                a.has(t) || i.push({ key: t, value: e });
              }),
              babelHelpers.extends({}, n, { aplusc_sticky_opt_in_status_v2: i })
            );
          }),
          (a.$8 = function (t, n) {
            var e = this;
            r("promiseDone")(this.$20(t, n), function (t) {
              (e.$21(t), e.$22(t));
            });
          }),
          (a.$20 = function (a, l) {
            var t = this,
              s = o("AdsGraphAPI")
                .get(i.id)
                .object("ads_user_settings", a)
                .preloadedBy(
                  r("AdsUserSettingsDataManagerPreloader").preloader,
                  o("AdsMgmtPreloadingUtils").defaultConfig,
                )
                .get({ fields: r("AdsUserSettingsDataFields").fields }),
              u = l[0],
              c = babelHelpers.arrayLikeToArray(l).slice(1);
            return u == null
              ? s
              : s.catch(function (i) {
                  if (
                    o(
                      "AdsAMUIQualityFixesExperiment",
                    ).isAMUIQualityFixesTestArm("t296518881") &&
                    r("justknobx")._("7741")
                  )
                    return new (e || (e = n("Promise")))(function (e) {
                      r("setTimeout")(e, u);
                    }).then(function () {
                      return t.$20(a, c);
                    });
                  throw i;
                });
          }),
          (a.$23 = function (t, n) {
            var e = this,
              r = c();
            return r === "new"
              ? this.$5.resolve(t, n)
              : (r === "shadow" &&
                  o(
                    "AdsUserSettingsProductsCooldownShadowLogger",
                  ).runProductsCooldownShadow("catalog_reload", function () {
                    var r = e.$5.writtenStamps(t);
                    o(
                      "AdsUserSettingsProductsCooldownShadowLogger",
                    ).logProductsCooldownShadowDelta(
                      "catalog_reload",
                      n,
                      e.$5.resolve(t, new Map(n)),
                      r,
                      r.size > 0,
                    );
                  }),
                n);
          }),
          (a.$24 = function (t, n) {
            return p() ? this.$4.resolve(t, n) : n;
          }),
          (a.$25 = function (t, n) {
            var e = this.$7.writtenStamps(t).get("reactive_control_settings");
            return e != null &&
              o("AdsAMUIQualityFixesExperiment").isAMUIQualityFixesTestArm(
                "t302330650",
              ) &&
              r("justknobx")._("9077")
              ? e
              : n;
          }),
          (a.$9 = function (t, n, a, l) {
            var e = this,
              s = o("AdsGraphAPI").get(i.id).object("settings", t).post(n);
            (a != null &&
              r("promiseDone")(
                s,
                function () {
                  return a(!0);
                },
                function () {
                  return a(!1);
                },
              ),
              l != null &&
                r("promiseDone")(
                  s,
                  function () {
                    return l(!0);
                  },
                  function () {
                    return l(!1);
                  },
                ),
              s.finally(function () {
                return e.load(t);
              }));
          }),
          (a.$11 = function (t, n) {
            var e,
              r = String(t),
              o =
                (e = this.$6.get(r)) != null
                  ? e
                  : { expected: new Map(), failed: !1, inFlight: 0 };
            return (
              this.$6.set(r, o),
              o.inFlight++,
              n.forEach(function (e) {
                return o.expected.set(h(e.target), e);
              }),
              function (e) {
                (o.inFlight--, e || (o.failed = !0));
              }
            );
          }),
          (a.$10 = function (t, n, r) {
            var e = {};
            ((e[r] = {
              fields: n.getFields(),
              field_separator: n.getFieldSeparator(),
              list_separator: n.getListSeparator(),
            }),
              this.$9(t, e));
          }),
          (a.$26 = function (t) {
            var e = [];
            return (
              t &&
                t.forEach(function (t) {
                  return e.push(t.id);
                }),
              e
            );
          }),
          (a.$27 = function (t) {
            return r("immutable").Map({
              fields: r("immutable").List(t.fields),
              field_separator: t.field_separator,
              list_separator: t.list_separator,
            });
          }),
          (a.$28 = function (t) {
            return { carousel: t[0].value, single_image: t[1].value };
          }),
          (a.$29 = function (t) {
            var e = new Map();
            return (
              t &&
                t.forEach(function (t) {
                  e.set(t.key, t.value);
                }),
              e
            );
          }),
          (a.$30 = function (t) {
            var e = new Map();
            return (
              t &&
                t.forEach(function (t) {
                  e.set(t.key, t.value);
                }),
              e
            );
          }),
          (a.$31 = function (t) {
            var e = new Map();
            return (
              t &&
                t.forEach(function (t) {
                  e.set(t.key, t.value);
                }),
              e
            );
          }),
          (a.$32 = function (t) {
            return r("immutable").Set(t);
          }),
          (a.$22 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsUserSettingsDataManager.#dispatchAdsPageSelectorInitDataAction.response",
            );
            var e = null,
              n = null;
            t.selected_page &&
              ((e = t.selected_page.id),
              (n = t.selected_page.business
                ? t.selected_page.business.id
                : o("BusinessAssetGrouping.brands").NULL_BIZ_ID));
            var a = {
                pageID: e,
                businessID: n,
                section: t.selected_page_section,
              },
              l = this.$26(t.bookmarked_pages);
            r("AdsPageSelectorInitDataAction").dispatch(
              {
                bookmarkedPageIDs: l,
                pageID: a.pageID,
                businessID: a.businessID,
                section: a.section,
              },
              {
                line: "2325",
                module: "AdsUserSettingsDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (a.$21 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsUserSettingsDataManager.#dispatchAdsUserSettingsUpdateDataAction.response",
            );
            var e = {};
            r("observeRuntimeType")(
              e,
              "AdsUserSettingsDataManager.#dispatchAdsUserSettingsUpdateDataAction.settings",
            );
            var n = t.id;
            ((e.default_creation_mode = t.default_creation_mode),
              (e.export_format_default = t.export_format_default),
              (e.should_export_filter_empty_cols =
                t.should_export_filter_empty_cols),
              (e.should_export_rows_without_unsupported_feature =
                t.should_export_rows_without_unsupported_feature),
              (e.focus_mode_default = t.focus_mode_default),
              (e.selected_page = r("immutable").Map(t.selected_page)),
              (e.selected_page_section = t.selected_page_section),
              (e.last_used_post_format = t.last_used_post_format),
              (e.last_used_regulated_category = t.last_used_regulated_category),
              (e.bookmarked_pages = r("immutable").List(t.bookmarked_pages)),
              (e.saon_migr_l1_seen_status = t.saon_migr_l1_seen_status),
              (e.text_suggestions_visibility = t.text_suggestions_visibility),
              (e.sa_off_conv_loc_seen = t.sa_off_conv_loc_seen),
              (e.saoff_published_l2_conv_loc_seen =
                t.saoff_published_l2_conv_loc_seen),
              t.adgroup_name_template &&
                (e.adgroup_name_template = this.$27(t.adgroup_name_template)),
              t.campaign_name_template &&
                (e.campaign_name_template = this.$27(t.campaign_name_template)),
              t.campaign_group_name_template &&
                (e.campaign_group_name_template = this.$27(
                  t.campaign_group_name_template,
                )),
              (e.onboarding_config = t.onboarding_config),
              (e.should_not_show_publish_message_on_editor_close =
                !!t.should_not_show_publish_message_on_editor_close),
              (e.should_not_show_cbo_campaign_toggle_off_confirmation_message =
                !!t.should_not_show_cbo_campaign_toggle_off_confirmation_message),
              (e.should_not_show_auto_bid_ud_frequent_status_change_dialog =
                !!t.should_not_show_auto_bid_ud_frequent_status_change_dialog),
              (e.muted_cbo_midflight_education_messages = this.$32(
                t.muted_cbo_midflight_education_messages,
              )),
              (e.previously_seen_recommendations = this.$32(
                t.previously_seen_recommendations,
              )),
              (e.syd_campaign_trends_metric = t.syd_campaign_trends_metric),
              t.music_on_reels_opt_in &&
                (e.music_on_reels_opt_in = this.$28(t.music_on_reels_opt_in)),
              (e.autoflow_lite_opt_in_status = t.autoflow_lite_opt_in_status),
              (e.aplusc_ai_agent_opt_in_status =
                t.aplusc_ai_agent_opt_in_status),
              (e.aplusc_epa_opt_in_status = t.aplusc_epa_opt_in_status),
              (e.aplusc_carousel_cda_opt_in_status =
                t.aplusc_carousel_cda_opt_in_status),
              (e.aplusc_carousel_inline_comment_opt_in_status =
                t.aplusc_carousel_inline_comment_opt_in_status),
              (e.aplusc_da_opt_in_status = t.aplusc_da_opt_in_status),
              (e.pac_relaxation_opt_in_status = t.pac_relaxation_opt_in_status),
              (e.creative_flex_opt_in_status = t.creative_flex_opt_in_status),
              (e.creative_flex_opt_out_count = t.creative_flex_opt_out_count),
              (e.da_creative_flex_opt_in_status =
                t.da_creative_flex_opt_in_status),
              (e.push_model_opt_in_status = t.push_model_opt_in_status),
              (e.maiba_r23_e2e_odax_default_mode =
                t.maiba_r23_e2e_odax_default_mode),
              (e.sticky_setting_after_default_on =
                t.sticky_setting_after_default_on),
              (e.show_original_videos_opt_in = t.show_original_videos_opt_in),
              (e.carousel_to_video_opt_in_status =
                t.carousel_to_video_opt_in_status),
              (e.product_extensions_opt_in = t.product_extensions_opt_in),
              (e.static_ad_product_extensions_opt_in =
                t.static_ad_product_extensions_opt_in),
              (e.image_expansion_opt_in_status =
                t.image_expansion_opt_in_status),
              (e.metadata_brand_kit_opt_in_status =
                t.metadata_brand_kit_opt_in_status),
              (e.metadata_brand_kit_last_opt_out_timestamp =
                t.metadata_brand_kit_last_opt_out_timestamp),
              (e.reactive_control_settings = this.$25(
                n,
                t.reactive_control_settings,
              )),
              (e.image_background_generation_opt_in_status =
                t.image_background_generation_opt_in_status),
              (e.video_to_image_opt_in_status = t.video_to_image_opt_in_status),
              (e.image_brightness_and_contrast_opt_in_status =
                t.image_brightness_and_contrast_opt_in_status),
              (e.add_overlays_opt_in_status = t.add_overlays_opt_in_status),
              (e.da_add_overlays_opt_in_status =
                t.da_add_overlays_opt_in_status),
              (e.da_adapt_images_opt_in_status =
                t.da_adapt_images_opt_in_status),
              (e.text_translation_opt_in_status =
                t.text_translation_opt_in_status),
              (e.image_text_translation_opt_in_status =
                t.image_text_translation_opt_in_status),
              (e.voiceover_trans_opt_in_status =
                t.voiceover_trans_opt_in_status),
              (e.replace_media_text_opt_in_status =
                t.replace_media_text_opt_in_status),
              (e.da_hide_price_opt_in_status = t.da_hide_price_opt_in_status),
              (e.show_summary_opt_in_status = t.show_summary_opt_in_status),
              (e.app_details_data_opt_in_status =
                t.app_details_data_opt_in_status),
              (e.dco_to_mmu_opt_out_status = t.dco_to_mmu_opt_out_status),
              (e.ff_to_mmu_opt_out_status = t.ff_to_mmu_opt_out_status),
              (e.multi_media_opt_out_status = t.multi_media_opt_out_status),
              (e.website_media_opt_in_status = t.website_media_opt_in_status),
              (e.website_media_opt_out_ts = t.website_media_opt_out_ts),
              (e.create_cta_sticker_opt_in_status =
                t.create_cta_sticker_opt_in_status),
              (e.website_reviews_data_opt_in_status =
                t.website_reviews_data_opt_in_status),
              (e.website_selling_points_data_opt_in_status =
                t.website_selling_points_data_opt_in_status),
              (e.placement_group_square_opt_in_status =
                t.placement_group_square_opt_in_status),
              (e.placement_group_vertical_opt_in_status =
                t.placement_group_vertical_opt_in_status),
              (e.enhance_cta_text_extraction_opt_in_status =
                t.enhance_cta_text_extraction_opt_in_status),
              (e.text_optimizations_text_extraction_opt_in_status =
                t.text_optimizations_text_extraction_opt_in_status),
              (e.image_templates_text_extraction_opt_in_status =
                t.image_templates_text_extraction_opt_in_status),
              (e.connected_sources_catalog_opt_in_status =
                t.connected_sources_catalog_opt_in_status),
              (e.ads_cs_sitelinks_opt_in_status =
                t.ads_cs_sitelinks_opt_in_status),
              (e.ads_cs_dynamic_se_opt_in_status =
                t.ads_cs_dynamic_se_opt_in_status),
              (e.text_variations_sticky_opt_in_status =
                t.text_variations_sticky_opt_in_status),
              (e.onsite_destination_optimization_opt_in =
                t.onsite_destination_optimization_opt_in),
              (e.blended_ads_creation_defaulting_opt_in_status =
                t.blended_ads_creation_defaulting_opt_in_status),
              (e.blended_ads_creation_defaulting_opt_out_campaign_group_ids =
                t.blended_ads_creation_defaulting_opt_out_campaign_group_ids),
              (e.is_ads_ai_consented = !!t.is_ads_ai_consented),
              (e.is_cbo_default_on = !!t.is_cbo_default_on),
              (e.is_se_removal_guidance_dismissed =
                t.is_se_removal_guidance_dismissed),
              (e.is_negative_keywords_dismissed =
                t.is_negative_keywords_dismissed),
              (e.a_plus_c_survey_seen = t.a_plus_c_survey_seen),
              (e.aplusc_opt_out_friction = t.aplusc_opt_out_friction),
              (e.feedback_surveys = t.feedback_surveys),
              (e.pcau_cat_optout_survey_impr = t.pcau_cat_optout_survey_impr),
              (e.pcau_cat_optout_survey_resp_ts =
                t.pcau_cat_optout_survey_resp_ts),
              (e.pe_ai_relevancy_opt_out_ts = this.$16(
                n,
                t.pe_ai_relevancy_opt_out_ts,
              )),
              (e.pe_show_products_survey_impr = t.pe_show_products_survey_impr),
              (e.pe_show_products_survey_resp_ts =
                t.pe_show_products_survey_resp_ts),
              (e.catalog_templates_survey_impr =
                t.catalog_templates_survey_impr),
              (e.catalog_templates_survey_resp_ts =
                t.catalog_templates_survey_resp_ts),
              (e.catalog_templates_survey_last_impr_ts =
                t.catalog_templates_survey_last_impr_ts),
              (e.se_optout_survey_impr = t.se_optout_survey_impr),
              (e.se_optout_survey_last_impr_ts =
                t.se_optout_survey_last_impr_ts),
              (e.se_optout_survey_resp_ts = t.se_optout_survey_resp_ts),
              (e.aplusc_enhance_cta_opt_in_status =
                t.aplusc_enhance_cta_opt_in_status),
              (e.aplusc_videofilter_opt_in_status =
                t.aplusc_videofilter_opt_in_status),
              (e.aplusc_videouncrop_opt_in_status =
                t.aplusc_videouncrop_opt_in_status),
              (e.aplusc_local_store_extension_opt_in_status =
                t.aplusc_local_store_extension_opt_in_status),
              (e.gen_ai_alpha_test_status = t.gen_ai_alpha_test_status),
              (e.url_prefill_removal_timestamp =
                t.url_prefill_removal_timestamp),
              (e.ads_cs_catalog_opt_out_timestamp = this.$23(
                n,
                this.$29(t.ads_cs_catalog_opt_out_timestamp),
              )),
              (e.ads_cs_sitelinks_opt_out_timestamp = this.$24(
                n,
                this.$30(t.ads_cs_sitelinks_opt_out_timestamp),
              )),
              (e.ads_cs_ugc_opt_out_timestamp = this.$30(
                t.ads_cs_ugc_opt_out_timestamp,
              )),
              (e.ads_destination_optimization_opt_out_timestamp = this.$29(
                t.ads_destination_optimization_opt_out_timestamp,
              )),
              (e.adaptive_geo_excl_banner_seen_ts = this.$29(
                t.adaptive_geo_excl_banner_seen_ts,
              )),
              (e.ads_cs_dynamic_se_opt_out_timestamp = this.$31(
                t.ads_cs_dynamic_se_opt_out_timestamp,
              )),
              (e.total_coupon_upsell_dismissals =
                t.total_coupon_upsell_dismissals),
              (e.total_coupon_syd_dismissals = t.total_coupon_syd_dismissals),
              (e.creative_feature_default_config = this.$19(
                n,
                t.creative_feature_default_config,
              )),
              (e.selected_metrics_cic = t.selected_metrics_cic),
              (e.selected_metric_cic = t.selected_metric_cic),
              (e.gen_ai_auto_select_opt_in_status =
                t.gen_ai_auto_select_opt_in_status));
            var o = r("AdsAPIUserSettingsRecord")(e);
            r("AdsUserSettingsUpdateDataAction").dispatch(
              { userSettingsID: n, settings: o },
              {
                line: "2807",
                module: "AdsUserSettingsDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          t
        );
      })(),
      b = new C();
    l.default = b;
  },
  98,
);
