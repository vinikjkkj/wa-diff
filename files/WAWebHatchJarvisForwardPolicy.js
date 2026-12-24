__d(
  "WAWebHatchJarvisForwardPolicy",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        [/^image\/(?:gif|heic|heif|jpeg|png|webp)$/, "image"],
        [/^video\/(?:mp4|quicktime)$/, "video"],
        [/^audio\/(?:aac|mp4|mpeg|ogg|opus|x-m4a)$/, "audio"],
      ],
      s = /^(?:audio|image|video)\/|^text\/html$|^[^/]*$|\s/,
      u = 10,
      c = /^jarvis-media:\/\/[^\s/?#]\S*$/,
      d = /^(?:[-\w.~:/?#[\]@!$&\'()*+,;=]|%[\dA-Fa-f]{2})*$/,
      m = /^https:\/\/[^/?#]*@/i,
      p = new Set([
        "complimentary_subscription",
        "external_link",
        "generic_list",
        "shopping_results",
        "shopping_results_v2",
        "text_with_button",
      ]),
      _ = new Set([
        "GenAIMarkdownTextUXPrimitive",
        "GenAISearchResultPrimitive",
      ]);
    function f(e, t) {
      if (e.hasInlineWidgets || !C(e)) return null;
      var n = t.unifiedResponse.sections;
      if (n.length === 0) return null;
      var r = [];
      for (var o of n) {
        var a = S(o, t.items);
        if (a == null) return null;
        r.push.apply(r, a);
      }
      return D(r, e.fileMetadata)
        ? null
        : r.filter(function (e, t) {
            return (
              r.findIndex(function (t) {
                var n = t.url;
                return n === e.url;
              }) === t
            );
          });
    }
    function g(e, t, n) {
      var r,
        a,
        i = new Set(
          n.map(function (e) {
            return e.url;
          }),
        ),
        l = [],
        s =
          ((r = e.presentation) == null ? void 0 : r.kind) === "podcast"
            ? (a = o("WAWebHatchJsonReaders").readString(
                e.presentation.data,
                "image_url",
              )) == null
              ? void 0
              : a.trim()
            : null;
      for (var c of t.items.values())
        for (var d of E(c, e.fileMetadata, s))
          if ((i.has(d.url) || (i.add(d.url), l.push(d)), l.length === u))
            return l;
      return l;
    }
    function h(t) {
      var n,
        r,
        o = (n = t == null ? void 0 : t.toLowerCase()) != null ? n : "",
        a =
          (r = e.find(function (e) {
            var t = e[0];
            return t.test(o);
          })) == null
            ? void 0
            : r[1];
      return a != null ? a : s.test(o) ? null : "document";
    }
    function y(e) {
      return d.test(e)
        ? c.test(e) || (o("WAWebHatchUrl").toHttpsUrl(e) === e && !m.test(e))
        : !1;
    }
    function C(e) {
      var t = e.presentation;
      return t == null
        ? !e.isPresentationRow
        : t.kind === "image_options"
          ? v(t.data, e.fileMetadata)
          : t.kind === "internal_link_action_card"
            ? o("WAWebHatchJsonReaders").readString(t.data, "type") ===
              "external_link"
            : t.kind === "podcast"
              ? b(t.data, e.fileMetadata)
              : p.has(t.kind);
    }
    function b(e, t) {
      var n,
        r,
        a,
        i =
          (n = o("WAWebHatchJsonReaders").readString(e, "audio_file")) == null
            ? void 0
            : n.trim();
      if (i == null || o("WAWebHatchJsonReaders").isBlankText(i)) return !1;
      var l = o("WAWebHatchJsonReaders").readString(e, "title"),
        s = t.get(i),
        u =
          (r = s == null ? void 0 : s.mimeType) != null
            ? r
            : s == null || (a = s.encryptedMedia) == null
              ? void 0
              : a.mimeType;
      return (
        l != null &&
        !o("WAWebHatchJsonReaders").isBlankText(l) &&
        h(u) === "audio"
      );
    }
    function v(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readArray(e, "images")) != null
            ? n
            : [];
      return (
        r.length > 0 &&
        r.every(function (e) {
          var n = o("WAWebHatchJsonReaders").readString(e, "path");
          return (
            n != null && !o("WAWebHatchJsonReaders").isBlankText(n) && t.has(n)
          );
        })
      );
    }
    function S(e, t) {
      var n,
        r,
        a = o("WAWebHatchJsonReaders").readObject(e, "view_model"),
        i = o("WAWebHatchJsonReaders").readObject(a, "primitive"),
        l =
          (n = o("WAWebHatchJsonReaders").readString(i, "__typename")) != null
            ? n
            : "";
      if (_.has(l)) return [];
      var s =
        l === "GenAIFilePrimitive"
          ? t.get(
              (r = o("WAWebHatchJsonReaders").readString(i, "url")) != null
                ? r
                : "",
            )
          : null;
      return s != null ? R(s) : null;
    }
    function R(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "media" &&
          "media" in e
        ) {
          var t = e.media;
          return I(t);
        }
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "shopping_cart") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "file" &&
            (e.fileExtension === "htm" || e.fileExtension === "html"))
        )
          return null;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.type === "audio" || e.type === "file") &&
          "file" in e
        ) {
          var n = e.file;
          return I([{ file: n, kind: null }]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.type === "buttons" ||
            e.type === "link_card" ||
            e.type === "list" ||
            e.type === "products")
        )
          return [];
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.type === "avatar_share" ||
            e.type === "idea_card" ||
            e.type === "letter" ||
            e.type === "map" ||
            e.type === "member_browser_task" ||
            e.type === "options" ||
            e.type === "pairing_launcher" ||
            e.type === "pairing_share" ||
            e.type === "payment_handoff")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function L(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "link_card" &&
          "card" in e
        ) {
          var t = e.card;
          return [t.imageUrl].filter(Boolean);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "list" &&
          "list" in e
        ) {
          var n = e.list;
          return []
            .concat(n.rows, n.moreRows)
            .map(function (e) {
              return e.imageUrl;
            })
            .filter(Boolean);
        }
        return [];
      })(e);
    }
    function E(e, t, n) {
      if (e.type === "audio" && n != null) {
        var r,
          o = t.get(n),
          a =
            o === ((r = e.podcast) == null ? void 0 : r.artwork) ? k(o) : null;
        return a != null && !D([a], t)
          ? [
              n === a.url
                ? a
                : babelHelpers.extends({}, a, { thumbnailMetadataKey: n }),
            ]
          : [];
      }
      return L(e)
        .map(function (e) {
          var n = t.get(e);
          return (n == null ? void 0 : n.url) === e ? k(n) : null;
        })
        .filter(Boolean);
    }
    function k(e) {
      return e != null && c.test(e.url) && e.envelopeFilehash != null
        ? T({ file: e, kind: "image" })
        : null;
    }
    function I(e) {
      var t = e.map(T).filter(Boolean);
      return t.length === e.length ? t : null;
    }
    function T(e) {
      var t,
        n,
        r = e.file,
        o = e.kind,
        a =
          (t = r == null ? void 0 : r.mimeType) != null
            ? t
            : r == null || (n = r.encryptedMedia) == null
              ? void 0
              : n.mimeType,
        i = h(a);
      return r == null ||
        !y(r.url) ||
        a == null ||
        i == null ||
        (o != null && o !== i)
        ? null
        : {
            envelopeFilehash: r.envelopeFilehash,
            family: i,
            mimeType: a.toLowerCase(),
            url: r.url,
          };
    }
    function D(e, t) {
      var n = new Set(
          e.map(function (e) {
            return e.url;
          }),
        ),
        r = Array.from(t.values()).filter(function (e) {
          return n.has(e.url);
        });
      return (
        x(e, function (e) {
          return [e.url, e.mimeType.toLowerCase()];
        }) ||
        x(r, function (e) {
          return [e.url, $(e)];
        })
      );
    }
    function x(e, t) {
      var n = new Map();
      for (var r of e) {
        var o,
          a = t(r),
          i = a[0],
          l = a[1];
        if (((o = n.get(i)) != null ? o : l) !== l) return !0;
        n.set(i, l);
      }
      return !1;
    }
    function $(e) {
      var t = e.encryptedMedia,
        n = e.envelopeFilehash;
      return JSON.stringify([
        n,
        t == null ? void 0 : t.mediaKey,
        t == null ? void 0 : t.filehash,
        t == null ? void 0 : t.encFilehash,
        t == null ? void 0 : t.directPath,
        t == null ? void 0 : t.mediaType,
      ]);
    }
    ((l.getHatchJarvisForwardMediaRefs = f),
      (l.getHatchJarvisForwardThumbnailRefs = g),
      (l.hatchJarvisMediaFamily = h),
      (l.isHatchJarvisForwardMediaUrl = y));
  },
  98,
);
