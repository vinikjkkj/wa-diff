__d(
  "adsCampaignTemplateFragmentStoreUtils",
  [
    "AdsDraftFragmentStore",
    "AdsDraftFragmentValidateDataManager",
    "AdsLoadStateUtils_LEGACY",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          return o("AdsLoadStateUtils_LEGACY").isLoaded(
            r("AdsDraftFragmentStore").getCached(e),
          );
        })
      );
    }
    async function s(e) {
      await Promise.all(
        e.map(function (e) {
          return r("AdsDraftFragmentValidateDataManager").forceValidationFor(
            r("AdsDraftFragmentStore").getCached(e),
          );
        }),
      );
    }
    ((l.areCampaignTemplateFragmentsLoaded = e),
      (l.revalidateCampaignTemplateFragments = s));
  },
  98,
);
