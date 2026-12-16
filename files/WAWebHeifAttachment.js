__d(
  "WAWebHeifAttachment",
  [
    "WALogger",
    "WAWebFileUtils",
    "WAWebHeifFileType",
    "WAWebMediaGatingUtils",
    "WAWebMimeTypes",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = e.file,
        n = e.fileOrigin,
        r = e.supportsDocument,
        a = await u(t);
      if (a == null) return null;
      var i =
        r &&
        t.size >
          o("WAWebMediaGatingUtils").getUploadLimit(
            o("WAWebFileUtils").FILETYPE.IMAGE,
            n,
          )
          ? o("WAWebFileUtils").FILETYPE.DOCUMENT
          : o("WAWebFileUtils").FILETYPE.IMAGE;
      return { file: t, mimetype: a, type: i };
    }
    async function u(e) {
      var t = e.type || (await c(e));
      return t != null && o("WAWebHeifFileType").isSupportedHeifMimeType(t)
        ? t
        : null;
    }
    async function c(t) {
      try {
        var n;
        return (n = o("WAWebHeifFileType").sniffAttachmentFileType(
          new Uint8Array(
            await o("WAWebFileUtils").blobToArrayBuffer(
              t.slice(0, o("WAWebMimeTypes").MIMETYPE_DETERMINING_LENGTH),
            ),
          ),
        )) == null
          ? void 0
          : n.mime;
      } catch (t) {
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "HEIF MIME detection unavailable",
              ])),
          ),
          null
        );
      }
    }
    ((l.classifyOriginalHeifAttachment = s), (l.getHeifMimeType = u));
  },
  98,
);
