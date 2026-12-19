__d(
  "WAWebBizBroadcastCreateFromWhatsAppMedia",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBizBroadcastHomeMediaErrorUtils",
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastWhatsAppGallerySource",
    "WAWebMediaThumbnailUtils",
    "WAWebMsgGetters",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "whatsapp",
      u = 4,
      c = "start",
      d = 30;
    function m() {
      var t = new Map(),
        n = null,
        a = null,
        i = 0,
        l = 0;
      function s() {
        ((a = null), (l += 1));
      }
      async function u(t) {
        t.throwIfAborted();
        var n = a;
        s();
        var i = l;
        if (n != null && p(n)) {
          var u = await n.source.revalidate(t).catch(function (n) {
            return (
              t.throwIfAborted(),
              o("WAWebBizBroadcastHomeMediaErrorUtils").sendHomeFailureLogs(
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "Failed to revalidate the broadcast media availability scan",
                      ])),
                  )
                  .catching(r("getErrorSafe")(n)),
                "biz-broadcast-media-probe-revalidation-failed",
                n,
              ),
              !1
            );
          });
          if ((t.throwIfAborted(), u && i === l && p(n))) return n.source;
        }
        return o(
          "WAWebBizBroadcastWhatsAppGallerySource",
        ).createWhatsAppGallerySource();
      }
      return {
        getMessage: function (n) {
          var e;
          return n.source === "status" || n.source === "chat"
            ? (e = t.get(n.id)) != null
              ? e
              : o("WAWebBizBroadcastOwnStatusMedia")
                  .getOwnStatusImages()
                  .find(function (e) {
                    return e.id.toString() === n.id;
                  })
            : null;
        },
        hasGalleryItems: async function (t) {
          var e;
          s();
          var n = l,
            r =
              (e = o("WAWebUserUtils").getStableMaybeMeUser()) == null
                ? void 0
                : e.toString(),
            i = o("WATimeUtils").unixTime(),
            u = o(
              "WAWebBizBroadcastWhatsAppGallerySource",
            ).createWhatsAppGallerySource(),
            c = await u.hasItems(t);
          return (
            c &&
              r != null &&
              n === l &&
              (a = { account: r, signal: t, source: u, startedAt: i }),
            c
          );
        },
        invalidateGalleryProbe: s,
        loadPage: async function (r, o) {
          var e = r === c || n == null ? await u(o) : n,
            a = await e.loadNextPage(o);
          (o.throwIfAborted(), e !== n && ((n = e), t.clear(), (i = 0)));
          for (var l of a.items) t.set(l.id.toString(), l);
          return (
            (i += 1),
            { items: _(a.items), nextCursor: a.done ? null : String(i) }
          );
        },
      };
    }
    function p(e) {
      var t,
        n = o("WATimeUtils").unixTime() - e.startedAt;
      return (
        !e.signal.aborted &&
        e.account ===
          ((t = o("WAWebUserUtils").getStableMaybeMeUser()) == null
            ? void 0
            : t.toString()) &&
        n >= 0 &&
        n <= d
      );
    }
    function _(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebMediaThumbnailUtils").getHighestQualityThumbnailUrl(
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
    ((l.WHATSAPP_SECTION_ID = s),
      (l.WHATSAPP_PREVIEW_SIZE = u),
      (l.WHATSAPP_GALLERY_START = c),
      (l.createWhatsAppMediaSession = m),
      (l.toWhatsAppItems = _));
  },
  98,
);
