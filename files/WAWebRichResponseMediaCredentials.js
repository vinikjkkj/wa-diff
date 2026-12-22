__d(
  "WAWebRichResponseMediaCredentials",
  ["WABase64"],
  function (t, n, r, o, a, i, l) {
    var e = 32;
    function s(e) {
      return c(e) && d(e.fileSha256);
    }
    function u(e) {
      var t;
      return c(e) && ((t = e.mediaKeyTimestamp) != null ? t : 0) > 0;
    }
    function c(e) {
      var t = e.directPath,
        n = e.fileEncSha256,
        r = e.mediaKey;
      return t.startsWith("/") && d(r) && d(n);
    }
    function d(t) {
      try {
        var n = o("WABase64").decodeB64(t);
        return n.byteLength === e && o("WABase64").encodeB64(n) === t;
      } catch (e) {
        return !1;
      }
    }
    ((l.hasValidMediaCredentials = s), (l.hasValidUploadCredentials = u));
  },
  98,
);
