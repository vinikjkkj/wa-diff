__d(
  "CTXLeadDefinitionPageChangeMutator",
  ["AdsCampaignRecordAccessors", "AdsMutators", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return function (t) {
        return r("AdsCampaignRecordAccessors").promoted_object.page_id.get(
          t,
        ) === e
          ? t
          : o("AdsMutators").chain(
              function (e) {
                return r(
                  "AdsCampaignRecordAccessors",
                ).messaging_structured_lead_spec.set(r("immutable").List(), e);
              },
              function (e) {
                return r(
                  "AdsCampaignRecordAccessors",
                ).messaging_structured_lead_template_id.set(null, e);
              },
            )(t);
      };
    }
    l.getLeadDefinitionPageChangeMutator = e;
  },
  98,
);
