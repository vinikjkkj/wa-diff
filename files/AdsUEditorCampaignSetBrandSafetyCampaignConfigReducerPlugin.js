__d(
  "AdsUEditorCampaignSetBrandSafetyCampaignConfigReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetBrandSafetyCampaignConfigActionFlux",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            var n = t.brandSafetyCampaignConfig,
              a = t.campaignIDs;
            return o("AdsMutators").mutateEach(e, a, function (e) {
              var t = r("AdsCampaignRecordAccessors").brand_safety_config,
                o = e;
              return (
                n.comment_moderation_filter !== void 0 &&
                  (o = t.comment_moderation_filter.set(
                    n.comment_moderation_filter,
                  )(o)),
                n.fb_comment_moderation_filter !== void 0 &&
                  (o = t.fb_comment_moderation_filter.set(
                    n.fb_comment_moderation_filter,
                  )(o)),
                n.ig_comment_moderation_filter !== void 0 &&
                  (o = t.ig_comment_moderation_filter.set(
                    n.ig_comment_moderation_filter,
                  )(o)),
                n.threads_comment_moderation_filter !== void 0 &&
                  (o = t.threads_comment_moderation_filter.set(
                    n.threads_comment_moderation_filter,
                  )(o)),
                o
              );
            });
          },
          o("AdsUEditorCampaignSetBrandSafetyCampaignConfigActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
