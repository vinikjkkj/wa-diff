__d(
  "WAWebBizBroadcastRemoteMediaFile",
  ["WAWebFileTypeFromBytes", "WAWebFileUtils", "WAWebMimeTypes", "err"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.fallbackFormat,
        n = e.fileName,
        a = e.mediaType,
        i = e.signal,
        l = e.url,
        s = await window.fetch(l, { signal: i });
      if (!s.ok) throw r("err")("BB remote media download failed");
      var u = await s.blob();
      if (u.size === 0) throw r("err")("BB remote media is empty");
      var c = o("WAWebFileTypeFromBytes").fileTypeFromBytes(
          new Uint8Array(
            await o("WAWebFileUtils").blobToArrayBuffer(
              u.slice(0, o("WAWebMimeTypes").MIMETYPE_DETERMINING_LENGTH),
            ),
          ),
        ),
        d = c != null ? c : t == null ? void 0 : t(u.type);
      if (d == null) throw r("err")("BB remote media format is unknown");
      if (!d.mime.startsWith(a + "/"))
        throw r("err")(
          "BB remote media format does not match its content type",
        );
      var m = new File([u], n + "." + d.ext, { type: d.mime });
      return { file: m, format: d };
    }
    l.fetchRemoteMediaFile = e;
  },
  98,
);
