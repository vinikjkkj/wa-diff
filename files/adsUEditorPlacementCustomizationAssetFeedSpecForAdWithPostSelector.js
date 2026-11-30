__d(
  "adsUEditorPlacementCustomizationAssetFeedSpecForAdWithPostSelector",
  [
    "AdsAssetFeedSpecForFBPostProvider",
    "AdsAssetFeedSpecForIGPostProvider",
    "AdsInstagramVideoUploaderDataProvider",
    "LoadObject",
    "adsCreateSelector",
    "adsIsPACSupportedForAdWithExistingPost",
    "adsUEditorSelectedAdgroupsSelector",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("LoadObject").withValue(null, { creatorModuleID: i.id }),
      s = r("adsCreateSelector")(
        [
          r("adsUEditorSelectedAdgroupsSelector"),
          r("AdsAssetFeedSpecForFBPostProvider").toFluxSelector(),
          r("AdsAssetFeedSpecForIGPostProvider").toFluxSelector(),
          r("AdsInstagramVideoUploaderDataProvider").toFluxSelector(),
        ],
        function (n, o, a, i) {
          var t,
            l,
            s,
            u,
            c = n.length === 1 ? r("first")(n) : null;
          if (c == null || !r("adsIsPACSupportedForAdWithExistingPost")(c))
            return e;
          var d = c.account_id,
            m = (t = c.creative) == null ? void 0 : t.object_story_id,
            p = (l = c.creative) == null ? void 0 : l.instagram_actor_id,
            _ = (s = c.creative) == null ? void 0 : s.source_instagram_media_id,
            f = (u = c.creative) == null ? void 0 : u.call_to_action;
          return d == null
            ? e
            : _ != null && !i.isProcessing
              ? a.get({ accountID: d, sourceInstagramMediaID: _, cta: f })
              : m == null
                ? e
                : o.get({
                    accountID: d,
                    instagramActorID: p,
                    objectStoryID: m,
                  });
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementCustomizationAssetFeedSpecForAdWithPostSelector",
        },
      ),
      u = s;
    l.default = u;
  },
  98,
);
