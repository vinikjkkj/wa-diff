__d(
  "WAWebMediaGatingShouldClearDownloadedBlobs",
  ["WAWebMmsMediaTypes", "WAWebMmsMsgMediaType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      try {
        return (
          o("WAWebMmsMsgMediaType").getMsgMediaType(e) ===
          o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT
        );
      } catch (e) {
        return !1;
      }
    }
    l.default = e;
  },
  98,
);
