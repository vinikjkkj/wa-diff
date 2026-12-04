__d(
  "WAWebBizBroadcastCreateFromAttribution",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n = s(e.source);
      return n == null
        ? null
        : t == null
          ? { creationSource: n, isCreateFromPreviewThumbnail: !1 }
          : {
              createFromPreviewThumbnailPosition: t,
              creationSource: n,
              isCreateFromPreviewThumbnail: !0,
            };
    }
    function l(e) {
      return e === "connected-accounts"
        ? "connected"
        : e === "whatsapp"
          ? "whatsapp"
          : null;
    }
    function s(e) {
      return e === "facebook"
        ? "bb_home_create_from_facebook"
        : e === "instagram"
          ? "bb_home_create_from_instagram"
          : e === "status"
            ? "bb_home_create_from_status"
            : e === "chat"
              ? "bb_home_create_from_whatsapp_chats_sent_media"
              : null;
    }
    ((i.getCreateFromAttribution = e), (i.getCreateFromGalleryTarget = l));
  },
  66,
);
