__d(
  "WAWebMediaProvenanceWriteOperation",
  [
    "WAWebMediaOpaqueData",
    "WAWebMediaProvenanceGates",
    "WAWebMediaProvenanceOperationLogger",
    "WAWebMediaProvenanceSizeBucket",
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
        sizeBucket: o(
          "WAWebMediaProvenanceSizeBucket",
        ).mediaProvenanceSizeBucket(s(n)),
        startedAt: r,
      });
    }
    function s(e) {
      var t = e.mediaBlob;
      if (t instanceof r("WAWebMediaOpaqueData")) {
        var n;
        return (n = t.getBlob()) == null ? void 0 : n.size;
      }
      return t instanceof Blob ? t.size : null;
    }
    function u(t) {
      var n = t.failedAt,
        r = t.isChannel,
        a = t.media,
        i = t.startedAt;
      e({ isChannel: r, media: a, startedAt: i }).end(
        o("WAWebMediaProvenanceOperationLogger").failure("platform_error"),
        n,
      );
    }
    ((l.startMediaProvenanceWrite = e), (l.logMetadataWriterLoadFailure = u));
  },
  98,
);
