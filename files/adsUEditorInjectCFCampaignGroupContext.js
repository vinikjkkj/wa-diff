__d(
  "adsUEditorInjectCFCampaignGroupContext",
  ["AdsCFCampaignGroupEditorContext", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("adsCreateStoreSelector")(
        e.getStores(r("AdsCFCampaignGroupEditorContext")),
        function () {
          return e(r("AdsCFCampaignGroupEditorContext"));
        },
        { name: i.id },
      );
    }
    l.default = e;
  },
  98,
);
