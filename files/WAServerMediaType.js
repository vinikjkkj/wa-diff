__d(
  "WAServerMediaType",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [
      "image",
      "sticker",
      "ptt",
      "audio",
      "document",
      "video",
      "gif",
      "ppic",
      "md-app-state",
      "md-msg-hist",
      "kyc-id",
      "template",
      "thumbnail-image",
      "thumbnail-video",
      "thumbnail-gif",
      "thumbnail-document",
      "thumbnail-link",
      "payment-bg-image",
      "novi-video",
      "novi-image",
      "xma-image",
      "biz-cover-photo",
      "preview",
      "newsletter-music-artwork",
      "newsletter-audio",
      "newsletter-document",
      "newsletter-image",
      "newsletter-gif",
      "newsletter-ptt",
      "newsletter-sticker",
      "newsletter-thumbnail-link",
      "newsletter-video",
      "sticker-pack",
      "thumbnail-sticker-pack",
      "music-artwork",
      "group-history",
      "ads-image",
      "ads-video",
      "maiba-file",
    ];
    function l(e) {
      switch (e) {
        case "image":
        case "sticker":
        case "ptt":
        case "audio":
        case "document":
        case "video":
        case "gif":
        case "ppic":
        case "md-app-state":
        case "md-msg-hist":
        case "kyc-id":
        case "thumbnail-image":
        case "thumbnail-video":
        case "thumbnail-gif":
        case "thumbnail-document":
        case "thumbnail-link":
        case "payment-bg-image":
        case "novi-video":
        case "novi-image":
        case "template":
        case "xma-image":
        case "biz-cover-photo":
        case "preview":
        case "newsletter-music-artwork":
        case "newsletter-audio":
        case "newsletter-document":
        case "newsletter-image":
        case "newsletter-gif":
        case "newsletter-ptt":
        case "newsletter-sticker":
        case "newsletter-thumbnail-link":
        case "newsletter-video":
        case "sticker-pack":
        case "thumbnail-sticker-pack":
        case "music-artwork":
        case "group-history":
        case "ads-image":
        case "ads-video":
        case "maiba-file":
          return e;
        default:
          return null;
      }
    }
    ((i.SERVER_MEDIA = e), (i.castToServerMediaType = l));
  },
  66,
);
