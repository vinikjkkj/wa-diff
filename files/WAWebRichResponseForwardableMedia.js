__d(
  "WAWebRichResponseForwardableMedia",
  [
    "WATimeUtils",
    "WAWebMediaUrlAllowlist",
    "WAWebUnifiedResponseUtils",
    "isStringNotNullAndNotWhitespaceOnly",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map([
        ["GenAIEncryptedMediaItem", ["direct_path"]],
        ["GenAIMapItemStaticMap", ["dark_theme_url", "default_url"]],
        ["GenAIMediaItem", ["url", "url_fallback"]],
      ]),
      s =
        /(image|thumbnail|avatar|picture|pic|photo|icon|favicon|logo|cover|poster|video|media|full_size|progressive)_?(url|uri)s?$/i,
      u = /https:\/\/([^/?#\s\"\'()<>[\]]+)/gi,
      c = /^\d+$/,
      d = new WeakMap();
    function m(e, t) {
      var n = t.checkExpiry,
        r = p(e);
      if (r == null) return { ok: !1, reason: "no_media" };
      var o = f(r, { checkExpiry: n });
      return o != null ? { ok: !1, reason: o } : { items: r.items, ok: !0 };
    }
    function p(e) {
      return (d.has(e) || d.set(e, _(e)), d.get(e));
    }
    function _(e) {
      var t = o("WAWebUnifiedResponseUtils")
        .getForwardedViewModels(e)
        .flatMap(function (e) {
          return o("WAWebUnifiedResponseUtils").getPrimitives(e);
        })
        .filter(function (e) {
          var t = e.__typename;
          return o(
            "WAWebUnifiedResponseUtils",
          ).MEDIA_PRIMITIVE_TYPENAMES.includes(t);
        });
      if (t.length === 0) return null;
      var n = o("WAWebUnifiedResponseUtils").getImaginePrimitives(e),
        r = new Set(n);
      return {
        hasOtherMedia:
          t.some(function (e) {
            return !r.has(e);
          }) || g(e, r),
        imagineFacts: n.map(function (e) {
          var t;
          return {
            expiresAtMs:
              (t = e.media) == null ? void 0 : t.expiration_timestamp_ms,
            reason: S(e),
          };
        }),
        items: L(n),
      };
    }
    function f(e, t) {
      var n = e.hasOtherMedia,
        r = e.imagineFacts,
        o = t.checkExpiry;
      if (n) return "unsupported_media";
      for (var a of r) {
        var i = a.expiresAtMs,
          l = a.reason;
        if (l != null) return l;
        if (o && R(i)) return "expired_media";
      }
      return null;
    }
    function g(e, t) {
      if (typeof e == "string") return b(e);
      if (Array.isArray(e))
        return e.some(function (e) {
          return g(e, t);
        });
      if (e == null || typeof e != "object" || t.has(e)) return !1;
      var n = new Map(Object.entries(e));
      return (
        h(n) ||
        Array.from(n).some(function (e) {
          var n = e[0],
            r = e[1];
          return y(n, r) || g(r, t);
        })
      );
    }
    function h(t) {
      var n = t.get("__typename"),
        r = typeof n == "string" ? e.get(n) : null;
      return (
        (r == null
          ? void 0
          : r.some(function (e) {
              return C(t.get(e));
            })) === !0
      );
    }
    function y(e, t) {
      var n = Array.isArray(t) ? t : [t];
      return s.test(e) && n.some(C);
    }
    function C(e) {
      return (
        typeof e == "string" && r("isStringNotNullAndNotWhitespaceOnly")(e)
      );
    }
    function b(e) {
      return Array.from(e.matchAll(u), function (e) {
        var t = e[1];
        return v(t);
      }).some(o("WAWebMediaUrlAllowlist").isMetaMediaHost);
    }
    function v(e) {
      var t = e.slice(e.lastIndexOf("@") + 1).split(":")[0];
      return t.replace(/\.$/, "").toLowerCase();
    }
    function S(e) {
      var t,
        n = (t = e.media) == null ? void 0 : t.url;
      return o("WAWebUnifiedResponseUtils").isAnimateImagineType(e.imagine_type)
        ? "unsupported_media"
        : n == null ||
            n === "" ||
            !o("WAWebUnifiedResponseUtils").isReadyImagine(e)
          ? "media_not_ready"
          : o("WAWebMediaUrlAllowlist").isStrictFirstPartyMediaUrl(n)
            ? null
            : "non_first_party_media";
    }
    function R(e) {
      var t = c.test(e != null ? e : "") ? Number(e) : 0;
      return t > 0 && t <= o("WATimeUtils").unixTimeMs();
    }
    function L(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.media,
          o = r == null ? void 0 : r.url;
        o != null &&
          !t.has(o) &&
          t.set(o, {
            mediaType: "image",
            mimeType: r == null ? void 0 : r.mime_type,
            url: o,
          });
      }
      return Array.from(t.values());
    }
    l.collectForwardableRichResponseMedia = m;
  },
  98,
);
