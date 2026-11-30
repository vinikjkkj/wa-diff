__d(
  "AdsUEditorCampaignSetMessagingStructuredLeadSpecReducerPlugin",
  [
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetMessagingStructuredLeadSpecActionFlux",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n = e.setIn(["messaging_structured_lead_spec"], t.spec);
              return t.templateID === void 0
                ? n
                : n.setIn(
                    ["messaging_structured_lead_template_id"],
                    t.templateID,
                  );
            });
          },
          [
            r("AdsUEditorCampaignSetMessagingStructuredLeadSpecActionFlux")
              .actionType,
          ],
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
