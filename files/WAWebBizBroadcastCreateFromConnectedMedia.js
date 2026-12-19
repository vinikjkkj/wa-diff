__d(
  "WAWebBizBroadcastCreateFromConnectedMedia",
  [
    "WALogger",
    "WAWebBizBroadcastConnectedGallerySource",
    "WAWebBizBroadcastCreateFromLinkedMediaAction",
    "WAWebBizBroadcastHomeCreateFromStrings",
    "WAWebBizBroadcastHomeMediaErrorUtils",
    "WAWebBusinessBroadcastsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "connected-accounts",
      u = 4,
      c = null,
      d = null,
      m = new WeakMap();
    async function p() {
      var t = _();
      try {
        var n = await t.photos;
        n.length === 0 && y(t);
        var r = b();
        r.remember(n);
        var a = C(n),
          i = r.takeNewPosts(a);
        return i.length === 0
          ? null
          : {
              getPhoto: function (n) {
                var e, o;
                return (e = r.getPhoto(n)) != null
                  ? e
                  : (o = m.get(t)) == null
                    ? void 0
                    : o.photosByKey.get(v(n));
              },
              section: {
                id: s,
                items: i,
                pagination: {
                  cursor: o("WAWebBizBroadcastConnectedGallerySource")
                    .CONNECTED_GALLERY_START,
                  loadPage: function (n, r) {
                    return g(t, n, r);
                  },
                },
                title: o(
                  "WAWebBizBroadcastHomeCreateFromStrings",
                ).getConnectedAccountsMediaTitle(),
              },
            };
      } catch (n) {
        return (
          y(t),
          o("WAWebBizBroadcastHomeMediaErrorUtils").sendHomeFailureLogs(
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BB Create From Connected preview failed (",
                  ")",
                ])),
              o("WAWebBizBroadcastHomeMediaErrorUtils").getMediaFailureCategory(
                n,
              ),
            ),
            "bb-create-from-connected-preview-failed",
            n,
          ),
          null
        );
      } finally {
        d === t && (d = null);
      }
    }
    function _() {
      if (d != null) return d;
      var e = Date.now();
      return (
        (c == null || !f(c, e)) &&
          ((c = {
            fetchedAtMs: e,
            photos: o(
              "WAWebBizBroadcastCreateFromLinkedMediaAction",
            ).fetchCreateFromLinkedMediaPreview(),
          }),
          (d = c)),
        c
      );
    }
    function f(e, t) {
      var n = t - e.fetchedAtMs;
      return (
        n >= 0 &&
        n <
          o(
            "WAWebBusinessBroadcastsGatingUtils",
          ).getBizBroadcastCreateFromMinRefreshIntervalMs()
      );
    }
    async function g(e, t, n) {
      var r,
        a,
        i = h(e, t);
      if (
        t ===
          o("WAWebBizBroadcastConnectedGallerySource")
            .CONNECTED_GALLERY_START &&
        i.loaded != null
      )
        return i.loaded;
      var l = await i.loadPage(t, n),
        s = [];
      for (var u of l.photos) {
        var c = v(u);
        i.photosByKey.has(c) ||
          (i.photosByKey.set(c, u),
          s.push(
            babelHelpers.extends({}, S(u), {
              postKey: u.postId == null ? void 0 : R(u),
            }),
          ));
      }
      return (
        (i.loaded = {
          items: [].concat(
            (r = (a = i.loaded) == null ? void 0 : a.items) != null ? r : [],
            s,
          ),
          nextCursor: l.nextCursor,
        }),
        { items: s, nextCursor: l.nextCursor }
      );
    }
    function h(e, t) {
      var n = m.get(e);
      if (
        n != null &&
        (t !==
          o("WAWebBizBroadcastConnectedGallerySource")
            .CONNECTED_GALLERY_START ||
          f(e, Date.now()))
      )
        return n;
      var r = {
        loaded: null,
        loadPage: o(
          "WAWebBizBroadcastConnectedGallerySource",
        ).createConnectedGalleryPager(),
        photosByKey: new Map(),
      };
      return (m.set(e, r), r);
    }
    function y(e) {
      c === e && (c = null);
    }
    function C(e) {
      var t = e
          .map(function (e, t) {
            return { index: t, photo: e };
          })
          .sort(function (e, t) {
            return L(e.photo, t.photo) || e.index - t.index;
          }),
        n = new Set(),
        r = [];
      for (var o of t) {
        var a = o.photo,
          i = R(a);
        if ((n.has(i) || (n.add(i), r.push(a)), r.length === u)) break;
      }
      return r;
    }
    function b() {
      var e = new Map(),
        t = new Map(),
        n = new Set(),
        r = function (n) {
          var e;
          return (e = t.get(n)) != null ? e : [];
        };
      return {
        getPhoto: function (n) {
          return e.get(v(n));
        },
        remember: function (o) {
          for (var n of o) {
            var a = v(n);
            if (!e.has(a)) {
              e.set(a, n);
              var i = R(n);
              t.set(i, [].concat(r(i), [n]));
            }
          }
        },
        takeNewPosts: function (t) {
          return t
            .filter(function (e) {
              var t = R(e),
                r = !n.has(t);
              return (n.add(t), r);
            })
            .map(function (e) {
              var t = R(e);
              return r(t).length > 1
                ? babelHelpers.extends({}, S(e), {
                    post: {
                      key: t,
                      loadPhotos: function () {
                        return Promise.resolve(r(t).map(S));
                      },
                    },
                  })
                : S(e);
            });
        },
      };
    }
    function v(e) {
      return e.source + ":" + e.id;
    }
    function S(e) {
      return {
        createdAt: e.createdTime,
        id: e.id,
        source: e.source,
        thumbnailUrl: e.thumbnailUrl,
      };
    }
    function R(e) {
      var t;
      return e.source + "-post:" + ((t = e.postId) != null ? t : e.id);
    }
    function L(e, t) {
      return e.likeCount == null || t.likeCount == null
        ? (e.likeCount == null ? 1 : 0) - (t.likeCount == null ? 1 : 0)
        : t.likeCount - e.likeCount;
    }
    ((l.CONNECTED_SECTION_ID = s),
      (l.CONNECTED_PREVIEW_SIZE = u),
      (l.loadConnectedMedia = p),
      (l.pickConnectedPreview = C),
      (l.getConnectedMediaKey = v));
  },
  98,
);
