__d(
  "AdsSABRCTACreationSessionLifecycleLoggerPlugins",
  ["AdsCreationSession", "AdsSABRCTAMediaShadowSession", "AdsToggleSource"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function () {
          return o("AdsCreationSession").endCreationSession();
        },
      },
      s = {
        log: function (t) {
          var e,
            n,
            a,
            i = t.data,
            l = i.context,
            s = i.params,
            u = Array.from((e = s.selected_ad_ids) != null ? e : []),
            c = Array.from((n = s.selected_adset_ids) != null ? n : []),
            d = Array.from((a = s.selected_campaign_ids) != null ? a : []);
          o("AdsSABRCTAMediaShadowSession").updateShadowCreationRoute(
            s.tray,
            [].concat(u, c, d),
            l.toggleSource,
            l.shouldEditorBeHidden === !0,
            s.treenav === !0 &&
              s.section === "L3" &&
              l.toggleSource === r("AdsToggleSource").table_cell &&
              u.length === 0 &&
              c.length === 0 &&
              d.length > 0,
          );
        },
      },
      u = {
        log: function () {
          return o(
            "AdsSABRCTAMediaShadowSession",
          ).cancelCreationBeforeCompletion();
        },
      },
      c = {
        log: function () {
          return o("AdsCreationSession").endCreationSession();
        },
      },
      d = {
        log: function () {
          return o("AdsCreationSession").endCreationSession();
        },
      };
    ((l.onNewCreateFlow = e),
      (l.onRoute = s),
      (l.onCancelBeforeCompletion = u),
      (l.onPublishAttempt = c),
      (l.onPublishComplete = d));
  },
  98,
);
