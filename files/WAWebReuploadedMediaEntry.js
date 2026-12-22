__d(
  "WAWebReuploadedMediaEntry",
  [
    "WAArrayUtils",
    "WAWebComputeRichResponseMediaIdSync",
    "WAWebMimeTypeEssence",
    "WAWebRichResponseForwardMediaTypes",
    "WAWebRichResponseMediaCredentials",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAArrayUtils").groupBy(t, function (e) {
          return e.id;
        }),
        r = [];
      for (var a of e) {
        var i = s(n, a);
        if (!i.found) return { ok: !1, reason: i.reason };
        r.push({ item: a, media: i.media, mimetype: i.mimetype });
      }
      return { entries: r, ok: !0 };
    }
    function s(e, t) {
      var n,
        r,
        a = t.mediaType,
        i = t.mimeType,
        l = t.url,
        s =
          (n = e.get(
            o(
              "WAWebComputeRichResponseMediaIdSync",
            ).computeRichResponseMediaIdSync(l),
          )) != null
            ? n
            : [],
        u = s.length === 1 ? s[0].previewMedia : null;
      if (
        u == null ||
        !o("WAWebRichResponseMediaCredentials").hasValidMediaCredentials(u)
      )
        return { found: !1, reason: "missing_stored_media" };
      var c = o("WAWebMimeTypeEssence").getMimeTypeEssence(
        (r = u.mimetype) != null ? r : i,
      );
      return o("WAWebRichResponseForwardMediaTypes").isForwardableMediaMimetype(
        c,
        a,
      )
        ? { found: !0, media: u, mimetype: c }
        : { found: !1, reason: "unsupported_mimetype" };
    }
    ((l.bindReuploadedMedia = e), (l.findReuploadedMediaEntry = s));
  },
  98,
);
