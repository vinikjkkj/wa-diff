__d(
  "AdPreviewRenderSpecExistingPostSelectors",
  [
    "AdsBulkValueUtils",
    "AdsInstagramMediaV2DataProvider",
    "AdsPreviewRenderSpecBaseSelectors",
    "AdsPreviewRenderSpecStaticSelectors",
    "AdsRenderSpecCombiners",
    "AdsUEditorAdgroupBulkSelectors",
    "adsCreateSelector",
    "adsInstagramPostConvertV2MediaToFBPagePost",
    "adsPagePostGetSelector",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = r("adsCreateSelector"))(
        [
          (e = o("AdsPreviewRenderSpecBaseSelectors")).selectExistingPostID,
          r("adsPagePostGetSelector"),
        ],
        function (t, n) {
          return t != null ? n(t) : null;
        },
        { name: i.id + ".selectExistingFacebookPost" },
      ),
      c = s(
        [
          e.selectExistingInstagramPostID,
          r("AdsInstagramMediaV2DataProvider").toFluxSelector(),
        ],
        function (t, n) {
          return t != null ? n.get(t) : null;
        },
        { name: i.id + ".selectExistingInstagramSourceMediaLoadObject" },
      ),
      d = s(
        [c],
        function (t) {
          return t != null && t.hasValueWithoutError()
            ? t.getValueEnforcing()
            : null;
        },
        { name: i.id + ".selectExistingInstagramSourceMedia" },
      ),
      m = s(
        [d],
        function (t) {
          return t != null
            ? r("adsInstagramPostConvertV2MediaToFBPagePost")(t)
            : null;
        },
        { name: i.id + ".selectExistingNormalizedInstagramSourceMedia" },
      ),
      p = s([u, m], o("AdsRenderSpecCombiners").notEmptyCombiner, {
        name: i.id + ".selectExistingPostV2",
      }),
      _ = s(
        [p],
        function (t) {
          return t == null ? void 0 : t.name;
        },
        { name: i.id + ".selectExistingPostHeadline" },
      ),
      f = s(
        [p],
        function (t) {
          var e;
          return (
            (t == null || (e = t.attachments) == null ? void 0 : e.data) || []
          );
        },
        { name: i.id + ".selectAttachments" },
      ),
      g = s([f], r("first"), { name: i.id + ".selectFirstAttachment" }),
      h = s(
        [g],
        function (t) {
          return ["album", "multi_share"].includes(t == null ? void 0 : t.type);
        },
        { name: i.id + ".selectExistingPostIsCarousel" },
      ),
      y = s(
        [g],
        function (t) {
          return (t == null ? void 0 : t.type) === "rich_media_collection";
        },
        { name: i.id + ".selectExistingPostIsCollection" },
      ),
      C = s(
        [p],
        function (t) {
          return t == null ? void 0 : t.description;
        },
        { name: i.id + ".selectExistingPostDescription" },
      ),
      b = s(
        [p],
        function (t) {
          return t == null ? void 0 : t.link;
        },
        { name: i.id + ".selectExistingPostLink" },
      ),
      v = s(
        [p],
        function (t) {
          return t == null ? void 0 : t.message;
        },
        { name: i.id + ".selectExistingPostMessage" },
      ),
      S = s(
        [u, o("AdsUEditorAdgroupBulkSelectors").pageID],
        function (t, n) {
          var e, r;
          return (e = t == null || (r = t.from) == null ? void 0 : r.id) != null
            ? e
            : o("AdsBulkValueUtils").getUniformValue(n);
        },
        { name: i.id + ".selectExistingPostPageID" },
      ),
      R = s(
        [p, e.adsAdgroupSelector],
        function (t, n) {
          var e, r;
          if (
            (n == null || (e = n.creative) == null
              ? void 0
              : e.source_facebook_post_id) != null
          ) {
            var o;
            return (o = n.creative.call_to_action) == null ? void 0 : o.type;
          }
          return t == null || (r = t.call_to_action) == null ? void 0 : r.type;
        },
        { name: i.id + ".selectExistingPostCTA" },
      ),
      L = s(
        [p, e.adsAdgroupSelector],
        function (t, n) {
          var e, r;
          if (
            (n == null || (e = n.creative) == null
              ? void 0
              : e.source_facebook_post_id) != null
          ) {
            var o;
            return (o = n.creative.call_to_action) == null ||
              (o = o.value) == null
              ? void 0
              : o.link;
          }
          return t == null ||
            (r = t.call_to_action) == null ||
            (r = r.value) == null
            ? void 0
            : r.link;
        },
        { name: i.id + ".selectExistingPostCTALink" },
      ),
      E = s(
        [p, e.adsAdgroupSelector],
        function (t, n) {
          var e, r;
          if (
            (n == null || (e = n.creative) == null
              ? void 0
              : e.source_facebook_post_id) != null
          ) {
            var o;
            return (o = n.creative.call_to_action) == null ||
              (o = o.value) == null
              ? void 0
              : o.app_destination;
          }
          return t == null ||
            (r = t.call_to_action) == null ||
            (r = r.value) == null
            ? void 0
            : r.app_destination;
        },
        { name: i.id + ".selectExistingPostCTAAppDestination" },
      ),
      k = s(
        [g],
        function (t) {
          var e;
          return (
            (t == null || (e = t.subattachments) == null ? void 0 : e.data) ||
            []
          );
        },
        { name: i.id + ".selectSubAttachments" },
      ),
      I = s(
        [k, o("AdsPreviewRenderSpecStaticSelectors").selectHasCTALeadGenFormId],
        function (t, n) {
          return t.map(function (e) {
            var t;
            return {
              description: e.description,
              headline: e.title,
              destinationLink: null,
              displayURL: null,
              callToAction: null,
              callToActionType: null,
              hasDynamicLeadGenCallToAction: n,
              media: {
                backgroundColor: null,
                imageCrops: null,
                imageURL:
                  (t = e.media) == null || (t = t.image) == null
                    ? void 0
                    : t.src,
                videoURL: null,
              },
            };
          });
        },
        { name: i.id + ".selectExistingPostCarousel" },
      ),
      T = s([k], r("first"), { name: i.id + ".selectFirstSubattachment" }),
      D = s(
        [T],
        function (t) {
          var e;
          return t == null || (e = t.media) == null || (e = e.image) == null
            ? void 0
            : e.src;
        },
        { name: i.id + ".selectFirstSubattachmentImage" },
      ),
      x = s(
        [p],
        function (t) {
          var e;
          return (e = t == null ? void 0 : t.full_picture) != null
            ? e
            : t == null
              ? void 0
              : t.picture;
        },
        { name: i.id + ".selectExistingPostMainImageUrl" },
      ),
      $ = s([D, x], o("AdsRenderSpecCombiners").notEmptyCombiner, {
        name: i.id + ".selectExistingPostImageUrl",
      });
    ((l.selectExistingPostHeadline = _),
      (l.selectExistingPostIsCarousel = h),
      (l.selectExistingPostIsCollection = y),
      (l.selectExistingPostDescription = C),
      (l.selectExistingPostLink = b),
      (l.selectExistingPostMessage = v),
      (l.selectExistingPostPageID = S),
      (l.selectExistingPostCTA = R),
      (l.selectExistingPostCTALink = L),
      (l.selectExistingPostCTAAppDestination = E),
      (l.selectExistingPostCarousel = I),
      (l.selectExistingPostImageUrl = $));
  },
  98,
);
