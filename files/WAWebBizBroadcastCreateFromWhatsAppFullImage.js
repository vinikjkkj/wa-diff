__d(
  "WAWebBizBroadcastCreateFromWhatsAppFullImage",
  [
    "WALogger",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaLoad",
    "WAWebMsgType",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumWebcRmrReasonCode",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n,
        a = (n = t.mediaData) == null ? void 0 : n.filehash;
      if (t.type !== o("WAWebMsgType").MSG_TYPE.IMAGE || a == null || a === "")
        return null;
      var i = !1;
      try {
        if (
          !o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.has(a) &&
          (!o("WAWebUserPrefsGeneral").getAutoDownloadPhotos() ||
            (await t.downloadMedia({
              downloadEvenIfExpensive: !1,
              isUserInitiated: !1,
              rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
                .MSG_RENDER,
              shouldSequenceDownload: !0,
            }),
            !o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.has(a)))
        )
          return null;
        (o(
          "WAWebMediaInMemoryBlobCache",
        ).InMemoryMediaBlobCache.increaseUsageCount(a),
          (i = !0));
        var l = o(
          "WAWebMediaInMemoryBlobCache",
        ).InMemoryMediaBlobCache.getOrCreateURL(a);
        return (
          await o("WAWebMediaLoad").loadImage(l),
          {
            release: function () {
              return o(
                "WAWebMediaInMemoryBlobCache",
              ).InMemoryMediaBlobCache.decreaseUsageCount(a);
            },
            url: l,
          }
        );
      } catch (t) {
        return (
          i &&
            o(
              "WAWebMediaInMemoryBlobCache",
            ).InMemoryMediaBlobCache.decreaseUsageCount(a),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BB Create From full-size WhatsApp image failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    l.loadWhatsAppFullImage = s;
  },
  98,
);
