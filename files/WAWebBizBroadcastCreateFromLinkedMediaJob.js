__d(
  "WAWebBizBroadcastCreateFromLinkedMediaJob",
  [
    "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery.graphql",
    "WAWebBizBroadcastCreateFromLinkedMediaJobQuery.graphql",
    "WAWebRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 264;
    async function c(t, r) {
      var a = await o("WAWebRelayClient").fetchQuery(
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastCreateFromLinkedMediaJobQuery.graphql")),
        babelHelpers.extends({}, m(r), { thumbnail_size: u }),
        { accessToken: t, environmentType: "facebook" },
      );
      return _(p(a == null ? void 0 : a.ctwa_linked_media, r.source), r.source);
    }
    async function d(e, t, a) {
      var i = await o("WAWebRelayClient").fetchQuery(
          s !== void 0
            ? s
            : (s = n(
                "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery.graphql",
              )),
          babelHelpers.extends({}, m(t), { cursor: a, thumbnail_size: u }),
          { accessToken: e, environmentType: "facebook" },
        ),
        l = i == null ? void 0 : i.ctwa_linked_media;
      if (l == null)
        throw r("err")("Linked media page response has no linked media");
      return {
        nextCursor: l.more_results_available === !0 ? l.cursor : null,
        photos: _(p(l, t.source), t.source),
      };
    }
    function m(e) {
      return e.source === "facebook"
        ? { fb_page_id: e.fbPageId, ig_handle: null, source: "FB" }
        : { fb_page_id: null, ig_handle: e.igHandle, source: "IG" };
    }
    function p(e, t) {
      var n =
        t === "facebook"
          ? e == null
            ? void 0
            : e.media
          : e == null
            ? void 0
            : e.ig_media;
      return n != null ? n : [];
    }
    function _(e, t) {
      return e.flatMap(function (e) {
        var n = e.created_time,
          r = e.id,
          o = e.like_count,
          a = e.original,
          i = e.post_id,
          l = e.thumbnail;
        return r == null || a == null || l == null
          ? []
          : [
              {
                createdTime: n,
                id: r,
                likeCount: o,
                originalUrl: a,
                postId: i,
                source: t,
                thumbnailUrl: l,
              },
            ];
      });
    }
    ((l.LINKED_MEDIA_THUMBNAIL_SIZE_PX = u),
      (l.queryLinkedMediaPreview = c),
      (l.queryLinkedMediaPage = d),
      (l.getAccountVariables = m),
      (l.getAccountRows = p),
      (l.toLinkedPhotos = _));
  },
  98,
);
