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
        y(e).has(t) &&
        o("WAWebABProps").getABPropConfigValue(
          "media_provenance_read_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue("media_provenance_write_enabled")
      );
    }
    function g(e) {
      return v(e).invalidReason != null;
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "media_provenance_logging_messaging_enabled",
      );
    }
    function y(e) {
      var t,
        n = o("WAWebABProps").getABPropConfigValue("media_provenance_config"),
        r = R((t = b(n)) == null ? void 0 : t[e]),
        a = r == null ? void 0 : r.media_types;
      if ((r == null ? void 0 : r.enabled) !== !0 || !Array.isArray(a))
        return c;
      var i = new Set(),
        l = !1;
      for (var s of a) {
        if (typeof s != "string") return c;
        u.has(s) ? i.add(s) : (l = !0);
      }
      return (l && C(n), i);
    }
    function C(t) {
      t !== p &&
        ((p = t),
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "media-provenance-gates: media type skipped (unknown_media_type)",
            ])),
        ));
    }
    function b(e) {
      var t = v(e),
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
    function v(e) {
      if (e.trim() === "") return { config: null, invalidReason: null };
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return { config: null, invalidReason: "not_json" };
      }
      var n = R(t);
      if (n == null) return { config: null, invalidReason: "not_object" };
      var r = d.some(function (e) {
        return e in n && !S(n[e]);
      });
      return { config: n, invalidReason: r ? "bad_surface" : null };
    }
    function S(e) {
      var t = R(e);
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
    function R(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    ((l.mediaProvenanceMediaType = _),
      (l.isMediaProvenanceAllowed = f),
      (l.isMediaProvenanceConfigMalformed = g),
      (l.isMediaProvenanceLoggingEnabled = h));
  },
  98,
);
