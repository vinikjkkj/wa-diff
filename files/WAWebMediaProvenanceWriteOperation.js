__d(
  "WAWebMediaProvenanceWriteOperation",
  [
    "WAWebMediaProvenanceGates",
    "WAWebMediaProvenanceOperationLogger",
    "WAWebMediaTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.isChannel,
        n = e.media,
        r = e.startedAt,
        a =
          n.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE ||
          n.type === o("WAWebMediaTypes").OUTWARD_TYPES.VIDEO
            ? o("WAWebMediaProvenanceGates").mediaProvenanceMediaType({
                isGif: n.isGif === !0,
                isImage: n.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE,
              })
            : null;
      return o(
        "WAWebMediaProvenanceOperationLogger",
      ).startMediaProvenanceOperation({
        isEligible: function () {
          return o("WAWebMediaProvenanceGates").isMediaProvenanceAllowed(
            t ? "channels" : "messaging",
            a,
          );
        },
        mediaType: a,
        operation: "write",
        startedAt: r,
      });
    }
    function s(t) {
      var n = t.failedAt,
        r = t.isChannel,
        a = t.media,
        i = t.startedAt;
      e({ isChannel: r, media: a, startedAt: i }).end(
        o("WAWebMediaProvenanceOperationLogger").failure("platform_error"),
        n,
      );
    }
    ((l.startMediaProvenanceWrite = e), (l.logMetadataWriterLoadFailure = s));
  },
  98,
);
