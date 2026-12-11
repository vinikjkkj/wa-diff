__d(
  "WAWebBizBroadcastAfterPartyEligibility",
  ["WAWebBizBroadcastAfterPartyCooldown", "WAWebBusinessBroadcastsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        e != null &&
        e.failedCampaignCount === 0 &&
        e.createdCampaignIds.length > 0 &&
        o(
          "WAWebBizBroadcastAfterPartyCooldown",
        ).shouldShowBizBroadcastAfterParty() &&
        o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastSendToMoreAudiencesEnabled()
      );
    }
    l.isBizBroadcastAfterPartyEligible = e;
  },
  98,
);
