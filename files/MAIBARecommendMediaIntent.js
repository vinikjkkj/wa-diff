__d(
  "MAIBARecommendMediaIntent",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "[MAIBA_RECOMMEND_MEDIA]";
    function u(t, n) {
      return (
        e +
        "\n" +
        JSON.stringify({ action: n, draft_id: t, version: 1 }, [
          "version",
          "action",
          "draft_id",
        ])
      );
    }
    function c(t) {
      if (t == null || t.length > 256 || !t.startsWith(e + "\n")) return null;
      try {
        var n = JSON.parse(t.slice(e.length + 1));
        return n == null ||
          typeof n != "object" ||
          Array.isArray(n) ||
          Object.keys(n).sort().join(",") !== "action,draft_id,version" ||
          n.version !== 1 ||
          (n.action !== "press" && n.action !== "retry") ||
          typeof n.draft_id != "string" ||
          !/^[1-9][0-9]{0,19}$/.test(n.draft_id)
          ? null
          : { action: n.action, draft_id: n.draft_id, version: 1 };
      } catch (e) {
        return null;
      }
    }
    function d(e) {
      var t;
      return ((t = c(e)) == null ? void 0 : t.action) === "retry";
    }
    function m(e, t, n) {
      var r = new Map(
          e.map(function (e) {
            return [e.id, e];
          }),
        ),
        o = !1,
        a = t
          .map(function (e) {
            var t = e.addedMedia,
              n = e.adID,
              a = e.selectedTileIDs,
              i = [],
              l = new Set(),
              s = new Set(),
              u = [];
            (a.forEach(function (e) {
              var t = r.get(e);
              if (
                (t == null ? void 0 : t.video_id) != null &&
                t.video_id !== ""
              )
                s.add(t.video_id);
              else if (
                (t == null ? void 0 : t.image_hash) != null &&
                t.image_hash !== ""
              )
                l.add(t.image_hash);
              else if (
                (t == null ? void 0 : t.media_source) === "facebook_page" &&
                t.reuse_status === "needs_import" &&
                t.media_source_id != null &&
                t.post_id != null &&
                t.photo_id != null
              ) {
                o = !0;
                var n = t.photo_id;
                (u.push({
                  page_id: t.media_source_id,
                  photo_id: n,
                  post_id: t.post_id,
                }),
                  i.push("photo:" + n));
              } else if (
                (t == null ? void 0 : t.media_source) === "instagram" &&
                t.reuse_status === "needs_import" &&
                t.media_source_id != null &&
                t.ig_media_id != null
              ) {
                o = !0;
                var a = t.ig_media_id;
                (u.push({ ig_media_id: a, page_id: t.media_source_id }),
                  i.push("ig:" + a + ":"));
              }
            }),
              t == null ||
                t.forEach(function (e) {
                  var t = e.imageHash,
                    n = e.videoID;
                  n != null && n !== ""
                    ? s.add(n)
                    : t != null && t !== "" && l.add(t);
                }));
            var c = { ad_id: n, image_hashes: Array.from(l), photos: u };
            return (
              s.size > 0 && (c.video_ids = Array.from(s)),
              {
                imageKeys: [].concat(c.image_hashes, i),
                payload: c,
                videoKeys: Array.from(s, function (e) {
                  return "video:" + e;
                }),
              }
            );
          })
          .filter(function (e) {
            var t = e.imageKeys,
              n = e.videoKeys;
            return t.length + n.length > 0;
          }),
        i = a
          .filter(function (e) {
            var t = e.imageKeys,
              r = e.payload;
            return n.has(r.ad_id) && t.length > 0;
          })
          .map(function (e) {
            var t = e.payload;
            return t.ad_id;
          });
      return { needsImport: o, selections: a, variants: i };
    }
    function p(t, n, r, o) {
      if (
        (o === void 0 && (o = new Set()),
        t == null || !/^[1-9][0-9]{0,19}$/.test(t))
      )
        return null;
      var a = m(n, r, o),
        i = a.needsImport,
        l = a.selections,
        s = a.variants;
      return i
        ? e +
            "\n" +
            JSON.stringify(
              babelHelpers.extends(
                { action: "add", draft_id: t },
                s.length > 0 ? { generate_variants_for_ad_ids: s } : {},
                {
                  selections: l.map(function (e) {
                    var t = e.payload;
                    return t;
                  }),
                  version: 1,
                },
              ),
            )
        : null;
    }
    function _(e, t, n) {
      n === void 0 && (n = new Set());
      var r = m(e, t, n),
        o = r.selections,
        a = r.variants;
      return {
        perAd: o.map(function (e) {
          var t = e.imageKeys,
            n = e.videoKeys;
          return { imageKeys: t, videoKeys: n };
        }),
        variantAdCount: a.length,
      };
    }
    function f(e, t, n, r) {
      var o,
        a = p((o = c(e)) == null ? void 0 : o.draft_id, t, n, r);
      return a == null
        ? null
        : { displayMessage: String(s._(/*BTDS*/ "")), message: a };
    }
    ((l.RECOMMEND_MEDIA_MARKER = e),
      (l.buildRecommendMediaIntent = u),
      (l.parseRecommendMediaIntent = c),
      (l.isRecommendMediaRetry = d),
      (l.buildRecommendMediaAddIntent = p),
      (l.getRecommendMediaAddMedia = _),
      (l.getRecommendMediaAdd = f));
  },
  226,
);
