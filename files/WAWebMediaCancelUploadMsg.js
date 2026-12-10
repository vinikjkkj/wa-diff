__d(
  "WAWebMediaCancelUploadMsg",
  ["WAAbortError", "WALogger", "WAWebMediaMmsV4Upload"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new WeakMap();
    function u(e, t) {
      var n;
      if (e != null) {
        var r = (n = s.get(e)) != null ? n : new Set();
        (r.add(t), s.set(e, r));
      }
    }
    function c(e, t) {
      if (e != null) {
        var n;
        (n = s.get(e)) == null || n.delete(t);
      }
    }
    function d(e, t) {
      var n = s.get(e);
      (s.delete(e),
        n == null ||
          n.forEach(function (e) {
            return e.abort(new (o("WAAbortError").AbortError)());
          }),
        o("WAWebMediaMmsV4Upload").cancelUploadMedia(e, t));
    }
    function m(t) {
      t.mediaObject
        ? d(t.mediaObject, "user")
        : o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "id: ",
                  " type: ",
                  "",
                ])),
              t.id.toString(),
              t.type,
            )
            .sendLogs("media-fault: cancelUploadMsg msg without mediaObject");
    }
    ((l.registerUploadRetry = u),
      (l.unregisterUploadRetry = c),
      (l.cancelUploadMedia = d),
      (l.cancelUploadMsg = m));
  },
  98,
);
