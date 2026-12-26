__d(
  "AdStudiesImpactingReloadStudyReducerPlugins",
  [
    "AdsAccountStore",
    "adsMgmtCampaignGroupSelectedIdsByLevelSelector",
    "adsMgmtCampaignSelectedIdsByLevelSelector",
    "adsTALGetDraftVariantAdObjectIDsInFreeformTestSelector",
    "isValidID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = 2 * e,
      u = function (t) {
        var e = t.adObjectIDsToCheck,
          n = t.state,
          a = r("AdsAccountStore").getSelectedAccountID();
        if (a != null && r("isValidID")(a)) {
          var i = o(
            "adsTALGetDraftVariantAdObjectIDsInFreeformTestSelector",
          ).adsTALGetDraftVariantAdObjectIDsInFreeformTestSelector();
          if (i.size > 0 && e.length > 0) {
            var l,
              u =
                ((l = e.filter(function (e) {
                  return i.has(e);
                })) != null
                  ? l
                  : []
                ).length > 0;
            u &&
              window.setTimeout(function () {
                n.get({
                  adAccountID: a,
                  filter: "All",
                  shouldLoadAllAtOnce: !0,
                  shouldReload: u,
                });
              }, s);
          }
        }
      },
      c = {
        reduce: function (t, n) {
          var e, r;
          return (
            u({
              adObjectIDsToCheck:
                (e =
                  (r = n.response.fragment_statuses) == null
                    ? void 0
                    : r.data.map(function (e) {
                        return e.ad_object_id;
                      })) != null
                  ? e
                  : [],
              state: t,
            }),
            t
          );
        },
      },
      d = {
        reduce: function (t, n) {
          return (
            u({
              adObjectIDsToCheck: n.campaignGroupIDs.concat(n.campaignIDs),
              state: t,
            }),
            t
          );
        },
      },
      m = {
        reduce: function (t, n) {
          return (
            u({
              adObjectIDsToCheck: r(
                "adsMgmtCampaignGroupSelectedIdsByLevelSelector",
              )().concat(r("adsMgmtCampaignSelectedIdsByLevelSelector")()),
              state: t,
            }),
            t
          );
        },
      };
    ((l.AdStudiesImpactingAdStudiesDraftPublishCompleteReducerPlugin = c),
      (l.AdStudiesImpactingAdStudiesDraftRevertReducerPlugin = d),
      (l.AdStudiesImpactingAdStudiesDraftRevertSelectedAdObjectReducerPlugin =
        m));
  },
  98,
);
