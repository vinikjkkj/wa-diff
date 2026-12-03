__d(
  "MAWGetBlobDataUrlByMediaIdApi",
  [
    "FBLogger",
    "MAWCreateMaybeAddPointForHeroTracing",
    "MAWCreateMaybeAddPointForMediaRender",
    "MpsMediaEntryCache",
    "MpsMediaManagerV2",
    "WAMediaManager",
    "WAMediaStorageV2Gate",
    "WAStartMediaDownloadQplFlow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t, n, a, i) {
      var e,
        l,
        s = o(
          "MAWCreateMaybeAddPointForMediaRender",
        ).createMaybeAddPointForMediaRender(a),
        u = o(
          "MAWCreateMaybeAddPointForHeroTracing",
        ).createMaybeAddPointForHeroTracing(i);
      s("fetch_blob_api_start", {
        string: {
          call_site: n,
          fetch_by: "plaintextHash",
          media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
        },
      });
      var c = o("WAStartMediaDownloadQplFlow").startMediaDownloadQplFlow({
          downloadEntry: "UILayout",
          e2eePlatform:
            (e = o("MpsMediaEntryCache").getEntry(t)) == null
              ? void 0
              : e.e2eePlatform,
          msgType: null,
          protocolMsgId: null,
          triggerUIView: null,
        }),
        d = o("MpsMediaManagerV2").mpsMediaManager(),
        m = await d.enqueueDownloadFullSizeAndPreview({
          fullSizePlaintextHash: t,
          mediaDownloadFlow: c,
          priority: o("WAMediaManager").MediaTaskPriority.HIGH,
        }).fullsizePromise;
      if (!m.success)
        throw (
          c.endFail(m.error),
          s("fetch_blob_api_fail_no_media_found", {
            string: {
              fetch_blob_api_fail_no_media_found_error: m.error,
              media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
            },
          }),
          r("FBLogger")("messenger_web_media").mustfixThrow(
            "Failed to getBlobDataUrlByPlaintextHash because hash is not in the media db. hash is %s, from %s",
            t,
            n,
          )
        );
      var p = m.value,
        _ = p.source,
        f = p.unvalidatedMimeType,
        g = p.validatedResult,
        h = (l = g.mimeType) != null ? l : f,
        y = new Blob([g.validatedPlaintext], { type: h });
      return (
        c.endSuccess(),
        s("fetch_blob_api_success", {
          bool: { has_blob: y.size > 0 },
          string: {
            media_source: _,
            media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
          },
        }),
        u("fetch_blob_api_success", { media_source: _ }),
        y
      );
    };
    l.getBlobDataUrlByPlaintextHash = e;
  },
  98,
);
