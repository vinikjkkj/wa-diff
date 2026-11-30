__d(
  "AdsPlacementAssetCustomizationSelectors",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedUtils",
    "AdsCampaignGroupRecordAccessors",
    "AdsCampaignRecordAccessors",
    "AdsIsApplicationInCallToAction",
    "AdsPlacementAssetTargetingRuleUtils",
    "AdsPlacementAssetUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorAdgroupSelectors",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorSelectors",
    "ApiDynamicCreativeOptimizationTypes",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdObjectsForSelectedAdgroupsSelector",
    "adsUEditorAdgroupIsEligiblePCAUnifiedL1Selector",
    "adsUEditorAdgroupPlacementAssetCustomizationTypeSelectorUtils",
    "adsUEditorBlockListAccountListSelector",
    "adsUEditorCampaignDerivedPromotedObjectTypeSelector",
    "adsUEditorSelectedAdgroupIDsSelector",
    "immutable",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = (s = r("adsCreateSelector"))(
        [(u = r("adsUEditorAdObjectsForSelectedAdgroupsSelector"))],
        function (t) {
          return o(
            "AdsPlacementAssetUtils",
          ).getCustomizationGroupInfoFromAdObjectList(t);
        },
        { name: i.id + ".candidateAssetGroupSelector" },
      ),
      p = s(
        [
          r("adsUEditorAccountSelector"),
          r("adsUEditorBlockListAccountListSelector"),
          u,
          o("adsUEditorAdgroupIsEligiblePCAUnifiedL1Selector")
            .adsUEditorAdgroupIsEligiblePCAUnifiedL1Selector,
        ],
        function (t, n, r, a) {
          return o(
            "adsUEditorAdgroupPlacementAssetCustomizationTypeSelectorUtils",
          ).adsUEditorAdgroupPlacementAssetCustomizationType(t, n, r, a);
        },
        {
          name:
            i.id + ".adsUEditorAdgroupPlacementAssetCustomizationTypeSelector",
        },
      ),
      _ = s(
        [u],
        function (t) {
          return o(
            "AdsPlacementAssetUtils",
          ).getPlacementAssetSelectorConfigForAdObjectList(t);
        },
        { name: i.id + ".pacConfigSelector" },
      ),
      f = s(
        [
          (d = r("adsGetUniformValueSelector"))(
            (e = o("AdsUEditorSelectors")).adgroup.bulkByAccessor(
              (c = r("AdsAdgroupRecordAccessors")).creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.bodies.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.optimization_type.get,
            ),
            null,
          ),
        ],
        function (t, n, a) {
          if (t == null || n == null) return r("immutable").Map();
          var e = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(t);
          if (e == null) return r("immutable").Map();
          var i = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
              t,
              n,
              "body_label",
            ),
            l = a === r("ApiDynamicCreativeOptimizationTypes").PLACEMENT;
          return t.reduce(function (e, t) {
            var r;
            if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "image_label",
              )
            )
              r = "image_label";
            else if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "video_label",
              )
            )
              r = "video_label";
            else return e;
            var a = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).getLabelNameFromTargetingRule(t, r);
            if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "body_label",
              )
            ) {
              var s = o(
                  "AdsPlacementAssetTargetingRuleUtils",
                ).getLabelNameFromTargetingRule(t, "body_label"),
                u = o("AdsAssetFeedFieldUtils").getAssetEntriesForLabel(
                  n,
                  "adlabels",
                  s,
                  "text",
                ),
                c =
                  u == null
                    ? void 0
                    : u.map(function (e) {
                        var t = e.fieldValue;
                        return t != null ? t : "";
                      });
              if (c != null)
                return e.set(a, {
                  bodies: c,
                  isCustomized: i.includes(s) && l,
                });
            }
            return e;
          }, r("immutable").Map());
        },
        { name: i.id + ".adsUEditorPACBodyAssetInfoByMediaAssetLabel" },
      ),
      g = s(
        [
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.titles.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.optimization_type.get,
            ),
            null,
          ),
        ],
        function (t, n, a) {
          if (t == null || n == null) return r("immutable").Map();
          var e = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(t);
          if (e == null) return r("immutable").Map();
          var i = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
              t,
              n,
              "title_label",
            ),
            l = a === r("ApiDynamicCreativeOptimizationTypes").PLACEMENT,
            s = r("justknobx")._("1419");
          return t.reduce(function (e, r) {
            var a;
            if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                r,
                "image_label",
              )
            )
              a = "image_label";
            else if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                r,
                "video_label",
              )
            )
              a = "video_label";
            else return e;
            var u = o(
                "AdsPlacementAssetTargetingRuleUtils",
              ).getLabelNameFromTargetingRule(r, a),
              c = o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                r,
                "title_label",
              ),
              d = null;
            if (
              (c
                ? (d = o(
                    "AdsPlacementAssetTargetingRuleUtils",
                  ).getLabelNameFromTargetingRule(r, "title_label"))
                : s &&
                  (d = o(
                    "AdsPlacementAssetTargetingRuleUtils",
                  ).getDefaultTargetRuleLabelFromTargetingRules(
                    t,
                    "title_label",
                  )),
              d == null)
            )
              return e;
            var m = o("AdsAssetFeedFieldUtils").getAssetEntriesForLabel(
                n,
                "adlabels",
                d,
                "text",
              ),
              p =
                m == null
                  ? void 0
                  : m.map(function (e) {
                      var t = e.fieldValue;
                      return t != null ? t : "";
                    });
            return p != null
              ? e.set(u, {
                  headlines: p,
                  isCustomized: c && i.includes(d) && l,
                })
              : e;
          }, r("immutable").Map());
        },
        { name: i.id + ".adsUEditorPACHeadlineAssetInfoByMediaAssetLabel" },
      ),
      h = r("immutable").Map();
    function y(e) {
      return e == null
        ? null
        : e instanceof r("immutable").List
          ? e.get(0)
          : Array.isArray(e)
            ? e[0]
            : null;
    }
    var C = s(
        [
          u,
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.link_urls.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.ad_formats.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.optimization_type.get,
            ),
            null,
          ),
        ],
        function (t, n, a, i, l) {
          if (i == null || n == null || a == null) return h;
          var e = o(
            "AdsPlacementAssetTargetingRuleUtils",
          ).getDefaultRuleOrRuleWithMostPlacements(n);
          if (e == null) return h;
          var s = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
              n,
              a,
              "link_url_label",
            ),
            u = l === r("ApiDynamicCreativeOptimizationTypes").PLACEMENT;
          return n.reduce(function (e, t) {
            var n;
            if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "post_label",
              )
            )
              n = "post_label";
            else if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "image_label",
              )
            )
              n = "image_label";
            else if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "video_label",
              )
            )
              n = "video_label";
            else if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "carousel_label",
              )
            )
              n = "carousel_label";
            else return e;
            var r = o(
              "AdsPlacementAssetTargetingRuleUtils",
            ).getLabelNameFromTargetingRule(t, n);
            if (
              o("AdsPlacementAssetTargetingRuleUtils").hasLabelFieldInRule(
                t,
                "link_url_label",
              )
            ) {
              var i,
                l,
                c = o(
                  "AdsPlacementAssetTargetingRuleUtils",
                ).getLabelNameFromTargetingRule(t, "link_url_label"),
                d = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
                  a,
                  c,
                  "website_url",
                ).fieldValue,
                m = o("AdsAssetFeedFieldUtils").getAssetEntryForLabel(
                  a,
                  c,
                  "display_url",
                ).fieldValue,
                p = String(
                  (i = o(
                    "AdsAssetFeedFieldUtils",
                  ).getAssetPACOmnichannelAppEntryForLabel(
                    a,
                    c,
                    "android",
                  ).fieldValue) != null
                    ? i
                    : "",
                ),
                _ = String(
                  (l = o(
                    "AdsAssetFeedFieldUtils",
                  ).getAssetPACOmnichannelAppEntryForLabel(
                    a,
                    c,
                    "ios",
                  ).fieldValue) != null
                    ? l
                    : "",
                );
              if (d != null)
                return e.set(r, {
                  websiteUrl: d,
                  displayUrl: m,
                  iosUrl: _,
                  androidUrl: p,
                  isCustomized: s.includes(c) && u,
                });
            }
            return e;
          }, h);
        },
        { name: i.id + ".adsUEditorPACUrlAssetInfoByMediaAssetLabel" },
      ),
      b = s(
        [
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.images.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.ad_formats.get),
            null,
          ),
        ],
        function (t, n, a) {
          var e = y(a);
          if (e == null || e !== "SINGLE_IMAGE") return r("immutable").List();
          var i = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
            t,
            n,
            "image_label",
          );
          return i || r("immutable").List();
        },
        { name: i.id + ".adsUEditorPACCustomizedImageAssetLabelSelector" },
      ),
      v = s(
        [
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.videos.get),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.ad_formats.get),
            null,
          ),
        ],
        function (t, n, a) {
          var e = y(a);
          if (e == null || e !== "SINGLE_VIDEO") return r("immutable").List();
          var i = o("AdsPlacementAssetUtils").getCustomizedAssetLabelList(
            t,
            n,
            "video_label",
          );
          return i || r("immutable").List();
        },
        { name: i.id + ".adsUEditorPACCustomizedVideoAssetLabelSelector" },
      ),
      S = s(
        [
          e.campaignGroup.bulkByAccessor(
            r("AdsCampaignGroupRecordAccessors").buying_type.get,
          ),
          e.campaign.bulkByAccessor(
            r("AdsCampaignRecordAccessors").optimization_goal.get,
          ),
          e.campaignGroup.bulkByAccessor(
            r("AdsCampaignGroupRecordAccessors").objective.get,
          ),
          o("AdsUEditorCampaignSelectors").placementSpecs,
          r("adsUEditorSelectedAdgroupIDsSelector"),
          e.campaignGroup.bulkByAccessorToJS(function (e) {
            return e.id;
          }),
          e.campaign.bulkByAccessorToJS(function (e) {
            return e.id;
          }),
          o("AdsUEditorAdgroupBulkSelectors").selectorByAdgroupFn(
            o("AdsAssetFeedUtils").isRegularDCOAdgroupFromRecord,
          ),
        ],
        function (t, n, r, o, a, i, l, s) {
          return {
            allAdgroupsUseDCO: s.getValues().every(function (e) {
              return e;
            }),
            bulkBuyingType: t,
            bulkOptimizationGoal: n.map(function (e) {
              return e;
            }),
            isMPA: !1,
            objective: r,
            placementSpecs: o,
            videoUploadingAdgroupIDs: a,
            videoUploadingCampaignGroupIDs: i.getValues(),
            videoUploadingCampaignIDs: l.getValues(),
            videoUploadingTabID: 0,
          };
        },
        { name: i.id + ".startUploadVideoBackgroundUploadInfoSelector" },
      ),
      R = o("AdsUEditorAdgroupSelectors").adgroups.every(
        o("AdsIsApplicationInCallToAction").isApplicationInCallToAction,
      ),
      L = s(
        [
          d(
            e.adgroup.bulkByAccessor(
              c.creative.asset_feed_spec.asset_customization_rules.get,
            ),
            null,
          ),
          d(
            e.adgroup.bulkByAccessor(c.creative.asset_feed_spec.videos.get),
            null,
          ),
        ],
        function (t, n) {
          var e = o(
            "AdsPlacementAssetUtils",
          ).getInteractivePollSpecAssetLabelList(
            t,
            n,
            "video_label",
            "adlabels",
          );
          return e || r("immutable").List();
        },
        { name: i.id + ".adsUEditorPACInteractivePollVideoAssetLabelSelector" },
      ),
      E = s(
        [r("adsUEditorCampaignDerivedPromotedObjectTypeSelector")],
        function (t) {
          return t.getValues().some(function (e) {
            return e === r("AdsPromotedObjectTypes").REMINDER;
          });
        },
        { name: i.id + ".areAnySelectedAdsReminderAdsSelector" },
      );
    ((l.candidateAssetGroupSelector = m),
      (l.adsUEditorAdgroupPlacementAssetCustomizationTypeSelector = p),
      (l.pacConfigSelector = _),
      (l.adsUEditorPACBodyAssetInfoByMediaAssetLabel = f),
      (l.adsUEditorPACHeadlineAssetInfoByMediaAssetLabel = g),
      (l.adsUEditorPACUrlAssetInfoByMediaAssetLabel = C),
      (l.adsUEditorPACCustomizedImageAssetLabelSelector = b),
      (l.adsUEditorPACCustomizedVideoAssetLabelSelector = v),
      (l.startUploadVideoBackgroundUploadInfoSelector = S),
      (l.adsUEditorIsAppDestinationSelector = R),
      (l.adsUEditorPACInteractivePollVideoAssetLabelSelector = L),
      (l.areAnySelectedAdsReminderAdsSelector = E));
  },
  98,
);
