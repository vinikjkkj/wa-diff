__d(
  "WAWebBizBroadcastCreateFromLinkedMediaAction",
  [
    "WAWebBizBroadcastCreateFromLinkedMediaJob",
    "WAWebBizBroadcastLinkedAccounts",
    "WAWebFetchWithAdAccountToken",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = { nextCursor: null, photos: [] };
    async function s() {
      var e = m(
        await o(
          "WAWebBizBroadcastLinkedAccounts",
        ).getBizBroadcastLinkedAccounts(),
      );
      if (e.length === 0) return [];
      var t = await d(function (t) {
        return Promise.all(
          e.map(function (e) {
            return o(
              "WAWebBizBroadcastCreateFromLinkedMediaJob",
            ).queryLinkedMediaPreview(t, e);
          }),
        );
      });
      return t.flat();
    }
    async function u(e) {
      var t = await o(
          "WAWebBizBroadcastLinkedAccounts",
        ).getBizBroadcastLinkedAccounts(),
        n = t.fbPageId,
        r = t.igHandle,
        a = n == null ? null : { fbPageId: n, source: "facebook" },
        i = r == null ? null : { igHandle: r, source: "instagram" };
      return d(async function (t) {
        var n = await Promise.all([c(t, e.facebook, a), c(t, e.instagram, i)]),
          r = n[0],
          o = n[1];
        return { facebook: r, instagram: o };
      });
    }
    function c(t, n, r) {
      return n == null
        ? Promise.resolve(null)
        : r == null
          ? Promise.resolve(e)
          : o("WAWebBizBroadcastCreateFromLinkedMediaJob").queryLinkedMediaPage(
              t,
              r,
              n.cursor,
            );
    }
    function d(e) {
      return o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
        function (t) {
          return t.type === "WAA"
            ? e(t.token)
            : Promise.reject(r("err")("No WhatsApp business identity"));
        },
      );
    }
    function m(e) {
      var t = e.fbPageId,
        n = e.igHandle;
      return [].concat(
        t == null ? [] : [{ fbPageId: t, source: "facebook" }],
        n == null ? [] : [{ igHandle: n, source: "instagram" }],
      );
    }
    ((l.fetchCreateFromLinkedMediaPreview = s),
      (l.fetchCreateFromLinkedMediaPages = u));
  },
  98,
);
