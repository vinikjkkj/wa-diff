__d(
  "WAWebGetEmojiPathExperimental",
  [],
  function (t, n, r, o, a, i) {
    var e = window.location.origin + "/emoji/v1",
      l = 16,
      s = 0,
      u = 2,
      c = [l, s, u];
    function d(e, t, n, r) {
      return m(e, n, t, "png", r);
    }
    function m(e, t, n, r, o) {
      var a = p(e);
      return f({
        assetVersion:
          n === "APPLE" && t === 160
            ? o == null
              ? void 0
              : o.appleLargeVersion
            : void 0,
        emojiType: n,
        identifier: a + "." + r,
        packaging: "single",
        size: t,
      });
    }
    function p(e) {
      return Array.from(e, function (e) {
        return e.codePointAt(0).toString(16).padStart(6, "0");
      }).join("_");
    }
    function _(e, t, n, r) {
      return f({
        emojiType: e,
        identifier: t + "." + r,
        packaging: "sprite",
        size: n,
      });
    }
    function f(t) {
      var n = t.assetVersion,
        r = t.emojiType,
        o = t.identifier,
        a = t.packaging,
        i = t.size,
        l = n != null ? n : c;
      return [e].concat(l, [a, r.toLowerCase().slice(0, 1), i, o]).join("/");
    }
    ((i.getGlyphExperimentalPath = d), (i.getEmojiSpritesExperimentalPath = _));
  },
  66,
);
