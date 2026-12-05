__d(
  "WAWebGetEmojiPathExperimental",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    var e =
        r("gkx")("26258") && !r("gkx")("30253")
          ? "https://web.whatsapp.com/emoji/v1"
          : window.location.origin + "/emoji/v1",
      s = 16,
      u = 0,
      c = 2,
      d = [s, u, c];
    function m(e, t, n, r) {
      return p(e, n, t, "png", r);
    }
    function p(e, t, n, r, o) {
      var a = _(e);
      return g({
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
    function _(e) {
      return Array.from(e, function (e) {
        return e.codePointAt(0).toString(16).padStart(6, "0");
      }).join("_");
    }
    function f(e, t, n, r) {
      return g({
        emojiType: e,
        identifier: t + "." + r,
        packaging: "sprite",
        size: n,
      });
    }
    function g(t) {
      var n = t.assetVersion,
        r = t.emojiType,
        o = t.identifier,
        a = t.packaging,
        i = t.size,
        l = n != null ? n : d;
      return [e].concat(l, [a, r.toLowerCase().slice(0, 1), i, o]).join("/");
    }
    ((l.getGlyphExperimentalPath = m), (l.getEmojiSpritesExperimentalPath = f));
  },
  98,
);
