__d(
  "AdsPEPublishContextLoggingStoreUtils",
  [
    "AdsAccountStore",
    "AdsAdgroupDraftFragmentStore",
    "AdsAdgroupLiveListStore",
    "AdsCampaignDraftFragmentStore",
    "AdsInterfacesLogger",
    "AdsLoadStateUtils_LEGACY",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("AdsAccountStore").getSelectedAccountID();
      if (t == null || e.length === 0) return null;
      var n = new Set(e),
        o = new Map(),
        a = new Map();
      r("AdsAdgroupDraftFragmentStore")
        .getFragmentsInDraftFor(t)
        .forEach(function (e, t) {
          var i = e.getValue();
          if (i != null) {
            var l = i.getIn(["values", "adset_id", "newValue"]),
              s = typeof l == "string" ? l : i.parentAdObjectID;
            if (s != null) {
              if (n.has(t)) o.set(t, s);
              else if (!r("AdsAdgroupDraftFragmentStore").isDeleted(t)) {
                var u;
                a.set(s, ((u = a.get(s)) != null ? u : 0) + 1);
              }
            }
          }
        });
      var i = new Map();
      e.forEach(function (e) {
        var t = o.get(e);
        if (t != null) {
          var n,
            r = (n = i.get(t)) != null ? n : [];
          (r.push(e), i.set(t, r));
        }
      });
      var l = Array.from(i, function (e) {
        var t,
          n = e[0],
          r = e[1];
        return {
          ads_in_this_publish_ids: r,
          ad_set_id: n,
          live_ads_in_ad_set_count: s(n),
          other_draft_ads_in_ad_set_count: (t = a.get(n)) != null ? t : 0,
        };
      });
      return {
        ads_in_this_publish_total_count: e.length,
        per_ad_set: l,
        publish_type: e.length > 1 ? "MULTI_AD_PUBLISH" : "SINGLE_AD_PUBLISH",
      };
    }
    function s(e) {
      if (r("AdsCampaignDraftFragmentStore").isNew(e)) return 0;
      var t = r("AdsAdgroupLiveListStore").getCachedFor(e);
      if (!o("AdsLoadStateUtils_LEGACY").isLoaded(t)) return null;
      var n = 0;
      return (
        t.list.forEach(function (e) {
          r("AdsAdgroupDraftFragmentStore").isDeleted(e) || n++;
        }),
        n
      );
    }
    function u(e, t) {
      t.per_ad_set.forEach(function (n) {
        var o, a;
        r("AdsInterfacesLogger").log({
          eventName: "ads_preview_hub_creative_variants",
          data:
            ((a = {}),
            (a.custom_event_type = "publish_context"),
            (a.current_action_ads_count = t.ads_in_this_publish_total_count),
            (a.object_ids = [n.ad_set_id]),
            (a.publish_ids = [e]),
            (a.sub_status = [
              t.publish_type,
              "ads_in_this_publish_total_count:" +
                t.ads_in_this_publish_total_count,
              "ads_in_this_publish_in_ad_set_count:" +
                n.ads_in_this_publish_ids.length,
              "live_ads_in_ad_set_count:" +
                ((o = n.live_ads_in_ad_set_count) != null ? o : "unknown"),
              "other_draft_ads_in_ad_set_count:" +
                n.other_draft_ads_in_ad_set_count,
            ]),
            a),
        });
      });
    }
    ((l.getPublishContext = e), (l.logPublishContext = u));
  },
  98,
);
