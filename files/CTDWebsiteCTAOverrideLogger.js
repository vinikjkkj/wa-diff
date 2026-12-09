__d(
  "CTDWebsiteCTAOverrideLogger",
  [
    "AdCampaignDestination",
    "CTDWelcomeMessageCTAFields",
    "CTWAAGMCTAOwnershipUtils",
    "ClickToMessagingAdsAdoptionLoggingFalcoEvent",
    "I64",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      if (t == null || !/^[1-9]\d{0,18}$/.test(t)) return null;
      var n = (e || (e = o("I64"))).of_string_opt(t);
      return n != null &&
        (e || (e = o("I64"))).gt(n, (e || (e = o("I64"))).zero) &&
        (e || (e = o("I64"))).to_string(n) === t
        ? t
        : null;
    }
    function u(e, t, n, a, i) {
      if (!(e == null || t !== r("AdCampaignDestination").INSTAGRAM_DIRECT)) {
        var l = {
          event: "ctd_wm_cta_manual_override",
          ad_id: s(e),
          ad_account_id: null,
          page_id: s(n),
          extra_data: {
            destination: t,
            surface: "greeting_dialog",
            previous_default_source: o("CTWAAGMCTAOwnershipUtils")
              .AGM_CTA_DEFAULT_SOURCE_VISIT_WEBSITE,
            action:
              a === "url_edit" &&
              i === o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_STATE_OPTED_OUT
                ? "url_clear"
                : a,
            state: i,
            retained_default: "false",
          },
        };
        r("ClickToMessagingAdsAdoptionLoggingFalcoEvent").log(function () {
          return l;
        });
      }
    }
    l.logCTDWebsiteCTAManualOverride = u;
  },
  98,
);
