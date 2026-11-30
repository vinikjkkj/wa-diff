__d(
  "AdsUEditorPrivateReplyUtils",
  [
    "AdsUEditorMessagingDestinationUtils",
    "ClickToMessageCTDFeatureGating",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l) {
      var s, u, c, d, m;
      return (r("isFalsey")((s = e.creative) == null ? void 0 : s.object_id) &&
        r("isFalsey")(
          (u = e.creative) == null || (u = u.object_story_spec) == null
            ? void 0
            : u.page_id,
        ) &&
        r("isFalsey")((c = e.creative) == null ? void 0 : c.object_story_id)) ||
        o("AdsUEditorMessagingDestinationUtils").isCTXCTAType(
          (d = e.creative) == null || (d = d.call_to_action) == null
            ? void 0
            : d.type,
        ) ||
        ((m = e.creative) == null ||
        (m = m.asset_feed_spec) == null ||
        (m = m.additional_data) == null
          ? void 0
          : m.is_click_to_message) === !0 ||
        o("AdsUEditorMessagingDestinationUtils").isCTXCTAType(i) ||
        l
        ? !1
        : o("ClickToMessageCTDFeatureGating").isEligibleForCommentToDM(n, t, a);
    }
    function s(e) {
      var t,
        n =
          (t = e.creative) == null || (t = t.asset_feed_spec) == null
            ? void 0
            : t.additional_data;
      return Object.keys(n != null ? n : {}).length === 0 || n == null
        ? !1
        : u(n);
    }
    function u(e) {
      return Object.entries(e).every(function (e) {
        var t = e[0],
          n = e[1];
        return t === "page_private_reply" ||
          (Array.isArray(n) && n.length === 0)
          ? !0
          : n == null;
      });
    }
    ((l.isPrivateRepliesCardSectionEligible = e),
      (l.isAdgroupUsingPRInAssetFeedFromRecord = s));
  },
  98,
);
