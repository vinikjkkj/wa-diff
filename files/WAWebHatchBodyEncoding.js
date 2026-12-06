__d(
  "WAWebHatchBodyEncoding",
  ["WAWebABProps", "WAWebHatchBoundedStream", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "gzip",
      s = 4194304,
      u = null;
    function c() {
      return (
        u == null &&
          (u =
            d() &&
            o("WAWebABProps").getABPropConfigValue(
              "ai_hatch_gzip_encoding_enabled",
            )
              ? [e]
              : []),
        u
      );
    }
    function d() {
      return typeof DecompressionStream == "function";
    }
    async function m(e) {
      for (
        var t = atob(e), n = new Uint8Array(t.length), r = 0;
        r < t.length;
        r++
      )
        n[r] = t.charCodeAt(r);
      var o = new Blob([n]).stream(),
        a = o.pipeThrough(new DecompressionStream("gzip")),
        i = await p(a);
      return {
        body: JSON.parse(new TextDecoder("utf-8").decode(i)),
        compressedBytes: n.byteLength,
        inflatedBytes: i.byteLength,
      };
    }
    async function p(e) {
      var t = await o("WAWebHatchBoundedStream").readBoundedHatchStream(
          e.getReader(),
          {
            maxBytes: s,
            sizeLimitError: function () {
              return r("err")(
                "inflated hatch response body is over the size cap",
              );
            },
          },
        ),
        n = t.chunks,
        a = t.size,
        i = new Uint8Array(a),
        l = 0;
      for (var u of n) (i.set(u, l), (l += u.byteLength));
      return i;
    }
    function _(e) {
      return e < 2 ? e : Math.pow(2, Math.floor(Math.log2(e)));
    }
    ((l.HATCH_BODY_ENCODING_GZIP = e),
      (l.acceptedHatchResponseEncodings = c),
      (l.inflateHatchResponseBody = m),
      (l.hatchSizeBucket = _));
  },
  98,
);
