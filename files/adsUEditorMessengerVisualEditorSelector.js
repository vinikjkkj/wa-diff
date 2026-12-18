__d(
  "adsUEditorMessengerVisualEditorSelector",
  [
    "AdsMessengerOrdersDataProvider",
    "AdsMessengerPartialAutomatedCreationStateDataProvider",
    "AdsMessengerVideoPreviewStore",
    "AdsMessengerVideoStore",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorSelectors",
    "adsAdgroupMessageTypeSelector",
    "adsAdgroupMessagesDestinationSectionContainerSelector",
    "adsCreateSelector",
    "adsStoreToSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdgroupExistingPostCTAFieldSelector",
    "adsUEditorContentBulkPageIDSelector",
    "adsUEditorErrorSpecSelector",
    "adsUEditorExistingPostErrorSpecSelector",
    "adsUEditorHostIDSelector_ASK_AFEI_BEFORE_USING",
    "adsUEditorMessengerVisualEditorSelectorUtils",
    "adsUEditorPhoneNumberSectionSelector",
    "adsUeditorMessagesAIGenIcebreakersParamSelectors",
    "useAdsMessengerIsExistingPostSelector",
    "useAdsMessengerPageWelcomeMessageSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = r("adsCreateSelector"))(
        [
          (e = o("AdsUEditorSelectors")).campaign.bulkByAccessorToJS(
            function (e) {
              return e.targeting.facebook_positions;
            },
          ),
        ],
        function (t) {
          return o(
            "adsUEditorMessengerVisualEditorSelectorUtils",
          ).isFBFeedEnabled(t);
        },
        { name: i.id + ".isFBFeedEnabledSelector" },
      ),
      c = s(
        [
          e.campaign.bulkByAccessorToJS(function (e) {
            return e.targeting.instagram_positions;
          }),
        ],
        function (t) {
          return o(
            "adsUEditorMessengerVisualEditorSelectorUtils",
          ).noIGPlacement(t);
        },
        { name: i.id + ".noIGPlacementSelector" },
      ),
      d = s(
        [
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          o("adsUEditorMessengerVisualEditorSelectorUtils")
            .pageWelcomeMessageBulkSelector,
          e.campaign.bulkByAccessorToJS(function (e) {
            return e.destination_type;
          }),
          e.campaignGroup.bulkByAccessorToJS(function (e) {
            return e.objective;
          }),
          o("adsAdgroupMessageTypeSelector").adsAdgroupMessageTypeSelector,
          o("adsUeditorMessagesAIGenIcebreakersParamSelectors")
            .adsUEditorAdgroupBodyTextSelector,
          o("adsAdgroupMessagesDestinationSectionContainerSelector")
            .optimizationGoalSelector,
        ],
        function (t, n, r, a, i, l, s) {
          return o(
            "adsUEditorMessengerVisualEditorSelectorUtils",
          ).adsUEditorExistingPostPageWelcomeMessageMessage(
            t,
            n,
            r,
            a,
            i,
            l,
            s,
          );
        },
        {
          name:
            i.id + ".adsUEditorExistingPostPageWelcomeMessageMessageSelector",
        },
      ),
      m = s(
        [
          o("useAdsMessengerPageWelcomeMessageSelector")
            .adsUEditorPageWelcomeMessageSelector,
          d,
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          o("adsUEditorAdgroupExistingPostCTAFieldSelector")
            .adsUEditorAdgroupExistingPostCTAFieldSelector,
          r("adsUEditorContentBulkPageIDSelector"),
          r("adsUEditorAccountSelector"),
          r("adsUEditorErrorSpecSelector"),
          r("adsUEditorExistingPostErrorSpecSelector"),
          o("useAdsMessengerIsExistingPostSelector")
            .adsUEditorUseExistingPostSelector,
          r("adsStoreToSelector")(r("AdsMessengerVideoStore")),
          r("adsStoreToSelector")(r("AdsMessengerVideoPreviewStore")),
          r(
            "AdsMessengerPartialAutomatedCreationStateDataProvider",
          ).toFluxSelector(),
          e.campaign.bulkByAccessorToJS(function (e) {
            return e.destination_type;
          }),
          r("adsUEditorHostIDSelector_ASK_AFEI_BEFORE_USING"),
          u,
          c,
          o("adsUEditorPhoneNumberSectionSelector")
            .adsUEditorPhoneNumberSectionSelector,
          r("AdsMessengerOrdersDataProvider").toFluxSelector(),
          o("adsAdgroupMessageTypeSelector").adsAdgroupMessageTypeSelector,
          e.campaignGroup.bulkByAccessorToJS(function (e) {
            return e.is_odax_campaign_group;
          }),
          e.campaignGroup.bulkByAccessorToJS(function (e) {
            return e.objective;
          }),
          e.adgroup.bulkByAccessorToJS(function (e) {
            var t;
            return (t = e.creative) == null || (t = t.branded_content) == null
              ? void 0
              : t.promoted_page_id;
          }),
          o("adsAdgroupMessagesDestinationSectionContainerSelector")
            .optimizationGoalSelector,
        ],
        function (
          t,
          n,
          r,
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
        ) {
          return o(
            "adsUEditorMessengerVisualEditorSelectorUtils",
          ).adsUEditorMessengerVisualEditor(
            t,
            n,
            r,
            a.ctaSelectorData.getValue(),
            i,
            l,
            s,
            u,
            c,
            d,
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
          );
        },
        { name: i.id },
      ),
      p = m;
    l.default = p;
  },
  98,
);
