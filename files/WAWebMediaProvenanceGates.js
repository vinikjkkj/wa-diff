__d(
  "WAWebMediaProvenanceGates",
  ["WALogger", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Set(["image", "video", "gif"]),
      c = new Set(),
      d = ["channels", "messaging"],
      m = null,
      p = null;
    function _(e) {
      var t = e.isGif,
        n = e.isImage;
      return n ? "image" : t ? "gif" : "video";
    }
    function f(e, t) {
      return (
        t != null &&
        g(e).has(t) &&
        o("WAWebABProps").getABPropConfigValue(
          "media_provenance_read_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue("media_provenance_write_enabled")
      );
    }
    function g(e) {
      var t,
        n = o("WAWebABProps").getABPropConfigValue("media_provenance_config"),
        r = v((t = y(n)) == null ? void 0 : t[e]),
        a = r == null ? void 0 : r.media_types;
      if ((r == null ? void 0 : r.enabled) !== !0 || !Array.isArray(a))
        return c;
      var i = new Set(),
        l = !1;
      for (var s of a) {
        if (typeof s != "string") return c;
        u.has(s) ? i.add(s) : (l = !0);
      }
      return (l && h(n), i);
    }
    function h(t) {
      t !== p &&
        ((p = t),
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "media-provenance-gates: media type skipped (unknown_media_type)",
            ])),
        ));
    }
    function y(e) {
      var t = C(e),
        n = t.config,
        r = t.invalidReason;
      return (
        r != null &&
          e !== m &&
          ((m = e),
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "media-provenance-gates: config invalid (",
                ")",
              ])),
            r,
          )),
        n
      );
    }
    function C(e) {
      if (e.trim() === "") return { config: null, invalidReason: null };
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return { config: null, invalidReason: "not_json" };
      }
      var n = v(t);
      if (n == null) return { config: null, invalidReason: "not_object" };
      var r = d.some(function (e) {
        return e in n && !b(n[e]);
      });
      return { config: n, invalidReason: r ? "bad_surface" : null };
    }
    function b(e) {
      var t = v(e);
      if (t == null) return !1;
      var n = t.enabled,
        r = t.media_types;
      return (
        (n === void 0 || typeof n == "boolean") &&
        (r === void 0 ||
          (Array.isArray(r) &&
            r.every(function (e) {
              return typeof e == "string";
            })))
      );
    }
    function v(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    ((l.mediaProvenanceMediaType = _), (l.isMediaProvenanceAllowed = f));
  },
  98,
);
