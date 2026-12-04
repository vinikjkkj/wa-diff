__d(
  "WAWebGetMediaDownloadByterange",
  [
    "WAAlignChunkLengthsToMultipleOfAesBlockSize",
    "WAWebCryptoCalculateStreamingSidecar",
    "WAWebCryptoDecryptPartialMedia",
    "WAWebIdentityFunction",
    "WAWebMediaPartialVideoSidecarGating",
    "sumBy",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.partialVideoOpts,
        n = e.progressiveJpegOpts,
        a = e.scanCount;
      if (n && a != null) {
        var i = o("WAAlignChunkLengthsToMultipleOfAesBlockSize")
            .alignChunkLengthsToMultipleOfAesBlockSize(n.scanLengths)
            .slice(0, a),
          l = r("sumBy")(i, o("WAWebIdentityFunction").identityFunction);
        return l === 0 ? null : { start: 0, end: l - 1 };
      }
      if (t) {
        var s = t.secondsToDownload,
          u = t.video,
          c = u.duration,
          d = u.size,
          m = (d * s) / c,
          p = 128 * 1024,
          _ = Math.max(m, p),
          f = o(
            "WAWebMediaPartialVideoSidecarGating",
          ).isPartialVideoSidecarCheckEnabled()
            ? o("WAWebCryptoCalculateStreamingSidecar").CHUNK_LENGTH
            : o("WAWebCryptoDecryptPartialMedia").BLOCK_SIZE,
          g = Math.ceil(_ / f);
        return { start: 0, end: g * f - 1 };
      }
      return null;
    }
    l.default = e;
  },
  98,
);
