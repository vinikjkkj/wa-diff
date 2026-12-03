__d(
  "EncryptedBackupsDYIMediaDownload",
  [
    "EBLogger",
    "EncryptedBackupsDYIMediaManager",
    "EncryptedBackupsDYITypes",
    "MAWDbMsg",
    "MAWGetPriorityFromDownloadEntry",
    "WAHashUtils",
    "WAIsPreviewSupported",
    "WAMediaUtils",
    "WAResultOrError",
    "WAStartMediaDownloadQplFlow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.mediaEntry,
        n = e.mediaOption,
        r = e.plaintextHash,
        a = e.protocolMsgId,
        i = e.sortOrderMs,
        l = o("EncryptedBackupsDYIMediaManager").dyiMediaManager(),
        s = o("EBLogger").EBLogger().tags(["labyrinth_web", "labyrinth_dyi"]),
        u = o("MAWDbMsg").toMsgId(a.chat + "_" + a.externalId + "_m");
      if (u == null)
        return (
          s.mustfix(
            "Failed to construct the msgId from protocolMsgId for media with plaintext hash: %s",
            o("WAHashUtils").sanitisePlaintextHash(r),
          ),
          Promise.resolve(o("WAResultOrError").makeError("missing-media-entry"))
        );
      (o("EncryptedBackupsDYIMediaManager").addMediaEntry(r, u, t),
        o("EncryptedBackupsDYIMediaManager").addMessage(u, a, i));
      var c = "DYIMediaManager",
        d = o("WAStartMediaDownloadQplFlow").startMediaDownloadQplFlow({
          downloadEntry: c,
          msgType: null,
          protocolMsgId: null,
          triggerUIView: null,
        });
      s.debug(
        "Enqueuing DYI media download for media with plaintext hash: %s",
        o("WAHashUtils").sanitisePlaintextHash(r),
      );
      var m = {
          fullSizePlaintextHash: r,
          mediaDownloadFlow: d,
          priority: o(
            "MAWGetPriorityFromDownloadEntry",
          ).getPriorityFromDownloadEntry(c),
        },
        p = !1;
      if (
        n ===
        o("EncryptedBackupsDYITypes").EncryptedBackupsDYIMediaOption
          .PreviewsOnly
      ) {
        var _ = o("WAMediaUtils").decodeMediaEntryData(t),
          f = o("WAIsPreviewSupported").checkPreviewSupport(_),
          g = f[0],
          h = f[1];
        p =
          g !== o("WAIsPreviewSupported").PjpegPreviewSupport.NO ||
          h !== o("WAIsPreviewSupported").DownloadablePreviewSupport.NO;
      }
      var y = p
        ? await l.enqueueDownloadPreview(m)
        : await l.enqueueDownloadFullSize(m);
      return (y.success ? d.endSuccess() : d.endFail(y.error), y);
    }
    l.downloadDYIMedia = e;
  },
  98,
);
