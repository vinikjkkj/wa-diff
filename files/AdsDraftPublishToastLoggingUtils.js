__d(
  "AdsDraftPublishToastLoggingUtils",
  ["AdsInterfacesLogger", "FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "adsDraftCreateToastCardForPublishComplete";
    function s(e, t, n) {
      return JSON.stringify({
        async_request_set_id: e,
        card_type: t,
        fragment_status_count: n,
      });
    }
    function u(t, n, o) {
      if (o != null)
        try {
          var a;
          r("AdsInterfacesLogger").log({
            eventName: "ads_draft_publish__toast_impression",
            data:
              ((a = {}),
              (a.event_source = e),
              (a.metadata = s(t, o.cardType, n.length)),
              a),
          });
        } catch (e) {
          e instanceof Error
            ? r("FBLogger")("ads")
                .catching(e)
                .warn("Failed to log the publish toast impression")
            : r("FBLogger")("ads").warn(
                "Failed to log the publish toast impression: " + String(e),
              );
        }
    }
    l.logPublishToastImpression = u;
  },
  98,
);
