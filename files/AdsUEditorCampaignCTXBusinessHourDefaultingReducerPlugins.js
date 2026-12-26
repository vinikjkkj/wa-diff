__d(
  "AdsUEditorCampaignCTXBusinessHourDefaultingReducerPlugins",
  ["adsDraftIsApplicationIDPowerEditor", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
        "AdsUEditorCampaignCTXBusinessHourDefaultingDeferredHandler",
      ).__setRef("AdsUEditorCampaignCTXBusinessHourDefaultingReducerPlugins"),
      s = {
        reduce: function (n, o) {
          if (!r("adsDraftIsApplicationIDPowerEditor")(o.adsApplicationID))
            return n;
          var t = Array.from(o.fragments.values()).flatMap(function (e) {
            return e.ad_object_type === "ad_set" && e.ad_object_id != null
              ? [e.ad_object_id]
              : [];
          });
          return (
            t.length === 0 ||
              e.onReady(function (e) {
                return e.applyCTXBusinessHourCreationDefault(t);
              }),
            n
          );
        },
      },
      u = {
        reduce: function (n, r) {
          var t,
            o = r.data,
            a = o.changedParamKeys,
            i = o.params,
            l = Array.from((t = i.selected_adset_ids) != null ? t : []);
          return (
            a.section !== !0 ||
              i.section !== "L2" ||
              l.length === 0 ||
              e.onReady(function (e) {
                return e.applyCTXBusinessHourCreationDefaultForNewCampaigns(l);
              }),
            n
          );
        },
      };
    ((l.AdsUEditorCampaignCTXBusinessHourDraftFragmentCreatedReducerPlugin = s),
      (l.AdsUEditorCampaignCTXBusinessHourRouteUpdateReducerPlugin = u));
  },
  98,
);
