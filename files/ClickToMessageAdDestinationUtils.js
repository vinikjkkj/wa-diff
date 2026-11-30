__d(
  "ClickToMessageAdDestinationUtils",
  ["AdCampaignDestination", "ClickToMessageDestinationTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return (
        e != null &&
        o("ClickToMessageDestinationTypes").MESSAGING_APP_DESTINATION_TYPES.has(
          e,
        )
      );
    }
    var u = new Set([
      (e = r("AdCampaignDestination")).MESSAGING_MESSENGER_WHATSAPP,
      e.MESSAGING_INSTAGRAM_DIRECT_MESSENGER,
      e.MESSAGING_INSTAGRAM_DIRECT_WHATSAPP,
      e.MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP,
    ]);
    function c(e) {
      return u.has(e);
    }
    ((l.isClickToMessageAdDestination = s), (l.isMultiDestination = c));
  },
  98,
);
