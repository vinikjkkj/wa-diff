__d(
  "WAWebBizBroadcastWhatsAppGallerySource",
  [
    "WATimeUtils",
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastSentImageMedia",
    "WAWebMediaDataUtils",
    "WAWebMsgGetters",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 30,
      s = 5;
    function u() {
      var t = o("WAWebBizBroadcastSentImageMedia").createSentImageReader(
          o("WATimeUtils").unixTime() -
            o("WAWebBizBroadcastSentImageMedia").SENT_IMAGE_WINDOW_SEC,
        ),
        n = new Set(),
        r = new Map(),
        a = !1,
        i = 1 / 0,
        l = function (t) {
          for (var e of t.filter(d)) {
            var a,
              i = (a = o("WAWebMsgGetters").getFilehash(e)) != null ? a : e,
              l = r.get(i);
            !n.has(i) &&
              (l == null ||
                o("WAWebMsgGetters").getT(e) > o("WAWebMsgGetters").getT(l)) &&
              r.set(i, e);
          }
        };
      l(o("WAWebBizBroadcastOwnStatusMedia").getOwnStatusImages());
      var u = async function (o, d) {
        var n = await t.readPage();
        ((a = n.done),
          (i = n.readUntilT),
          l(n.msgs),
          o.throwIfAborted(),
          !a &&
            d + 1 < s &&
            c(Array.from(r.values()), i) < e &&
            (await u(o, d + 1)));
      };
      return {
        loadNextPage: async function (l) {
          a || (await u(l, 0));
          var t = a ? -1 / 0 : i,
            s = Array.from(r.values())
              .filter(function (e) {
                return o("WAWebMsgGetters").getT(e) >= t;
              })
              .sort(function (e, t) {
                return (
                  o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e)
                );
              })
              .slice(0, e);
          for (var c of s) {
            var d,
              m = (d = o("WAWebMsgGetters").getFilehash(c)) != null ? d : c;
            (n.add(m), r.delete(m));
          }
          return { done: a && r.size === 0, items: s };
        },
      };
    }
    function c(e, t) {
      return e.filter(function (e) {
        return o("WAWebMsgGetters").getT(e) >= t;
      }).length;
    }
    function d(e) {
      return !r("isStringNullOrEmpty")(
        o("WAWebMediaDataUtils").getHighestQualityThumbnailUrl(e.mediaData),
      );
    }
    ((l.WHATSAPP_GALLERY_PAGE_SIZE = e), (l.createWhatsAppGallerySource = u));
  },
  98,
);
