__d(
  "WAWebManuallySetMedia",
  [
    "WAWebMediaGetDownloadOriginForMsg",
    "WAWebMediaMmsV4Download",
    "WAWebMediaOpaqueData",
    "WAWebMmsMsgMediaType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.chatWid,
        n = e.media,
        a = e.msg,
        i = e.rmrReason,
        l = a.mediaObject;
      l &&
        r("WAWebMediaOpaqueData")
          .createFromData(n, a.mimetype)
          .then(function (e) {
            return o("WAWebMediaMmsV4Download").manuallySetMedia({
              mimetype: a.mimetype,
              mediaObject: l,
              mediaBlob: e,
              mediaType: o("WAWebMmsMsgMediaType").getMsgMediaType(a),
              rmrReason: i,
              downloadOrigin: r("WAWebMediaGetDownloadOriginForMsg")(a),
              chatWid: t,
              isGif: !!a.isGif,
              isViewOnce: !!a.isViewOnce,
              msgType: a.type,
            });
          });
    }
    l.manuallySetMedia = e;
  },
  98,
);
