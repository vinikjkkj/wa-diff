__d(
  "WAKaleidoscopeClassifyRoute",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        allowedMimeTypes: ["video/mp4", "video/quicktime"],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      l = {
        allowedMimeTypes: [
          "image/jpeg",
          "image/png",
          "image/webp",
          "image/gif",
        ],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      s = {
        allowedMimeTypes: [
          "audio/ogg; codecs=opus",
          "audio/m4a",
          "audio/x-m4a",
        ],
        withEnforceStrictMimetypeMatch: !1,
        withMimetypeIgnoreParameters: !1,
        withMimetypeFuzzyMatch: !0,
      },
      u = {
        allowedMimeTypes: ["application/zip", "image/webp", "application/was"],
        withEnforceStrictMimetypeMatch: !0,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !1,
      },
      c = {
        allowedMimeTypes: ["audio/ogg; codecs=opus", "audio/m4a"],
        withEnforceStrictMimetypeMatch: !1,
        withMimetypeIgnoreParameters: !0,
        withMimetypeFuzzyMatch: !0,
      };
    function d(t, n) {
      return t === "audio"
        ? s
        : t === "sticker-pack"
          ? u
          : t === "sound-sticker-audio"
            ? c
            : t === "image"
              ? l
              : t === "video" || t === "gif"
                ? e
                : t === "document"
                  ? {
                      allowedMimeTypes: n != null ? [n] : [],
                      withEnforceStrictMimetypeMatch: !1,
                      withMimetypeIgnoreParameters: !1,
                      withMimetypeFuzzyMatch: !1,
                    }
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })();
    }
    var m = 2,
      p = 4,
      _ = 65536,
      f = 4194304,
      g = 1073741824;
    function h(e, t) {
      var n = t.claimedTypeValidationEnabled,
        r = t.withStreamCheck;
      return (
        (e.withMimetypeIgnoreParameters ? m : 0) +
        (e.withMimetypeFuzzyMatch ? p : 0) +
        (e.withEnforceStrictMimetypeMatch ? _ : 0) +
        (n ? f : 0) +
        (r === !0 ? g : 0)
      );
    }
    ((i.kaleidoscopeClassifyRoute = d), (i.kaleidoscopeClassifyFlags = h));
  },
  66,
);
