__d(
  "WAWebBizBroadcastCreateFromWhatsAppMedia",
  [
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastWhatsAppGallerySource",
    "WAWebMediaDataUtils",
    "WAWebMsgGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "whatsapp",
      s = 3,
      u = "start";
    function c() {
      var e = new Map(),
        t = null,
        n = 0;
      return {
        getMessage: function (n) {
          var t;
          return n.source === "status" || n.source === "chat"
            ? (t = e.get(n.id)) != null
              ? t
              : o("WAWebBizBroadcastOwnStatusMedia")
                  .getOwnStatusImages()
                  .find(function (e) {
                    return e.id.toString() === n.id;
                  })
            : null;
        },
        loadPage: async function (a, i) {
          (a === u || t == null) &&
            ((t = o(
              "WAWebBizBroadcastWhatsAppGallerySource",
            ).createWhatsAppGallerySource()),
            (n = 0));
          var r = await t.loadNextPage(i);
          for (var l of r.items) e.set(l.id.toString(), l);
          return (
            (n += 1),
            { items: d(r.items), nextCursor: r.done ? null : String(n) }
          );
        },
      };
    }
    function d(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebMediaDataUtils").getHighestQualityThumbnailUrl(
          e.mediaData,
        );
        return t == null || t === ""
          ? []
          : [
              {
                createdAt: o("WAWebMsgGetters").getT(e),
                id: e.id.toString(),
                source: e.id.remote.isStatus() ? "status" : "chat",
                thumbnailUrl: t,
              },
            ];
      });
    }
    ((l.WHATSAPP_SECTION_ID = e),
      (l.WHATSAPP_PREVIEW_SIZE = s),
      (l.WHATSAPP_GALLERY_START = u),
      (l.createWhatsAppMediaSession = c),
      (l.toWhatsAppItems = d));
  },
  98,
);
