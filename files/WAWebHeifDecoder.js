__d(
  "WAWebHeifDecoder",
  ["WALogger", "WAWebHeifWebCodecs", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = /^(Invalid HEIF|HEIF WebCodecs)/;
    async function c(t, n) {
      try {
        var r = await o("WAWebHeifWebCodecs").decodeHeifWebCodecs(t, n);
        return (
          r == null &&
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "HEIF OS decoder unavailable or unsupported; using original attachment",
                ])),
            ),
          r
        );
      } catch (e) {
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "HEIF OS decode failed: ",
                "; using original attachment",
              ])),
            d(e),
          ),
          null
        );
      }
    }
    function d(e) {
      var t = r("getErrorSafe")(e),
        n = t.message,
        o = t.name;
      return u.test(n) ? n : "HEIF OS decode failed (" + o + ")";
    }
    l.decodeHeif = c;
  },
  98,
);
