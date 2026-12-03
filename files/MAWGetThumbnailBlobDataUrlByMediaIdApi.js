__d(
  "MAWGetThumbnailBlobDataUrlByMediaIdApi",
  [
    "MAWCreateMaybeAddPointForHeroTracing",
    "MAWCreateMaybeAddPointForMediaRender",
    "MWFBLogger",
    "MpsMediaEntryCache",
    "MpsMediaManagerV2",
    "WAHashUtils",
    "WAMediaManager",
    "WAMediaStorageV2Gate",
    "WAStartMediaDownloadQplFlow",
    "blobToDataUri",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = o("MWFBLogger")
        .MWMediaLogger()
        .tags(["getThumbnailBlobDataUrlByMediaId"]);
    function u(e) {
      return e === "signature-expired" || e === "direct-path-undefined";
    }
    var c = async function (n, a, i, l) {
      var t,
        c = o(
          "MAWCreateMaybeAddPointForMediaRender",
        ).createMaybeAddPointForMediaRender(i),
        d = o(
          "MAWCreateMaybeAddPointForHeroTracing",
        ).createMaybeAddPointForHeroTracing(l),
        m = {
          string: {
            description: a,
            fetch_by: "hashedPlaintextHash",
            media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
          },
        };
      (c("fetch_thumbnail_blob_api_start", m),
        s.DEBUG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "Get thumbnail blob for ",
              " from ",
              "",
            ])),
          o("WAHashUtils").sanitisePlaintextHash(n),
          a,
        ));
      var p = o("WAStartMediaDownloadQplFlow").startMediaDownloadQplFlow({
          downloadEntry: "UILayout",
          e2eePlatform:
            (t = o("MpsMediaEntryCache").getEntry(n)) == null
              ? void 0
              : t.e2eePlatform,
          msgType: null,
          protocolMsgId: null,
          triggerUIView: null,
        }),
        _ = o("MpsMediaManagerV2").mpsMediaManager(),
        f = _.enqueueDownloadFullSizeAndPreview({
          fullSizePlaintextHash: n,
          mediaDownloadFlow: p,
          priority: o("WAMediaManager").MediaTaskPriority.HIGH,
        }),
        g = await f.previewPromise;
      if (g.success) {
        var h;
        (p.endSuccess(),
          c(
            "fetch_thumbnail_blob_api_success",
            babelHelpers.extends({}, m, {
              string: babelHelpers.extends({}, m.string, {
                media_source: g.value.source,
              }),
            }),
          ),
          d("fetch_thumbnail_blob_api_success", {
            media_source: g.value.source,
          }));
        var y = g.value.validatedResult.validatedPlaintext,
          C = new Blob([y], {
            type:
              (h = g.value.validatedResult.mimeType) != null
                ? h
                : g.value.unvalidatedMimeType,
          }),
          b = await r("blobToDataUri")(C);
        return b;
      }
      if (g.error !== "preview-not-supported") {
        if (
          (p.endFail(g.error, { string: { failReason: g.error } }), u(g.error))
        )
          return null;
        throw o("MWFBLogger")
          .MPSLogger()
          .mustfixThrow(
            "Failed to getThumbnailBlobDataUrlByHashedPlaintextHash. plaintextHash is %s, from %s, error: %s",
            o("WAHashUtils").sanitisePlaintextHash(n),
            a,
            g.error,
          );
      }
      var v = await f.fullsizePromise;
      if (v.success) {
        var S;
        (p.endSuccess(),
          c(
            "fetch_thumbnail_blob_api_success",
            babelHelpers.extends({}, m, {
              string: babelHelpers.extends({}, m.string, {
                media_source: v.value.source,
              }),
            }),
          ),
          d("fetch_thumbnail_blob_api_success", {
            media_source: v.value.source,
          }));
        var R = v.value.validatedResult.validatedPlaintext,
          L = new Blob([R], {
            type:
              (S = v.value.validatedResult.mimeType) != null
                ? S
                : v.value.unvalidatedMimeType,
          }),
          E = await r("blobToDataUri")(L);
        return E;
      }
      if ((p.endFail(v.error, { string: { failReason: v.error } }), u(v.error)))
        return null;
      throw o("MWFBLogger")
        .MPSLogger()
        .mustfixThrow(
          "Failed to getThumbnailBlobDataUrlByHashedPlaintextHash. plaintextHash is %s, from %s, error: %s",
          o("WAHashUtils").sanitisePlaintextHash(n),
          a,
          v.error,
        );
    };
    l.getThumbnailBlobDataUrlByHashedPlaintextHash = c;
  },
  98,
);
