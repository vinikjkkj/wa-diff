__d(
  "MAIBARecommendMediaIntent",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "[MAIBA_RECOMMEND_MEDIA]";
    function u(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = e.ad_name,
        n = e.added,
        r = e.counts,
        o = e.days,
        a = e.error,
        i = e.labels,
        l = e.max,
        s = e.media,
        u = e.product,
        c = e.sources,
        d = e.total,
        m = {};
      if (
        (typeof t == "string" && (m.ad_name = t),
        typeof n == "number" && (m.added = n),
        typeof d == "number" && (m.total = d),
        typeof o == "number" && (m.days = o),
        typeof a == "string" && (m.error = a),
        typeof l == "number" && (m.max = l),
        typeof s == "string" && (m.media = s),
        typeof u == "string" && u !== "" && (m.product = u),
        r != null && typeof r == "object" && !Array.isArray(r))
      ) {
        var p = {};
        for (var _ of Object.entries(r)) {
          var f = _[0],
            g = _[1];
          typeof g == "number" && (p[f] = g);
        }
        m.counts = p;
      }
      return (
        Array.isArray(i) &&
          (m.labels = i.flatMap(function (e) {
            if (
              e == null ||
              typeof e != "object" ||
              typeof e.source != "string" ||
              typeof e.kind != "string"
            )
              return [];
            var t = { kind: e.kind, source: e.source };
            return (
              typeof e.number == "number" && (t.number = e.number),
              typeof e.caption == "string" &&
                e.caption !== "" &&
                (t.caption = e.caption),
              typeof e.ad_name == "string" && (t.ad_name = e.ad_name),
              [t]
            );
          })),
        Array.isArray(c) &&
          (m.sources = c.flatMap(function (e) {
            return e != null &&
              typeof e == "object" &&
              typeof e.source == "string" &&
              typeof e.status == "string"
              ? [{ source: e.source, status: e.status }]
              : [];
          })),
        m
      );
    }
    function c(e) {
      if (typeof e != "string" || e === "") return [];
      var t = null;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return [];
      }
      return Array.isArray(t)
        ? t.flatMap(function (e) {
            return e != null &&
              typeof e == "object" &&
              typeof e.code == "string" &&
              typeof e.text == "string"
              ? [{ code: e.code, params: u(e.params), text: e.text }]
              : [];
          })
        : [];
    }
    function d(e) {
      return JSON.stringify(
        e.map(function (e) {
          return e.text;
        }),
      );
    }
    function m(t, n) {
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
    function p(t) {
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
    function _(e) {
      var t;
      return ((t = p(e)) == null ? void 0 : t.action) === "retry";
    }
    function f(e, t, n) {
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
              l = [],
              s = new Set(),
              u = new Set(),
              c = [],
              d = [];
            (a.forEach(function (e) {
              var t = r.get(e);
              if (
                (t == null ? void 0 : t.video_id) != null &&
                t.video_id !== "" &&
                t.reuse_status === "needs_import" &&
                (t.media_source === "facebook_page" ||
                  t.media_source === "instagram") &&
                t.media_source_id != null &&
                (t.ig_media_id != null || t.post_id != null)
              ) {
                o = !0;
                var n = t.media_source_id,
                  a = t.video_id,
                  m = t.ig_media_id,
                  p = t.post_id;
                (l.push("video:" + a),
                  c.push(
                    m != null
                      ? { ig_media_id: m, page_id: n, video_id: a }
                      : {
                          page_id: n,
                          post_id: p != null ? p : "",
                          video_id: a,
                        },
                  ));
              } else if (
                (t == null ? void 0 : t.video_id) != null &&
                t.video_id !== "" &&
                !(
                  t.reuse_status === "needs_import" &&
                  (t.media_source === "facebook_page" ||
                    t.media_source === "instagram")
                )
              )
                u.add(t.video_id);
              else if (
                (t == null ? void 0 : t.image_hash) != null &&
                t.image_hash !== ""
              )
                s.add(t.image_hash);
              else if (
                (t == null ? void 0 : t.media_source) === "facebook_page" &&
                t.reuse_status === "needs_import" &&
                t.media_source_id != null &&
                t.post_id != null &&
                t.photo_id != null
              ) {
                o = !0;
                var _ = t.photo_id,
                  f = t.fallback_ig_media_id;
                (d.push(
                  babelHelpers.extends(
                    {},
                    f != null
                      ? {
                          fallback: babelHelpers.extends(
                            { ig_media_id: f },
                            t.fallback_photo_id != null
                              ? { photo_id: t.fallback_photo_id }
                              : {},
                          ),
                        }
                      : {},
                    {
                      page_id: t.media_source_id,
                      photo_id: _,
                      post_id: t.post_id,
                    },
                  ),
                ),
                  i.push("photo:" + _));
              } else if (
                (t == null ? void 0 : t.media_source) === "instagram" &&
                t.reuse_status === "needs_import" &&
                t.media_source_id != null &&
                t.ig_media_id != null
              ) {
                o = !0;
                var g = t.ig_media_id,
                  h = t.photo_id;
                (d.push(
                  babelHelpers.extends(
                    { ig_media_id: g, page_id: t.media_source_id },
                    h != null ? { photo_id: h } : {},
                  ),
                ),
                  i.push("ig:" + g + ":" + (h != null ? h : "")));
              }
            }),
              t == null ||
                t.forEach(function (e) {
                  var t = e.imageHash,
                    n = e.videoID;
                  n != null && n !== ""
                    ? u.add(n)
                    : t != null && t !== "" && s.add(t);
                }));
            var m = { ad_id: n, image_hashes: Array.from(s), photos: d };
            return (
              c.length > 0 && (m.reels = c),
              u.size > 0 && (m.video_ids = Array.from(u)),
              {
                imageKeys: [].concat(m.image_hashes, i),
                payload: m,
                videoKeys: [].concat(
                  Array.from(u, function (e) {
                    return "video:" + e;
                  }),
                  l,
                ),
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
    function g(t, n, r, o) {
      if (
        (o === void 0 && (o = new Set()),
        t == null || !/^[1-9][0-9]{0,19}$/.test(t))
      )
        return null;
      var a = f(n, r, o),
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
    function h(e, t, n) {
      n === void 0 && (n = new Set());
      var r = f(e, t, n),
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
    function y(e, t, n, r) {
      var o,
        a = g((o = p(e)) == null ? void 0 : o.draft_id, t, n, r);
      return a == null
        ? null
        : { displayMessage: String(s._(/*BTDS*/ "")), message: a };
    }
    ((l.RECOMMEND_MEDIA_MARKER = e),
      (l.parseMAIBAMediaPickerNotes = c),
      (l.getMAIBAMediaPickerNotesKey = d),
      (l.buildRecommendMediaIntent = m),
      (l.parseRecommendMediaIntent = p),
      (l.isRecommendMediaRetry = _),
      (l.buildRecommendMediaAddIntent = g),
      (l.getRecommendMediaAddMedia = h),
      (l.getRecommendMediaAdd = y));
  },
  226,
);
