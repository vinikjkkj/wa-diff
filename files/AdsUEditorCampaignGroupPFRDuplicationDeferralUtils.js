__d(
  "AdsUEditorCampaignGroupPFRDuplicationDeferralUtils",
  [
    "AdsCampaignPFRDuplicationDeferralExperimentUtils",
    "AdsUEditorDuplicationDeferredSectionState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        o("AdsUEditorDuplicationDeferredSectionState").isDuplicatedFragment(
          e,
        ) &&
        o(
          "AdsCampaignPFRDuplicationDeferralExperimentUtils",
        ).isCampaignPFRDuplicationDeferralEnabled(t)
      );
    }
    function s(t, n) {
      return t.some(function (t) {
        return t.ad_object_type === "campaign" && e(t.id, n);
      });
    }
    ((l.shouldDeferCampaignGroupPFRForFragmentID = e),
      (l.shouldDeferCampaignGroupPFRForFragments = s));
  },
  98,
);
