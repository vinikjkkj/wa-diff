__d(
  "AdsFBConnectUpsellPostPublishDiagnostics",
  ["BoostedComponentFalcoEvent", "ODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "ads.fb_connect_upsell_post_publish_client";
    function u(t, n, a) {
      var i = a.adAccountID,
        l = a.details,
        u = a.shouldLogEvent,
        c = u === void 0 ? !0 : u,
        d = t + "." + n;
      try {
        (e || (e = o("ODS"))).bumpEntityKey(68, s, d);
      } catch (e) {}
      if (c)
        try {
          r("BoostedComponentFalcoEvent").log(function () {
            return {
              action: "receive",
              ad_account_id: i,
              entry_point: "amd_fb_connect_post_publish",
              event: "fb_connect_upsell_amd_post_publish_diagnostic",
              extra_data: babelHelpers.extends({}, l != null ? l : {}, {
                reason: n,
                stage: t,
              }),
              flow: "create",
              product: "boosted_post",
              side: "client_side",
              step_name: d,
            };
          });
        } catch (e) {}
    }
    ((l.FB_CONNECT_POST_PUBLISH_DIAGNOSTICS_ODS_ENTITY = s),
      (l.logFBConnectPostPublishDiagnostic = u));
  },
  98,
);
