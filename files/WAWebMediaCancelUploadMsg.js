__d(
  "WAWebMediaCancelUploadMsg",
  [
    "WAAbortError",
    "WALogger",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaUploadCancellationDiagnostics",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new WeakMap();
    function u(e) {
      var t = e.controller,
        n = e.mediaObject,
        r = e.pairedMediaType,
        o = { pairedMediaType: r, backoffPhase: null };
      if (n != null) {
        var a,
          i = (a = s.get(n)) != null ? a : new Map();
        (i.set(t, o), s.set(n, i));
      }
      return o;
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
          n.forEach(function (e, n) {
            var r = e.backoffPhase,
              a = e.pairedMediaType;
            (n.abort(new (o("WAAbortError").AbortError)()),
              o(
                "WAWebMediaUploadCancellationDiagnostics",
              ).logPairedMediaUploadCancellation({
                origin: t,
                pairedMediaType: a,
                phase: r,
              }));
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
