__d(
  "WAWebBizBroadcastWhatsAppGallerySource",
  [
    "WATimeUtils",
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastSentImageMedia",
    "WAWebMediaThumbnailUtils",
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
        a = s,
        i = !0,
        l = !1,
        u = 1 / 0,
        p = function (t) {
          for (var e of t.filter(m)) {
            var a,
              i = (a = o("WAWebMsgGetters").getFilehash(e)) != null ? a : e,
              l = r.get(i);
            !n.has(i) &&
              (l == null ||
                o("WAWebMsgGetters").getT(e) > o("WAWebMsgGetters").getT(l)) &&
              r.set(i, e);
          }
        },
        _ = async function (n, o) {
          if (!(l || a === 0 || d(Array.from(r.values()), u) >= o)) {
            var e = await t.readPage();
            ((a -= 1),
              (l = e.done),
              (u = e.readUntilT),
              p(e.msgs),
              n.throwIfAborted(),
              await _(n, o));
          }
        };
      return {
        hasItems: async function (t) {
          return (
            t.throwIfAborted(),
            o("WAWebBizBroadcastOwnStatusMedia").getOwnStatusImages().some(m)
              ? !0
              : (await _(t, 1), r.size > 0)
          );
        },
        loadNextPage: async function (d) {
          (i && p(o("WAWebBizBroadcastOwnStatusMedia").getOwnStatusImages()),
            c(r),
            await _(d, e),
            d.throwIfAborted(),
            (i = !1),
            (a = s),
            c(r));
          var t = l ? -1 / 0 : u,
            m = Array.from(r.values())
              .filter(function (e) {
                return o("WAWebMsgGetters").getT(e) >= t;
              })
              .sort(function (e, t) {
                return (
                  o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e)
                );
              })
              .slice(0, e);
          for (var f of m) {
            var g,
              h = (g = o("WAWebMsgGetters").getFilehash(f)) != null ? g : f;
            (n.add(h), r.delete(h));
          }
          return { done: l && r.size === 0, items: m };
        },
        revalidate: function (n) {
          return t.revalidate(Array.from(r.values()), n);
        },
      };
    }
    function c(e) {
      for (var t of e) {
        var n = t[0],
          r = t[1];
        !r.id.remote.isStatus() &&
          (!o("WAWebBizBroadcastSentImageMedia").isCurrentSentImage(r) ||
            !m(r)) &&
          e.delete(n);
      }
    }
    function d(e, t) {
      return e.filter(function (e) {
        return o("WAWebMsgGetters").getT(e) >= t;
      }).length;
    }
    function m(e) {
      return !r("isStringNullOrEmpty")(
        o("WAWebMediaThumbnailUtils").getHighestQualityThumbnailUrl(
          e.mediaData,
        ),
      );
    }
    ((l.WHATSAPP_GALLERY_PAGE_SIZE = e), (l.createWhatsAppGallerySource = u));
  },
  98,
);
