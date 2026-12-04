__d(
  "WAWebBizBroadcastConnectedGallerySource",
  ["WAWebBizBroadcastCreateFromLinkedMediaAction"],
  function (t, n, r, o, a, i, l) {
    var e = "start",
      s = 20,
      u = 5;
    function c() {
      var t = m(),
        n = 0;
      return async function (r, o) {
        r === e && ((t = m()), (n = 0));
        var a = await d(t, o, 0);
        return (
          (n += 1),
          { nextCursor: a.done ? null : String(n), photos: a.photos }
        );
      };
    }
    async function d(e, t, n) {
      var r = _(e);
      return r.photos.length > 0 || r.done || n >= u
        ? r
        : (await p(e, t), d(e, t, n + 1));
    }
    function m() {
      return ["facebook", "instagram"].map(function (e) {
        return {
          buffer: [],
          cursor: null,
          hasMore: !0,
          lastKey: 1 / 0,
          source: e,
        };
      });
    }
    async function p(e, t) {
      var n = e.filter(function (e) {
          return e.hasMore && e.buffer.length < s;
        }),
        r = {};
      for (var a of n)
        r =
          a.source === "facebook"
            ? babelHelpers.extends({}, r, { facebook: { cursor: a.cursor } })
            : babelHelpers.extends({}, r, { instagram: { cursor: a.cursor } });
      var i = await o(
        "WAWebBizBroadcastCreateFromLinkedMediaAction",
      ).fetchCreateFromLinkedMediaPages(r);
      t.throwIfAborted();
      for (var l of n) {
        var u = l.source === "facebook" ? i.facebook : i.instagram;
        for (var c of (d = u == null ? void 0 : u.photos) != null ? d : []) {
          var d,
            m,
            p = Math.min(
              (m = c.createdTime) != null ? m : l.lastKey,
              l.lastKey,
            );
          (l.buffer.push({ key: p, photo: c }), (l.lastKey = p));
        }
        ((l.cursor = u == null ? void 0 : u.nextCursor),
          (l.hasMore = (u == null ? void 0 : u.nextCursor) != null));
      }
    }
    function _(e) {
      var t = Math.max.apply(
          Math,
          e
            .filter(function (e) {
              return e.hasMore;
            })
            .map(function (e) {
              return e.lastKey;
            })
            .concat([-1 / 0]),
        ),
        n = [];
      return (
        e.forEach(function (e, r) {
          var o = e.buffer.filter(function (e) {
            return e.key >= t;
          });
          ((e.buffer = e.buffer.filter(function (e) {
            return e.key < t;
          })),
            n.push.apply(
              n,
              o.map(function (e) {
                return babelHelpers.extends({}, e, { order: r });
              }),
            ));
        }),
        n.sort(function (e, t) {
          return t.key - e.key || e.order - t.order;
        }),
        {
          done: e.every(function (e) {
            return !e.hasMore && e.buffer.length === 0;
          }),
          photos: n.map(function (e) {
            return e.photo;
          }),
        }
      );
    }
    ((l.CONNECTED_GALLERY_START = e), (l.createConnectedGalleryPager = c));
  },
  98,
);
