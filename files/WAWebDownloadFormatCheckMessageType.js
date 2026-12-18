__d(
  "WAWebDownloadFormatCheckMessageType",
  ["$InternalEnum", "WAWebMmsMediaTypes", "WAWebMsgType"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum")({
        Text: 0,
        Image: 1,
        Audio: 2,
        Video: 3,
        Document: 9,
        AnimatedGif: 13,
        Sticker: 20,
        Product: 23,
        HistorySyncNotification: 35,
        ViewOnceImage: 42,
        ViewOnceVideo: 43,
        InteractiveImageMessage: 57,
        WaffleImage: 59,
        WaffleVideo: 60,
        PaymentBackgroundImg: 65,
        PushToVideo: 81,
        ViewOnceAudio: 82,
        StickerPack: 105,
        InteractiveGif: 111,
        GroupHistoryBundle: 117,
        InstantImage: 155,
        InstantVideo: 156,
      }),
      u = new Map([
        [(e = o("WAWebMmsMediaTypes")).MEDIA_TYPES.AUDIO, s.Audio],
        [e.MEDIA_TYPES.NEWSLETTER_AUDIO, s.Audio],
        [e.MEDIA_TYPES.PTT, s.Audio],
        [e.MEDIA_TYPES.NEWSLETTER_PTT, s.Audio],
        [e.MEDIA_TYPES.IMAGE, s.Image],
        [e.MEDIA_TYPES.THUMBNAIL_IMAGE, s.Image],
        [e.MEDIA_TYPES.NEWSLETTER_IMAGE, s.Image],
        [e.MEDIA_TYPES.BIZ_COVER_PHOTO, s.Image],
        [e.MEDIA_TYPES.NATIVE_AD_IMAGE, s.Image],
        [e.MEDIA_TYPES.MUSIC_ARTWORK, s.Image],
        [e.MEDIA_TYPES.NEWSLETTER_MUSIC_ARTWORK, s.Image],
        [e.MEDIA_TYPES.VIDEO, s.Video],
        [e.MEDIA_TYPES.THUMBNAIL_VIDEO, s.Video],
        [e.MEDIA_TYPES.NEWSLETTER_VIDEO, s.Video],
        [e.MEDIA_TYPES.NATIVE_AD_VIDEO, s.Video],
        [e.MEDIA_TYPES.DOCUMENT, s.Document],
        [e.MEDIA_TYPES.THUMBNAIL_DOCUMENT, s.Document],
        [e.MEDIA_TYPES.NEWSLETTER_DOCUMENT, s.Document],
        [e.MEDIA_TYPES.MAIBA_FILE, s.Document],
        [e.MEDIA_TYPES.GIF, s.AnimatedGif],
        [e.MEDIA_TYPES.NEWSLETTER_GIF, s.AnimatedGif],
        [e.MEDIA_TYPES.STICKER, s.Sticker],
        [e.MEDIA_TYPES.NEWSLETTER_STICKER, s.Sticker],
        [e.MEDIA_TYPES.STICKER_PACK, s.StickerPack],
        [e.MEDIA_TYPES.THUMBNAIL_STICKER_PACK, s.StickerPack],
        [e.MEDIA_TYPES.NEWSLETTER_STICKER_PACK, s.StickerPack],
        [e.MEDIA_TYPES.PTV, s.PushToVideo],
        [e.MEDIA_TYPES.NEWSLETTER_PTV, s.PushToVideo],
        [e.MEDIA_TYPES.THUMBNAIL_LINK, s.Text],
        [e.MEDIA_TYPES.NEWSLETTER_THUMBNAIL_LINK, s.Text],
        [e.MEDIA_TYPES.PRODUCT, s.Product],
        [e.MEDIA_TYPES.HISTORY_SYNC, s.HistorySyncNotification],
        [e.MEDIA_TYPES.PAYMENT_BG_IMAGE, s.PaymentBackgroundImg],
        [e.MEDIA_TYPES.WAFFLE_IMAGE, s.WaffleImage],
        [e.MEDIA_TYPES.WAFFLE_VIDEO, s.WaffleVideo],
        [e.MEDIA_TYPES.GROUP_HISTORY, s.GroupHistoryBundle],
      ]);
    function c(e) {
      var t = e.isGif,
        n = e.isNewsletterStatusThumbnail,
        r = e.isViewOnce,
        o = e.mediaType,
        a = e.msgType,
        i = u.get(o);
      return i == null ? null : n ? s.Image : r === !0 ? d(i) : m(i, a, t);
    }
    function d(e) {
      return e === s.Image
        ? s.ViewOnceImage
        : e === s.Video
          ? s.ViewOnceVideo
          : e === s.Audio
            ? s.ViewOnceAudio
            : e;
    }
    function m(e, t, n) {
      return (function (t) {
        return Array.isArray(t) &&
          t.length === 2 &&
          t[0] === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
          t[1] === s.Image
          ? s.InteractiveImageMessage
          : Array.isArray(t) &&
              t.length === 2 &&
              t[0] === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
              t[1] === s.Video &&
              n
            ? s.InteractiveGif
            : Array.isArray(t) &&
                t.length === 2 &&
                t[0] === o("WAWebMsgType").MSG_TYPE.INSTANT_IMAGE &&
                t[1] === s.Image
              ? s.InstantImage
              : Array.isArray(t) &&
                  t.length === 2 &&
                  t[0] === o("WAWebMsgType").MSG_TYPE.INSTANT_VIDEO &&
                  t[1] === s.Video
                ? s.InstantVideo
                : Array.isArray(t) &&
                    t.length === 2 &&
                    t[0] === o("WAWebMsgType").MSG_TYPE.PTV &&
                    t[1] === s.Video
                  ? s.PushToVideo
                  : Array.isArray(t) && t.length === 2 && t[1] === s.Video && n
                    ? s.AnimatedGif
                    : e;
      })([t, e]);
    }
    l.androidMessageType = c;
  },
  98,
);
