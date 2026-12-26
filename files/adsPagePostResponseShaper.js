__d(
  "adsPagePostResponseShaper",
  ["invariant", "getPostTypeFromAttachments"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t,
        n,
        o,
        a,
        i,
        l,
        u =
          (t =
            e == null || (n = e.attachments) == null || (n = n.data) == null
              ? void 0
              : n.length) != null
            ? t
            : 0,
        c = e == null || (o = e.attachments) == null ? void 0 : o.data[0],
        d = c == null ? void 0 : c.media_type,
        m = r("getPostTypeFromAttachments")({
          numAttachments: u,
          firstAttachmentMediaType: d,
          isFbStories: (e == null ? void 0 : e.is_fb_stories) === !0,
          firstAttachmentType: c == null ? void 0 : c.type,
        });
      m != null || s(0, 189902);
      var p = m === "event" ? e.message : c == null ? void 0 : c.description;
      return babelHelpers.extends({}, e, {
        caption: c == null ? void 0 : c.title,
        description: p,
        link:
          (a = c == null ? void 0 : c.unshimmed_url) != null
            ? a
            : c == null
              ? void 0
              : c.url,
        name: c == null ? void 0 : c.title,
        object_id: c == null || (i = c.target) == null ? void 0 : i.id,
        postSource: "facebook_post",
        source: c == null || (l = c.media) == null ? void 0 : l.source,
        type: m,
      });
    }
    l.default = e;
  },
  98,
);
