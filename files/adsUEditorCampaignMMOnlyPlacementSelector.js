__d(
  "adsUEditorCampaignMMOnlyPlacementSelector",
  [
    "AdsPlacementAPISpecReaderUtils",
    "AdsPlacementAPISpecReaderUtilsShared",
    "AdsUEditorAdgroupMarketingMessagesMessageOnlyUtils",
    "AdsUEditorCampaignSelectors",
    "adsChooseSelector",
    "adsCreateSelector",
    "areAnySelectedCampaignsMarketingMessagesOnlySelectorImplLogic",
    "isAccountEligibleForMessengerMarketingMessages",
    "isMarketingMessagesPlacementOnlyFromPlacementSpec",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = r("adsCreateSelector"))(
        [o("AdsUEditorCampaignSelectors").placementSpecs],
        function (t) {
          return o(
            "areAnySelectedCampaignsMarketingMessagesOnlySelectorImplLogic",
          ).areAnySelectedCampaignsMarketingMessagesOnlySelectorImplLogic(t);
        },
        {
          name:
            i.id + ".areAnySelectedCampaignsMarketingMessagesOnlySelectorImpl",
        },
      );
    function u(e) {
      return e.length === 0
        ? !1
        : e.every(
            o("isMarketingMessagesPlacementOnlyFromPlacementSpec")
              .isMarketingMessagesPlacementOnlyFromPlacementSpec,
          );
    }
    var c = r("adsChooseSelector")(
        function () {
          return (
            o(
              "AdsUEditorAdgroupMarketingMessagesMessageOnlyUtils",
            ).isAdAccountEligibleForMarketingMessagesMessageOnly() ||
            o(
              "isAccountEligibleForMessengerMarketingMessages",
            ).isAccountEligibleForMessengerMarketingMessages()
          );
        },
        s,
        e(
          [],
          function () {
            return !1;
          },
          { name: i.id },
        ),
        !0,
        i.id + ".areAnySelectedCampaignsMarketingMessagesOnlySelector",
      ),
      d = e(
        [o("AdsUEditorCampaignSelectors").placementSpecs],
        function (t) {
          return t.every(function (e) {
            return o("AdsPlacementAPISpecReaderUtils").isActiveWhatsAppPosition(
              e,
              "marketing_messages",
            );
          });
        },
        { name: i.id + ".campaignHasWhatsappMMPlacementSelector" },
      ),
      m = e(
        [o("AdsUEditorCampaignSelectors").placementSpecs],
        function (t) {
          return t.every(function (e) {
            return o(
              "AdsPlacementAPISpecReaderUtilsShared",
            ).isActiveMessengerPosition(e, "marketing_messages");
          });
        },
        { name: i.id + ".campaignHasMessengerMMPlacementSelector" },
      );
    ((l.areAllSelectedCampaignsMarketingMessagesOnlySelectorImplLogic = u),
      (l.areAnySelectedCampaignsMarketingMessagesOnlySelector = c),
      (l.campaignHasWhatsappMMPlacementSelector = d),
      (l.campaignHasMessengerMMPlacementSelector = m));
  },
  98,
);
