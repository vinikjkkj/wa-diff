__d(
  "MAIBAAssetSelectionTypes.flow",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e === "Post" || e === "Reel" || e === "Story";
    }
    function l(e) {
      return e.type === "Campaign" || e.type === "Ad set" || e.type === "Ad";
    }
    function s(e) {
      return e.type === "WhatsApp Business Account";
    }
    function u(e) {
      return e.type === "WhatsApp Message Template";
    }
    ((i.isOrganicContentAssetType = e),
      (i.isAdObjectAsset = l),
      (i.isWABAAsset = s),
      (i.isMessageTemplateAsset = u));
  },
  66,
);
