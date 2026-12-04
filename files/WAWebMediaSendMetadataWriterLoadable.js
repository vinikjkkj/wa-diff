__d(
  "WAWebMediaSendMetadataWriterLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebLazyLoadedRetriable",
    "WAWebMediaProvenanceGates",
    "WAWebMediaTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 5e3,
      d = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebMediaSendMetadataWriter")
          .__setRef("WAWebMediaSendMetadataWriterLoadable")
          .load();
      }, "WAWebMediaSendMetadataWriter"),
      m = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebMediaProvenanceWriteOperation",
        )
          .__setRef("WAWebMediaSendMetadataWriterLoadable")
          .load();
      }, "WAWebMediaProvenanceWriteOperation");
    async function p(t) {
      var n = t.isChannel,
        a = t.media,
        i = t.resolveSystemProvenance,
        l = self.performance.now(),
        u;
      try {
        u = await o("WAPromiseTimeout").promiseTimeout(d(), c);
      } catch (t) {
        var p = self.performance.now();
        return (
          n &&
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[media-sgi] provenance marker not written: metadata writer failed to load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("media-sgi-provenance-marker-failed"),
          _(n, a) &&
            m()
              .then(function (e) {
                var t = e.logMetadataWriterLoadFailure;
                return t({ failedAt: p, isChannel: n, media: a, startedAt: l });
              })
              .catch(function (e) {
                var t = o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[media-sgi] provenance operation logging failed",
                    ])),
                );
                (n ? t.catching(r("getErrorSafe")(e)) : t).sendLogs(
                  "media-sgi-provenance-operation-logging-failed",
                );
              }),
          a
        );
      }
      return u.writeMediaMetadataForSend({
        isChannel: n,
        media: a,
        resolveSystemProvenance: i,
      });
    }
    function _(e, t) {
      try {
        if (!o("WAWebMediaProvenanceGates").isMediaProvenanceLoggingEnabled())
          return !1;
        var n =
          t.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE ||
          t.type === o("WAWebMediaTypes").OUTWARD_TYPES.VIDEO
            ? o("WAWebMediaProvenanceGates").mediaProvenanceMediaType({
                isGif: t.isGif === !0,
                isImage: t.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE,
              })
            : null;
        return o("WAWebMediaProvenanceGates").isMediaProvenanceAllowed(
          e ? "channels" : "messaging",
          n,
        );
      } catch (e) {
        try {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-sgi] provenance operation logging failed",
                ])),
            )
            .sendLogs("media-sgi-provenance-operation-logging-failed");
        } catch (e) {}
        return !1;
      }
    }
    ((l.WRITER_LOAD_DEADLINE_MS = c), (l.writeMediaMetadataForSend = p));
  },
  98,
);
