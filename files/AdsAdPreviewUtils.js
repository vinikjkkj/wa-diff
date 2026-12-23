__d(
  "AdsAdPreviewUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdCampaignDestination",
    "AdImageSpecs",
    "AdPreview.react",
    "AdsAPIAdgroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAdgroupMessageMarketingButtonBlockerUtils",
    "AdsAdgroupMessageMarketingValidationUtils",
    "AdsAdgroupTypeUtils",
    "AdsAdgroupUtils",
    "AdsAppUtils",
    "AdsArLinkUtils",
    "AdsAssetFeedUtils",
    "AdsAutomaticFlowUtils",
    "AdsCallToActionTypesUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsCanvasAdUtils",
    "AdsChildAttachmentsUtils",
    "AdsCollectionsAdUtils",
    "AdsDLOConstantUtils",
    "AdsDynamicAdsFormatUtils",
    "AdsDynamicAdsUtils",
    "AdsError",
    "AdsGetTextWidth",
    "AdsInstagramSearchAdsUtils",
    "AdsInstagramSearchGridAdPreviewUtils",
    "AdsInstreamCapabilityUtils",
    "AdsInstreamVideoErrorUtils",
    "AdsInstreamVideoLengthUtil",
    "AdsLanguageDialectConverter",
    "AdsLocalAwarenessUtils",
    "AdsMessengerDynamicAdsUtils",
    "AdsMessengerMarketingMessagesCatalogPreviewUtils",
    "AdsMessengerVisualEditorCustomerActionType",
    "AdsPWMRead",
    "AdsPageLikeUtils",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementAssetPluginUtils",
    "AdsPlacementAssetUtils",
    "AdsPlacementPluginList",
    "AdsPreviewsPlugins",
    "AdsPromotedObjectTypes",
    "AdsSphericalPhotoErrorUtils",
    "AdsThreadsCarouselVideoStoreUtils",
    "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
    "AdsUEditorMessagingDestinationUtils",
    "AdsUEditorUnifiedCreationAwarenessUtils",
    "AdsWebsiteAdUtils",
    "AdsWhatsappDynamicAdsUtils",
    "MessageMarketingIntegrityValidationCallsites",
    "ODS",
    "WAMOLabelStrings",
    "WAMOStatusAdsManagerUtils",
    "WAMOStatusExpansionGatingUtils",
    "WAMOStatusMediaValidationUtils",
    "ads-lib-urllib",
    "adsGetCarouselCardFormatsForPreviewFormat",
    "adsGetMediaFormatByAssetGroup",
    "adsInteractivePollHasFbFeedVideoPollSpec",
    "adsPreviewGetPositionFromFormat",
    "getMessageMarketingIntegrityValidationResults",
    "gkx",
    "immutable",
    "isEmpty",
    "isTruthy",
    "justknobx",
    "observeRuntimeType",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d,
      m,
      p = m || (m = o("react"));
    function _(e, t, n, a, i, l) {
      var s,
        u = [];
      o("AdsDynamicAdsUtils").isDynamicAd(e) &&
        !o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForDPACreation() &&
        u.push(st());
      var c = a == null ? void 0 : a.catalogVertical;
      if (
        (((s = e.creative) == null ? void 0 : s.product_set_id) != null &&
          o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForDPACreation() &&
          c != null &&
          !o(
            "WAMOStatusAdsManagerUtils",
          ).isCatalogVerticalSupportedForDPACreation(c) &&
          u.push(ut()),
        o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) && u.push(at()),
        n != null &&
          !o("AdsUEditorMessagingDestinationUtils").destinationIncludesWhatsApp(
            r("AdCampaignDestination")[n],
          ) &&
          u.push(i === !0 ? ht() : gt()),
        !l && we(e, t))
      ) {
        var d = o("AdsDynamicAdsUtils").isDynamicAd(e);
        if (
          d &&
          (a == null ? void 0 : a.objective) ===
            r("AdsAPIObjectives").OUTCOME_TRAFFIC
        )
          u.push(ft());
        else {
          var m,
            p =
              (m = a == null ? void 0 : a.conversionLocations) != null
                ? m
                : a == null
                  ? void 0
                  : a.promotedObjectType,
            _ = !(
              d ||
              ((a == null ? void 0 : a.objective) ===
                r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
                (p === r("AdsPromotedObjectTypes").WEBSITE ||
                  p === r("AdsPromotedObjectTypes").PIXEL))
            );
          u.push(pt(_));
        }
      }
      return u;
    }
    function f(e, t, n, a, i, l, s, u, c, d) {
      var m,
        p = [];
      if (!o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForWAMOStatus())
        return p;
      d != null &&
        p.push(
          r("AdsError").createError(
            2016099,
            d,
            r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
          ),
        );
      var f = o(
        "AdsUEditorUnifiedCreationAwarenessUtils",
      ).getSelectedMessagingType(t);
      (o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, n) &&
        p.push(Ze(i)),
        Ne(e) &&
          (o(
            "WAMOStatusExpansionGatingUtils",
          ).isAdAccountEligibleForCarouselExpansion()
            ? Me(e) && p.push(ot())
            : p.push(nt())),
        o(
          "AdsAPIAdgroupRecordUtils",
        ).isExistingPostMultiPhotoAdsOrPublishedStatus(e) &&
          !o(
            "WAMOStatusExpansionGatingUtils",
          ).isAdAccountEligibleForCarouselExpansion() &&
          p.push(rt()),
        o("AdsAPIAdgroupRecordUtils").isFlexibleFormatAdOrCreativeAssetGroup(
          e,
        ) && p.push(it()));
      var h =
          (m = u == null ? void 0 : u.conversionLocations) != null
            ? m
            : u == null
              ? void 0
              : u.promotedObjectType,
        y =
          h === r("AdsPromotedObjectTypes").MOBILE_APP &&
          r("AdsAppUtils").isAppEngagementObjective(
            u == null ? void 0 : u.objective,
            h,
          ) &&
          !o("AdsDynamicAdsUtils").isDynamicAd(e) &&
          o("AdsCanvasAdUtils").isCanvasAd(e) &&
          r("gkx")("25014");
      return (
        o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForCTWEBExpansion() &&
          p.push.apply(p, _(e, t, f, u, c, y)),
        y && p.push(_t()),
        Ae(e) && p.push(ct()),
        o("AdsAutomaticFlowUtils").isStaticSingleImageOrVideoFormat(e) &&
          p.push.apply(p, g(e, a, l, s, u)),
        o("AdsAdgroupUtils").isPartnershipAd(e) &&
          !o(
            "WAMOStatusAdsManagerUtils",
          ).isAdAccountEligibleForPartnershipAdsExpansion() &&
          p.push(mt()),
        p
      );
    }
    function g(e, t, n, r, a) {
      var i = We(e);
      return i === "video" &&
        !o(
          "WAMOStatusMediaValidationUtils",
        ).isSingleVideoValidForStatusFromPlacementAssetSpec(r)
        ? [
            o(
              "WAMOStatusExpansionGatingUtils",
            ).isAdAccountEligibleForLPVExpansion()
              ? tt()
              : et(),
          ]
        : i === "image" && !Oe(n, t, a)
          ? [dt()]
          : [];
    }
    function h(t, n, a, i, l, s, u) {
      var c = [],
        d = null,
        m = o(
          "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
        ).isAdAccountEligibleForMessageMarketingLiquidity(),
        p =
          l != null &&
          o(
            "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
          ).isAdAccountEligibleForMessengerMarketingLiquidity(),
        _ = m ? n : null,
        f = m ? a : null,
        g = m ? i : null,
        h = p ? l : null;
      if (
        ((g != null || _ != null || h != null) &&
          (d = o(
            "getMessageMarketingIntegrityValidationResults",
          ).getMessageMarketingIntegrityHighestPriorityValidationResult({
            callsite: r("MessageMarketingIntegrityValidationCallsites")
              .AdgroupRHRIntegrityError,
            adgroupIntegrityData: _,
            adgroupWABAIntegrityData: g,
            messengerPageIntegrityData: h,
          })),
        f != null && d === null)
      ) {
        var y, C;
        ((d = o(
          "getMessageMarketingIntegrityValidationResults",
        ).getMessageMarketingIntegrityHighestPriorityValidationResult({
          callsite: r("MessageMarketingIntegrityValidationCallsites")
            .AdgroupRHRIntegrityError,
          adgroupIntegrityData: f,
        })),
          (d =
            ((y = d) == null ? void 0 : y.errorEnum) ===
              o("getMessageMarketingIntegrityValidationResults")
                .MessageMarketingIntegrityErrorEnum.TEMPLATE_PAUSED ||
            ((C = d) == null ? void 0 : C.errorEnum) ===
              o("getMessageMarketingIntegrityValidationResults")
                .MessageMarketingIntegrityErrorEnum.TEMPLATE_DISABLED
              ? d
              : null));
      }
      var b = s;
      return (
        b == null &&
          (o("AdsDynamicAdsUtils").isDynamicAd(t)
            ? (b = o(
                "AdsAdgroupMessageMarketingValidationUtils",
              ).validateDynamicProductMessage({ adgroup: t }, !0))
            : o("AdsChildAttachmentsUtils").isCarouselAd(t)
              ? (b = o(
                  "AdsAdgroupMessageMarketingValidationUtils",
                ).validateCarouselFormatMessage({ adgroup: t }, !0))
              : (b = o(
                  "AdsAdgroupMessageMarketingValidationUtils",
                ).validateSingleMediaFormatMessage({ adgroup: t }, !0))),
        (b = [].concat(b != null ? b : [], u != null ? u : [])),
        d != null && d.error.level === r("AdsError").Level.WARN
          ? c.push(d.error)
          : (e || (e = r("isEmpty")))(b)
            ? d != null && c.push(d.error)
            : c.push(b[0]),
        c
      );
    }
    function y(e, t, n, r) {
      return h(
        e,
        t,
        n,
        r,
        null,
        null,
        o(
          "AdsAdgroupMessageMarketingButtonBlockerUtils",
        ).getMarketingMessageButtonBlockerErrors(e),
      );
    }
    function C(e, t) {
      if (
        !o(
          "AdsUEditorAdgroupMessageMarketingLiquidityUtils",
        ).isAdAccountEligibleForMessengerMarketingLiquidity()
      )
        return [];
      var n = o(
        "AdsMessengerMarketingMessagesCatalogPreviewUtils",
      ).getMessengerMarketingMessagesCatalogUnsupportedErrors(e, t);
      return (o("AdsAdgroupUtils").isPartnershipAd(e) && n.push(lt()), n);
    }
    function b(e, t, n, o, a, i) {
      var l,
        s = [];
      if (
        ye(e, {
          format: n,
          hasIGArEffect:
            (l = i == null ? void 0 : i.effectSupportsIG) != null ? l : !1,
        })
      )
        s.push(Ze(o));
      else if (Qe(t, n, "video")) {
        if (n === "INSTAGRAM_REELS") return s;
        s.push(Ct(2238167, a));
      } else
        Xe(e) &&
          s.push(
            new (r("AdsError"))(
              1443431,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
            ),
          );
      return s;
    }
    function v(e, t, n, o, a, i, l) {
      var s,
        c = [];
      return (
        $e(e, o, (s = l == null ? void 0 : l.effectSupportsFB) != null ? s : !1)
          ? Xe(e) &&
            c.push(
              new (r("AdsError"))(
                1443426,
                u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {}),
              ),
            )
          : c.push(Ze(a)),
        c
      );
    }
    function S(e, t, n, a, i, l, s, c) {
      var d = [],
        m =
          a === "INSTREAM_VIDEO_DESKTOP"
            ? n === r("AdsAPIObjectives").VIDEO_VIEWS
            : o("AdsInstreamCapabilityUtils").isEligibleForInstreamLongVideoAds(
                !0,
                n,
              );
      return (
        Le(e, a, i, n)
          ? Ee(e, i, c)
            ? Qe(t, a, "video") && d.push(Ct(1699053, s))
            : d.push(
                o("AdsInstreamVideoErrorUtils").getWrongLengthError(
                  r("AdsError").Level.WARN,
                  m,
                  l,
                ),
              )
          : d.push(
              r("AdsError").createError(
                2016145,
                u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {}),
                r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
              ),
            ),
        d
      );
    }
    function R(e) {
      return de(e.adgroup, e.effectiveObjective, e.accountID)
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function L(e) {
      var t, n;
      return me(
        e.adgroup,
        (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsFB) != null
          ? t
          : !0,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function E(e) {
      return pe(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function k(e) {
      return _e(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function I(e) {
      var t;
      return fe(
        e.format,
        e.adgroup,
        e.effectiveObjective,
        e.accountID,
        (t = e.eligibilityInformation) == null
          ? void 0
          : t.isCTXAdvantageCatalogEnabled,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function T(e) {
      return e.assetType ===
        o("AdsPlacementAssetCustomizationTypes")
          .AdsPlacementCustomizationMediaFormatVideo
        ? [yt(e.apiFormatLabel)]
        : ge(e.adgroup, e.previewMedia, e.accountID)
          ? []
          : [Ze(e.apiFormatLabel)];
    }
    function D(e) {
      var t, n, r;
      return he(
        e.adgroup,
        e.accountID,
        {
          format: e.format,
          hasIGArEffect:
            (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsIG) !=
            null
              ? t
              : !0,
        },
        (r = e.eligibilityInformation) == null
          ? void 0
          : r.isCTXAdvantageCatalogEnabled,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function x(e) {
      var t, n;
      if (
        o(
          "AdsInstagramSearchAdsUtils",
        ).shouldEnableIGSearchFeedAdsInReelsChainCreation()
      ) {
        var r,
          a = be(
            e.adgroup,
            e.adgroupRecord,
            e.format,
            (r = e.arEffectInfo) != null ? r : void 0,
            e.apiFormatLabel,
            e.positionNameLabel,
          );
        return a != null ? [a] : [];
      }
      return Ce(e.adgroup, e.accountID, {
        format: e.format,
        hasIGArEffect:
          (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsIG) !=
          null
            ? t
            : !0,
      })
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function $(e) {
      var t, n, r;
      return Ce(
        e.adgroup,
        e.accountID,
        {
          format: e.format,
          hasIGArEffect:
            (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsIG) !=
            null
              ? t
              : !0,
        },
        (r = e.eligibilityInformation) == null
          ? void 0
          : r.isCTXAdvantageCatalogEnabled,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function P(e) {
      var t, n;
      return ve(e.adgroup, e.accountID, {
        format: e.format,
        hasIGArEffect:
          (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsIG) !=
          null
            ? t
            : !0,
      })
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function N(e) {
      var t,
        n,
        o,
        a,
        i = [];
      return (
        Se(
          e.adgroup,
          e.accountID,
          {
            format: e.format,
            hasIGArEffect:
              (t =
                (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsIG) !=
              null
                ? t
                : !1,
          },
          (o =
            (a = e.eligibilityInformation) == null
              ? void 0
              : a.isCTXAdvantageCatalogEnabled) != null
            ? o
            : !1,
        )
          ? e.eligibilityInformation != null &&
            r("adsInteractivePollHasFbFeedVideoPollSpec")(
              e.adgroup,
              e.eligibilityInformation.spec,
            ) &&
            !r("gkx")("21492") &&
            i.push(
              r("AdsError").createError(
                2446286,
                u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {}),
                r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
              ),
            )
          : i.push(Ze(e.apiFormatLabel)),
        i
      );
    }
    function M(e) {
      return o("AdsArLinkUtils").isArAdCreative(e.adgroup)
        ? [Ze(e.apiFormatLabel)]
        : [];
    }
    function w(e) {
      var t = [];
      return (
        e.assetType ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo &&
          !o(
            "AdsInstagramSearchGridAdPreviewUtils",
          ).passSearchGridVideoAdsGK() &&
          t.push(bt()),
        o("AdsArLinkUtils").isArAdCreative(e.adgroup) &&
          t.push(Ze(e.apiFormatLabel)),
        t
      );
    }
    function A(e) {
      var t = [];
      return (
        e.assetType ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo &&
          t.push(yt(e.apiFormatLabel)),
        o("AdsArLinkUtils").isArAdCreative(e.adgroup) &&
          t.push(Ze(e.apiFormatLabel)),
        t
      );
    }
    function F(e) {
      var t;
      return Qe(e.adgroupRecord, e.format, "video") &&
        !((t = e.isThreadsCarouselVideoEnabled) != null
          ? t
          : o(
              "AdsThreadsCarouselVideoStoreUtils",
            ).isThreadsCarouselVideoEnabled())
        ? [
            r("AdsError").createError(
              4588039,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
            ),
          ]
        : [];
    }
    function O(e) {
      var t;
      return b(
        e.adgroup,
        e.adgroupRecord,
        e.format,
        e.apiFormatLabel,
        e.positionNameLabel,
        (t = e.arEffectInfo) != null ? t : void 0,
      );
    }
    function B(e) {
      return Re(e.adgroup, e.format, e.effectiveObjective)
        ? []
        : [
            r("AdsError").createError(
              2016118,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
            ),
          ];
    }
    function W(e) {
      return S(
        e.adgroup,
        e.adgroupRecord,
        e.effectiveObjective,
        e.format,
        e.assetType,
        e.apiFormatLabel,
        e.positionNameLabel,
        e.instreamVideoLength,
      );
    }
    function q(e) {
      return e.assetType !==
        o("AdsPlacementAssetCustomizationTypes")
          .AdsPlacementCustomizationMediaFormatVideo &&
        e.assetType !==
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatCarousel
        ? []
        : ke(e.adgroup, e.assetType)
          ? []
          : [Ze(e.apiFormatLabel)];
    }
    function U(e) {
      return Te(e.adgroup, e.assetType, e.effectiveObjective)
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function V(e) {
      return De(e.adgroup, e.assetType, e.effectiveObjective)
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function H(e) {
      return He(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function G(e) {
      var t;
      return Ge(
        e.adgroup,
        e.accountID,
        (t = e.eligibilityInformation) == null
          ? void 0
          : t.isCTXAdvantageCatalogEnabled,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function z(e) {
      return ze(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function j(e) {
      return je(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function K(e) {
      var t,
        n,
        o,
        a = [];
      return (
        xe(
          e.adgroup,
          e.accountID,
          (t = (n = e.arEffectInfo) == null ? void 0 : n.effectSupportsFB) !=
            null
            ? t
            : !1,
          (o = e.eligibilityInformation) == null
            ? void 0
            : o.isCTXAdvantageCatalogEnabled,
        )
          ? Qe(e.adgroupRecord, e.format, "video") &&
            !r("gkx")("21303") &&
            a.push(Ct(2490122, e.positionNameLabel))
          : a.push(Ze(e.apiFormatLabel)),
        a
      );
    }
    function Q(e) {
      return e.assetType ===
        o("AdsPlacementAssetCustomizationTypes")
          .AdsPlacementCustomizationMediaFormatVideo
        ? [yt(e.apiFormatLabel)]
        : Pe(e.adgroup, e.accountID)
          ? []
          : [Ze(e.apiFormatLabel)];
    }
    function X(e) {
      return Ke(e.adgroup, e.accountID) ? [] : [Ze(e.apiFormatLabel)];
    }
    function Y(e) {
      return f(
        e.adgroup,
        e.adgroupRecord,
        e.accountID,
        e.format,
        e.apiFormatLabel,
        e.placementAssetSelectorProps,
        e.videoPlacementAssetInfo,
        e.eligibilityInformation,
        e.hasWhatsAppNumberAvailable,
        e.leadGenWAMOUnsupportedMessage,
      );
    }
    function J(e) {
      var t;
      return qe(
        e.adgroup,
        (t = e.eligibilityInformation) == null
          ? void 0
          : t.isCTXAdvantageCatalogEnabled,
      )
        ? []
        : [Ze(e.apiFormatLabel)];
    }
    function Z(e) {
      return Ue(e.adgroup) ? [] : [Ze(e.apiFormatLabel)];
    }
    function ee(e) {
      return Ve(e.adgroup) ? [] : [Ze(e.apiFormatLabel)];
    }
    function te(e) {
      return Ie(e.adgroup) ? [] : [Ze(e.apiFormatLabel)];
    }
    function ne(e) {
      var t;
      return v(
        e.adgroup,
        e.adgroupRecord,
        e.format,
        e.assetType,
        e.apiFormatLabel,
        e.positionNameLabel,
        (t = e.arEffectInfo) != null ? t : void 0,
      );
    }
    function re(e) {
      return e.effectiveObjective === r("AdsAPIObjectives").VIDEO_VIEWS ||
        e.effectiveObjective === r("AdsAPIObjectives").REACH ||
        e.effectiveObjective === r("AdsAPIObjectives").BRAND_AWARENESS ||
        e.effectiveObjective === r("AdsAPIObjectives").LEAD_GENERATION ||
        o("AdsArLinkUtils").isArAdCreative(e.adgroup)
        ? [Ze(e.apiFormatLabel)]
        : [];
    }
    function oe(e) {
      return o("AdsArLinkUtils").isArAdCreative(e.adgroup)
        ? [Ze(e.apiFormatLabel)]
        : Qe(e.adgroupRecord, e.format, "video")
          ? [Ct(1699096, e.positionNameLabel)]
          : [];
    }
    function ae(e) {
      return y(
        e.adgroup,
        e.messageMarketingAdgroupIntegrityData,
        e.messageMarketingSourceAdgroupIntegrityData,
        e.messageMarketingAdgroupWABAIntegrityData,
      );
    }
    function ie(e) {
      var t = C(e.adgroup, e.eligibilityInformation);
      return h(
        e.adgroup,
        null,
        null,
        null,
        e.messengerPageIntegrityData,
        t.length > 0 ? t : null,
      );
    }
    var le = new Map([
      ["DESKTOP_FEED_STANDARD", R],
      ["MOBILE_FEED_STANDARD", L],
      ["FACEBOOK_PROFILE_FEED_MOBILE", E],
      ["FACEBOOK_PROFILE_REELS_MOBILE", k],
      ["MOBILE_BANNER", I],
      ["MOBILE_INTERSTITIAL", I],
      ["MOBILE_MEDIUM_RECTANGLE", I],
      ["MOBILE_NATIVE", I],
      ["AUDIENCE_NETWORK_MEDIUM_RECTANGLE_DESKTOP", I],
      ["RIGHT_COLUMN_STANDARD", T],
      ["INSTAGRAM_STANDARD", D],
      ["INSTAGRAM_SEARCH_CHAIN", x],
      ["INSTAGRAM_PROFILE_FEED", $],
      ["INSTAGRAM_EXPLORE_CONTEXTUAL", $],
      ["INSTAGRAM_EXPLORE_IMMERSIVE", P],
      ["INSTAGRAM_STORY", N],
      ["INSTAGRAM_EXPLORE_GRID_HOME", M],
      ["INSTAGRAM_SEARCH_GRID", w],
      ["INSTAGRAM_SHOP", A],
      ["THREADS_STREAM", F],
      ["INSTAGRAM_REELS", O],
      ["INSTAGRAM_PROFILE_REELS", O],
      ["INSTREAM_BANNER_DESKTOP", B],
      ["INSTREAM_BANNER_MOBILE", B],
      ["INSTREAM_BANNER_FULLSCREEN_MOBILE", B],
      ["INSTREAM_BANNER_FULLSCREEN_IOS", B],
      ["INSTREAM_VIDEO_MOBILE", W],
      ["INSTREAM_VIDEO_FULLSCREEN_IOS", W],
      ["INSTREAM_VIDEO_FULLSCREEN_MOBILE", W],
      ["INSTREAM_VIDEO_IMAGE", W],
      ["INSTREAM_VIDEO_DESKTOP", W],
      ["AUDIENCE_NETWORK_REWARDED_VIDEO", q],
      ["SUGGESTED_VIDEO_MOBILE", U],
      ["SUGGESTED_VIDEO_DESKTOP", U],
      ["WATCH_FEED_MOBILE", V],
      ["MARKETPLACE_SEARCH_ADS_DESKTOP", H],
      ["MARKETPLACE_SEARCH_ADS_MOBILE", G],
      ["SEARCH_SERP_ADS_MOBILE", z],
      ["SEARCH_SERP_ADS_DESKTOP", j],
      ["FACEBOOK_STORY_MOBILE", K],
      ["FACEBOOK_GROUP_TAB", Q],
      ["MESSENGER_MOBILE_STORY_MEDIA", X],
      ["WHATSAPP_STATUS_MEDIA", Y],
      ["MARKETPLACE_MOBILE", J],
      ["MARKETPLACE_DESKTOP", Z],
      ["MARKETPLACE_MOBILE_PDP", ee],
      ["MARKETPLACE_DESKTOP_PDP", ee],
      ["BIZ_DISCO_FEED_MOBILE", te],
      ["FACEBOOK_REELS_MOBILE", ne],
      ["FACEBOOK_REELS_STICKER", re],
      ["FACEBOOK_REELS_BANNER", oe],
      ["WHATSAPP_MARKETING_MESSAGES_MEDIA", ae],
      ["MESSENGER_MARKETING_MESSAGES_MEDIA", ie],
    ]);
    function se(
      e,
      t,
      n,
      a,
      i,
      l,
      s,
      c,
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
    ) {
      var D,
        x = [],
        $ = r("adsPreviewGetPositionFromFormat")(i),
        P = Je(t, i, l),
        N = {
          accountCapabilities: e,
          accountID: m,
          adgroup: t,
          adgroupRecord: n,
          apiFormatLabel: s,
          arEffectInfo: y != null ? y : null,
          assetType: P,
          effectiveObjective: a,
          eligibilityInformation: f,
          format: i,
          hasWhatsAppNumberAvailable: E != null ? E : null,
          instreamVideoLength: h,
          isThreadsCarouselVideoEnabled: T,
          leadGenWAMOUnsupportedMessage: I != null ? I : null,
          messageMarketingAdgroupIntegrityData: b,
          messageMarketingAdgroupWABAIntegrityData: S,
          messageMarketingSourceAdgroupIntegrityData: v,
          messengerPageIntegrityData: k,
          optimizationGoal: L != null ? L : null,
          placementAssetSelectorProps: p,
          positionNameLabel: c,
          previewMedia: l,
          studiesByAdObject: R != null ? R : null,
          videoPlacementAssetInfo: _,
        },
        M = le.get(i);
      if (
        (M != null && x.push.apply(x, M(N)),
        o("AdsAssetFeedUtils").isPACAdgroupFromRecord(t) &&
          $ &&
          e &&
          !o(
            "AdsPlacementAssetEligibilityUtils",
          ).isEligiblePlacementForPlacementAssetCustomizationPhase2(
            { platform: $.platform, position: $.position },
            e,
          ) &&
          ((d || (d = o("ODS"))).bumpEntityKey(
            2966,
            "ads_pac_preview_warning",
            "ad_wont_be_delivered_to_placement",
          ),
          x.push(
            r("AdsError").createError(
              2016099,
              u._(
                function (e, t) {
                  return e._(/*BTDS*/ "", [e._param("placement", t.placement)]);
                },
                { placement: s },
              ),
              {
                field: r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
                title: "This Ad Won't Be Delivered to This Placement.",
              },
            ),
          )),
        g != null &&
          ue(t, g, i) &&
          x.push(
            r("AdsError").createError(
              2016104,
              u._(
                function (e, t) {
                  return e._(/*BTDS*/ "", [
                    e._param("language", t.language),
                    e._param("placement", t.placement),
                  ]);
                },
                {
                  language: r("AdsLanguageDialectConverter")
                    .localizedNamesForDialects[g],
                  placement: s,
                },
              ),
              {
                field: r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
                title: "Automatic Translations Not Supported",
              },
            ),
          ),
        C === r("AdsPromotedObjectTypes").REMINDER &&
          i !== "INSTAGRAM_STANDARD" &&
          i !== "INSTAGRAM_STORY" &&
          i !== "INSTAGRAM_REELS" &&
          x.push(
            r("AdsError").createError(
              1699100,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
            ),
          ),
        ((D = t.creative) == null ? void 0 : D.media_type) ===
          "SCHEDULED_LIVE_VIDEO" &&
          o("AdsCampaignLiveVideoAdsUtils").isSLVAEligible())
      ) {
        var w = [
          "WATCH_FEED_HOME",
          "WATCH_FEED_MOBILE",
          "MOBILE_FEED_STANDARD",
          "DESKTOP_FEED_STANDARD",
          "FACEBOOK_REELS_MOBILE",
        ];
        w.find(function (e) {
          return e === i;
        }) == null &&
          x.push(
            r("AdsError").createError(
              3858469,
              u._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
            ),
          );
      }
      return x;
    }
    function ue(e, t, n) {
      var r,
        a =
          (r = e.creative) == null || (r = r.asset_feed_spec) == null
            ? void 0
            : r.autotranslate;
      return (
        a != null &&
        !o("AdsDLOConstantUtils").isSupportedAutotranslatedPreviewFormat(n) &&
        a.includes(t)
      );
    }
    function ce(e, t) {
      var n,
        r =
          (n = e.creative) == null || (n = n.asset_feed_spec) == null
            ? void 0
            : n.autotranslate;
      return r == null ? !1 : t != null && r.includes(t);
    }
    function de(e, t, n) {
      return (
        !o("AdsLocalAwarenessUtils").isLocalAwarenessAndHasCallNowCallToAction(
          e,
          t,
        ) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isSphericalPhotoLinkAd(e, n) &&
        !o("AdsArLinkUtils").isArAdCreative(e)
      );
    }
    function me(e, t) {
      return !o("AdsArLinkUtils").isArAdCreative(e) || t;
    }
    function pe(e, t) {
      return o("AdsCanvasAdUtils").isCanvasAd(e) ||
        o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) ||
        o("AdsAdgroupTypeUtils").isDPA(e)
        ? !0
        : !o("AdsAdgroupUtils").isPoliticalAd(e) &&
            !o("AdsAdgroupUtils").isPartnershipAd(e) &&
            !o("AdsArLinkUtils").isArAdCreative(e) &&
            !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t);
    }
    function _e(e, t) {
      return (
        !o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) &&
        !o("AdsChildAttachmentsUtils").isCarouselAd(e) &&
        !o("AdsDynamicAdsUtils").isDynamicAd(e) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsAdgroupUtils").isPoliticalAd(e) &&
        !o("AdsAdgroupUtils").isPartnershipAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t)
      );
    }
    function fe(e, t, n, a, i) {
      return n === r("AdsAPIObjectives").BRAND_AWARENESS &&
        !o("AdsAdgroupTypeUtils").isVideoAd(t)
        ? !1
        : !o("AdsCanvasAdUtils").isCanvasAd(t) &&
            !o("AdsCollectionsAdUtils").isCollectionsAd(t.creative) &&
            (e === "MOBILE_BANNER"
              ? !o("AdsAdgroupTypeUtils").isVideoAd(t) &&
                !o("AdsChildAttachmentsUtils").isStaticCarouselAd(t)
              : e === "MOBILE_INTERSTITIAL" ||
                !(o("AdsWebsiteAdUtils").getMultiVideoProductCount(t) > 0)) &&
            !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(t, a) &&
            !o("AdsArLinkUtils").isArAdCreative(t) &&
            !(
              o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(t) &&
              i !== !0
            ) &&
            !(
              o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(t) &&
              i !== !0
            );
    }
    function ge(e, t, n, a) {
      var i =
          r("isTruthy")(a) &&
          o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, a),
        l = Je(e, "RIGHT_COLUMN_STANDARD", t);
      return (
        !o("AdsPageLikeUtils").isPageLikeVideo(e, n) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        i !== !0 &&
        (l ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatImage ||
          l ===
            o("AdsPlacementAssetCustomizationTypes")
              .AdsPlacementCustomizationMediaFormatCarousel) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function he(e, t, n, a) {
      var i =
          r("isTruthy")(t) &&
          o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t),
        l = ye(e, n);
      return (
        !i &&
        !l &&
        !(o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) && !a)
      );
    }
    function ye(e, t) {
      if (t == null || !o("AdsArLinkUtils").isArAdCreative(e)) return !1;
      if (t.hasIGArEffect === !1) return !0;
      var n =
        t.format !== "INSTAGRAM_STANDARD" &&
        t.format !== "INSTAGRAM_STORY" &&
        t.format !== "INSTAGRAM_REELS";
      return n;
    }
    function Ce(e, t, n, r) {
      return he(e, t, n, r);
    }
    function be(e, t, n, o, a, i) {
      var l;
      return ye(e, {
        format: n,
        hasIGArEffect:
          (l = o == null ? void 0 : o.effectSupportsIG) != null ? l : !1,
      })
        ? Ze(a)
        : Qe(t, n, "video")
          ? Ct(2238286, i)
          : Xe(e)
            ? new (r("AdsError"))(
                1443478,
                u._(function (e, t) {
                  return e._(/*BTDS*/ "");
                }, {}),
              )
            : null;
    }
    function ve(e, t, n) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) && he(e, t, n)
      );
    }
    function Se(e, t, n, r) {
      var a = o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e);
      return (
        (!o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
          he(e, t, n, r) &&
          !(a && r !== !0)) ||
        o("AdsCollectionsAdUtils").isCollectionsAd(e.creative)
      );
    }
    function Re(e, t, n) {
      return (
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        (!o("AdsChildAttachmentsUtils").isCarouselAd(e) ||
          (t !== "INSTREAM_BANNER_DESKTOP" &&
            o(
              "AdsInstreamCapabilityUtils",
            ).isEligibleForInstreamImageCarouselAds(n))) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        (t === "INSTREAM_BANNER_DESKTOP"
          ? o(
              "AdsInstreamCapabilityUtils",
            ).isEligibleForDesktopInstreamNonInterruptiveAds(n)
          : o(
              "AdsInstreamCapabilityUtils",
            ).isEligibleForMobileInstreamNonInterruptiveAds(n))
      );
    }
    function Le(e, t, n, r) {
      var a = o(
          "AdsInstreamCapabilityUtils",
        ).isEligibleForInstreamCollectionAds(r),
        i = o("AdsCollectionsAdUtils").isCollectionsAd(e.creative);
      return (
        (!o("AdsCanvasAdUtils").isCanvasAd(e) || i) &&
        (!i || (a && t !== "INSTREAM_VIDEO_DESKTOP")) &&
        (t === "INSTREAM_VIDEO_DESKTOP"
          ? o(
              "AdsInstreamCapabilityUtils",
            ).isEligibleForDesktopInstreamInPlayerAds(n, r)
          : o(
              "AdsInstreamCapabilityUtils",
            ).isEligibleForMobileInstreamInPlayerAds(n, r)) &&
        !o("AdsArLinkUtils").isArAdCreative(e)
      );
    }
    function Ee(e, t, n) {
      if (
        (o("AdsAdgroupTypeUtils").isVideoAd(e) ||
          t ===
            o("AdsPlacementAssetCustomizationTypes")
              .AdsPlacementCustomizationMediaFormatVideo) &&
        n !== null &&
        n !== void 0
      ) {
        var r;
        return o("AdsInstreamVideoLengthUtil").isEligibleInstreamAdsLength(
          n,
          o("AdsInstreamCapabilityUtils").isEligibleForLiveVideoAds(
            (r = e.creative) == null ? void 0 : r.object_story_id,
          ),
        );
      }
      return !0;
    }
    function ke(e, t) {
      return (
        (t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo ||
          t ===
            o("AdsPlacementAssetCustomizationTypes")
              .AdsPlacementCustomizationMediaFormatCarousel) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function Ie(e) {
      var t,
        n,
        r = !1,
        a =
          o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) ||
          o("AdsChildAttachmentsUtils").isCarouselAd(e),
        i = o("AdsChildAttachmentsUtils").isStaticCarouselAd(e),
        l = ((t = e.creative) == null ? void 0 : t.object_story_spec) == null,
        s = ["SHARE", "STATUS", "VIDEO"],
        u = o("AdsDynamicAdsUtils").isDynamicAd(e);
      r = r && s.includes((n = e.creative) == null ? void 0 : n.object_type);
      var c = a && !i,
        d = o("AdsAssetFeedUtils").isDynamicCreativeAdgroup(e),
        m =
          d &&
          !o("AdsAssetFeedUtils").doesAdgroupHaveImages(e) &&
          !o("AdsAssetFeedUtils").doesAdgroupHaveVideos(e),
        p = l && !r,
        _ = u,
        f = !m || l || u;
      return (
        !c &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !p &&
        !_ &&
        f
      );
    }
    function Te(e, t, n) {
      var a = n === r("AdsAPIObjectives").LEAD_GENERATION,
        i =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo,
        l =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatImage,
        s = o("AdsCollectionsAdUtils").isCollectionsAd(e.creative),
        u =
          o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) ||
          o("AdsChildAttachmentsUtils").isCarouselAd(e),
        c = l || i || a || u,
        d = s;
      return (
        (c &&
          !o("AdsCanvasAdUtils").isCanvasAd(e) &&
          !o("AdsArLinkUtils").isArAdCreative(e) &&
          !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
          !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)) ||
        (d && o("AdsCanvasAdUtils").isCanvasAd(e))
      );
    }
    function De(e, t, n) {
      var a = n === r("AdsAPIObjectives").LEAD_GENERATION,
        i =
          o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) ||
          o("AdsChildAttachmentsUtils").isCarouselAd(e),
        l =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo,
        s = o("AdsCollectionsAdUtils").isCollectionsAd(e.creative),
        u = l || a || i || !s,
        c = s;
      return (
        (u &&
          !o("AdsCanvasAdUtils").isCanvasAd(e) &&
          !o("AdsArLinkUtils").isArAdCreative(e)) ||
        (o("AdsCanvasAdUtils").isCanvasAd(e) && c)
      );
    }
    function xe(e, t, n, r) {
      var a = o("AdsArLinkUtils").isArAdCreative(e) && !n;
      return (
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !a &&
        !(o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) && r !== !0)
      );
    }
    function $e(e, t, n) {
      var r =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo,
        a =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatImage,
        i =
          t ===
          o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatCarousel,
        l = o("AdsChildAttachmentsUtils").isDynamicAdCarouselMediaFormat(e),
        s = a || (i && !l) || l,
        u = o("AdsArLinkUtils").isArAdCreative(e) && !n;
      return (r || s) && !u;
    }
    function Pe(e, t) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsDynamicAdsUtils").isDynamicAd(e)
      );
    }
    function Ne(e) {
      return (
        o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) ||
        o("AdsChildAttachmentsUtils").isCarouselAd(e)
      );
    }
    function Me(e) {
      var t = o("AdsChildAttachmentsUtils").getChildAttachments(e);
      return t == null
        ? !1
        : t.some(function (e) {
            return e.video_id != null;
          });
    }
    function we(e, t) {
      if (o("AdsCanvasAdUtils").isCanvasAd(e)) return !0;
      var n = o("AdsCallToActionTypesUtils").getCTATypeFromAdgroup(t);
      return n === "BUY_TICKETS" || n === "CALL_NOW";
    }
    function Ae(e) {
      var t = Fe(e);
      if (t == null) return !1;
      var n = JSON.parse(t),
        a = n == null ? void 0 : n.text_format;
      if (a == null) return !0;
      var i = a.customer_action_type;
      return (
        i === r("AdsMessengerVisualEditorCustomerActionType").WHATSAPP_FLOW &&
        !o(
          "WAMOStatusExpansionGatingUtils",
        ).isAdAccountEligibleForWAFlowExpansion()
      );
    }
    function Fe(e) {
      var t = e.creative;
      if (!t) return null;
      var n = function (n) {
        var e;
        if (t.page_welcome_message != null) return t.page_welcome_message;
        var r = t.object_story_spec;
        if (r) {
          var o,
            a,
            i,
            l,
            s = [
              (o = r.template_data) == null ? void 0 : o.page_welcome_message,
              (a = r.link_data) == null ? void 0 : a.page_welcome_message,
              (i = r.photo_data) == null ? void 0 : i.page_welcome_message,
              (l = r.video_data) == null ? void 0 : l.page_welcome_message,
            ];
          for (var u of s) if (u != null) return u;
        }
        return (e = t.asset_feed_spec) == null ||
          (e = e.additional_data) == null
          ? void 0
          : e.page_welcome_message;
      };
      return r("justknobx")._("9176")
        ? o("AdsPWMRead").readPWMJSONChecked(i.id, 1, e, n, "READ_ONLY", [
            "creative",
            "template",
            "link",
            "photo",
            "video",
            "assetFeed",
          ])
        : n(e);
    }
    function Oe(e, t, n) {
      if (e == null) return !0;
      var a = e.assetGroupsByAsset,
        i = e.assets,
        l = e.cropsByAsset;
      if (i == null || n == null || a == null) return !0;
      var s = a.map(function (e) {
          return e.flatMap(function (e) {
            return o("AdsPlacementAssetUtils").getPlacementsFromAssetGroup(e);
          });
        }),
        u = o("AdsPlacementPluginList").getPositions(n),
        c = u
          .filter(function (e) {
            var o = e.getPreviews;
            return (
              o &&
              r("AdsPreviewsPlugins")
                .keys(o(n).toArray())
                .getList()
                .some(function (e) {
                  var n = e.apiFormat;
                  return n === t;
                })
            );
          })
          .first();
      if (c == null) return !0;
      var d = o("AdsPlacementAssetPluginUtils").getPlatformKeyFromPositionKey(
          c.key,
        ),
        m = o(
          "AdsPlacementAssetPluginUtils",
        ).getAPIPositionForPlacementPosition(c.key),
        p = s.findEntry(function (e) {
          return (
            e.findIndex(function (e) {
              return e.platform === d && e.position === m;
            }) !== -1
          );
        });
      if (p == null) {
        var _ = s.findEntry(function (e) {
          return e.size === 0;
        });
        if (_ == null) return !0;
        p = _;
      }
      var f = p[0],
        g = i.get(f);
      return g && g.format === "image"
        ? Be(g, l == null ? void 0 : l.get(f))
        : !0;
    }
    function Be(e, t) {
      var n = 0,
        o = 0;
      if (t != null) {
        var a = Object.values(t),
          i = a.find(function (e) {
            return (
              e != null &&
              Array.isArray(e) &&
              e.length >= 2 &&
              Array.isArray(e[0]) &&
              Array.isArray(e[1]) &&
              e[0].length >= 2 &&
              e[1].length >= 2
            );
          });
        if (i != null) {
          r("observeRuntimeType")(i, "AdsAdPreviewUtils.validCrop");
          var l = i;
          ((n = l[1][1] - l[0][1]), (o = l[1][0] - l[0][0]));
        }
      } else e.format === "image" && ((n = e.height || 0), (o = e.width || 0));
      if (n === 0 || o === 0) return !1;
      var s = o / n,
        u = r("AdImageSpecs").WHATSAPP_STATUS.maxWarningAspectRatio,
        c = r("AdImageSpecs").WHATSAPP_STATUS_CROP.aspectRatioTolerance;
      return u == null || c == null ? !0 : s < u + c;
    }
    function We(e) {
      var t,
        n = o("AdsAutomaticFlowUtils").isStaticSingleVideoFormat(e),
        r = o("AdsAutomaticFlowUtils").isSingleImageFormat(e);
      if (!n && !r) return null;
      var a =
        e == null || (t = e.creative) == null || (t = t.asset_feed_spec) == null
          ? void 0
          : t.asset_customization_rules;
      if (a != null && a.length > 0) {
        var i = a.some(function (e) {
          var t,
            n,
            r = e.customization_spec;
          return (
            (r == null || (t = r.publisher_platforms) == null
              ? void 0
              : t.includes("whatsapp")) &&
            (r == null || (n = r.whatsapp_positions) == null
              ? void 0
              : n.includes("status")) &&
            e.video_label != null
          );
        });
        if (i && n) return "video";
        if (!i && r) return "image";
      }
      return n ? "video" : r ? "image" : null;
    }
    function qe(e, t) {
      return (
        !o("AdsDynamicAdsUtils").isDynamicAdForRetail(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !(o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) && t !== !0)
      );
    }
    function Ue(e) {
      return (
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function Ve(e) {
      return !o("AdsArLinkUtils").isArAdCreative(e);
    }
    function He(e, t) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function Ge(e, t, n) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !(
          o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) && n !== !0
        ) &&
        !(o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e) && n !== !0)
      );
    }
    function ze(e, t) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function je(e, t) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e)
      );
    }
    function Ke(e, t) {
      return (
        !o("AdsCollectionsAdUtils").isCollectionsAd(e.creative) &&
        !o("AdsChildAttachmentsUtils").isStaticCarouselAd(e) &&
        !o("AdsSphericalPhotoErrorUtils").isAnySphericalPhotoAd(e, t) &&
        !o("AdsChildAttachmentsUtils").isCarouselAd(e) &&
        !o("AdsCanvasAdUtils").isCanvasAd(e) &&
        !o("AdsArLinkUtils").isArAdCreative(e) &&
        !o("AdsMessengerDynamicAdsUtils").isMessengerDynamicAds(e) &&
        !o("AdsWhatsappDynamicAdsUtils").isWhatsAppDynamicAds(e) &&
        !o("AdsDynamicAdsFormatUtils").getIsDynamicAdSingleMediaFormat(e)
      );
    }
    function Qe(e, t) {
      if (!o("AdsChildAttachmentsUtils").isCarouselAd(e)) return !1;
      for (
        var n = r("adsGetCarouselCardFormatsForPreviewFormat")(e, t),
          a = arguments.length,
          i = new Array(a > 2 ? a - 2 : 0),
          l = 2;
        l < a;
        l++
      )
        i[l - 2] = arguments[l];
      return (
        !n.has("dynamic") &&
        i.every(function (e) {
          return n.has(e);
        })
      );
    }
    function Xe(e) {
      var t;
      if (!o("AdsDynamicAdsUtils").isDynamicAd(e)) return !1;
      var n =
        e == null ||
        (t = e.creative) == null ||
        (t = t.object_story_spec) == null ||
        (t = t.template_data) == null ||
        (t = t.call_to_action) == null
          ? void 0
          : t.type;
      return n === "NO_BUTTON";
    }
    function Ye(e) {
      if (e == null) return null;
      var t = r("ads-lib-urllib").getDomain(e);
      return t != null && t.startsWith("www.") && t.lastIndexOf(".") > 4
        ? t.substring(4)
        : t;
    }
    function Je(e, t, n) {
      if (n != null)
        return n.assetType === "image"
          ? o("AdsPlacementAssetCustomizationTypes")
              .AdsPlacementCustomizationMediaFormatImage
          : n.assetType === "video"
            ? o("AdsPlacementAssetCustomizationTypes")
                .AdsPlacementCustomizationMediaFormatVideo
            : n.assetType === "playable"
              ? o("AdsPlacementAssetCustomizationTypes")
                  .AdsPlacementCustomizationMediaFormatImage
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      n.assetType,
                  );
                })();
      if (o("AdsChildAttachmentsUtils").isCarouselAd(e))
        return o("AdsPlacementAssetCustomizationTypes")
          .AdsPlacementCustomizationMediaFormatCarousel;
      if (o("AdsAdgroupTypeUtils").isAutomaticFormatAd(e)) {
        var a = o("AdsPlacementAssetUtils").getAssetGroupsFromFormats(
          r("immutable").List([t]),
        );
        return a == null || a.first() == null
          ? o("AdsPlacementAssetCustomizationTypes")
              .AdsPlacementCustomizationMediaFormatImage
          : r("adsGetMediaFormatByAssetGroup")(e, a.first());
      }
      return o("AdsAdgroupTypeUtils").isVideoAd(e)
        ? o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatVideo
        : o("AdsPlacementAssetCustomizationTypes")
            .AdsPlacementCustomizationMediaFormatImage;
    }
    function Ze(e) {
      return r("AdsError").createError(
        1699032,
        u._(
          function (e, t) {
            return e._(/*BTDS*/ "", [e._param("placement", t.placement)]);
          },
          { placement: e },
        ),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function et() {
      return r("AdsError").createError(
        4829018,
        c._(/*BTDS*/ "", [
          c._param("lineBreak1", p.jsx("div", { children: p.jsx("br", {}) })),
          c._param("lineBreak3", p.jsx("br", {})),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function tt() {
      return r("AdsError").createError(
        4829057,
        c._(/*BTDS*/ "", [
          c._param("lineBreak1", p.jsx("div", { children: p.jsx("br", {}) })),
          c._param("lineBreak3", p.jsx("br", {})),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function nt() {
      return r("AdsError").createError(
        4829002,
        c._(/*BTDS*/ "", [
          c._implicitParam(
            "=m1",
            p.jsx("strong", { children: c._(/*BTDS*/ "") }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function rt() {
      return r("AdsError").createError(
        4829074,
        c._(/*BTDS*/ ""),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function ot() {
      return r("AdsError").createError(
        4829060,
        c._(/*BTDS*/ ""),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function at() {
      return r("AdsError").createError(
        4829003,
        c._(/*BTDS*/ "", [
          c._param(
            "Single image or video",
            p.jsx("strong", { children: "Single image or video" }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function it() {
      return r("AdsError").createError(
        4829034,
        c._(/*BTDS*/ "", [
          c._implicitParam(
            "=m1",
            p.jsx("strong", { children: c._(/*BTDS*/ "") }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function lt() {
      return r("AdsError").createError(
        4017184,
        c._(/*BTDS*/ ""),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function st() {
      return r("AdsError").createError(
        4829010,
        c._(/*BTDS*/ "", [
          c._param(
            "Manual upload",
            p.jsx("strong", { children: o("WAMOLabelStrings").MANUAL_UPLOAD }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function ut() {
      return r("AdsError").createError(
        4829055,
        c._(/*BTDS*/ "", [
          c._param(
            "supported catalog types",
            p.jsx("strong", {
              children: o("WAMOLabelStrings").ECOMMERCE_TRAVEL_AND_VEHICLE,
            }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function ct() {
      return r("AdsError").createError(
        4829021,
        c._(/*BTDS*/ "", [
          c._param(
            "whatsapp",
            p.jsx("strong", {
              children: o("WAMOLabelStrings").START_CONVERSATIONS,
            }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function dt() {
      return r("AdsError").createError(
        4829019,
        c._(/*BTDS*/ "", [
          c._param("lineBreak1", p.jsx("div", { children: p.jsx("br", {}) })),
          c._param("lineBreak2", p.jsx("br", {})),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function mt() {
      return r("AdsError").createError(
        4829022,
        c._(/*BTDS*/ "", [
          c._implicitParam(
            "=m1",
            p.jsx("strong", { children: c._(/*BTDS*/ "") }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function pt(e) {
      return r("AdsError").createError(
        4829051,
        e
          ? c._(/*BTDS*/ "", [
              c._param(
                "Website",
                p.jsx("strong", { children: o("WAMOLabelStrings").WEBSITE }),
              ),
              c._param(
                "Messaging apps",
                p.jsx("strong", {
                  children: o("WAMOLabelStrings").MESSAGING_APPS,
                }),
              ),
            ])
          : c._(/*BTDS*/ "", [
              c._param(
                "Website",
                p.jsx("strong", { children: o("WAMOLabelStrings").WEBSITE }),
              ),
            ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function _t() {
      return r("AdsError").createError(
        4829051,
        c._(/*BTDS*/ "", [
          c._param(
            "App",
            p.jsx("strong", { children: o("WAMOLabelStrings").APP }),
          ),
          c._param(
            "Website",
            p.jsx("strong", { children: o("WAMOLabelStrings").WEBSITE }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function ft() {
      return r("AdsError").createError(
        4829051,
        c._(/*BTDS*/ "", [
          c._param(
            "Add an Instant Experience",
            p.jsx("strong", {
              children: o("WAMOLabelStrings").ADD_AN_INSTANT_EXPERIENCE,
            }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function gt() {
      return r("AdsError").createError(
        4829051,
        c._(/*BTDS*/ "", [
          c._param(
            "Destination",
            p.jsx("strong", { children: o("WAMOLabelStrings").DESTINATION }),
          ),
          c._param(
            "Connect account",
            p.jsx("strong", {
              children: o("WAMOLabelStrings").CONNECT_ACCOUNT,
            }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function ht() {
      return r("AdsError").createError(
        4829051,
        c._(/*BTDS*/ "", [
          c._param(
            "Destination",
            p.jsx("strong", { children: o("WAMOLabelStrings").DESTINATION }),
          ),
        ]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function yt(e) {
      return r("AdsError").createError(
        1699042,
        u._(
          function (e, t) {
            return e._(/*BTDS*/ "", [e._param("placement", t.placement)]);
          },
          { placement: e },
        ),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function Ct(e, t) {
      return r("AdsError").createError(
        e,
        c._(/*BTDS*/ "", [c._param("placement", t)]),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function bt() {
      return r("AdsError").createError(
        1699042,
        u._(function (e, t) {
          return e._(/*BTDS*/ "");
        }, {}),
        r("AdPreview.react").PREVIEW_MESSAGE_FIELD_NAME,
      );
    }
    function vt(e, t) {
      var n,
        r = e != null && e.length > 0 ? e : [null];
      return (n = r.reduce(function (e, n) {
        if (e != null && e.length === 0) return e;
        var r = t(n);
        return e == null || r.length === 0
          ? r
          : e.filter(function (e) {
              return r.some(function (t) {
                var n = t.key;
                return e.key === n;
              });
            });
      }, null)) != null
        ? n
        : [];
    }
    ((l.getErrorsForAdgroup = se),
      (l.shouldRenderAutotranslateInfoCard = ce),
      (l.adgroupSupportsRightColumn = ge),
      (l.getPageWelcomeMessage = Fe),
      (l.sanitiseUrl = Ye),
      (l.getAssetTypeForFormat = Je),
      (l.getTextWidth = o("AdsGetTextWidth").getTextWidth),
      (l.getConsistentErrorsForPreviewMediaList = vt));
  },
  226,
);
