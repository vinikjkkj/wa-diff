__d(
  "WAWebMediaTransferStages",
  ["WAWebMediaTypes"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        (e = o("WAWebMediaTypes")).MediaDataStage.PREPARING,
        e.MediaDataStage.UPLOADING,
        e.MediaDataStage.FINALIZING,
      ]),
      u = new Set([
        e.MediaDataStage.FETCHING,
        e.MediaDataStage.DECRYPTING,
        e.MediaDataStage.REUPLOADING,
        e.MediaDataStage.PROGRESSIVE_READY,
      ]),
      c = new Set([
        e.MediaDataStage.INIT,
        e.MediaDataStage.EXISTS,
        e.MediaDataStage.NEED_POKE,
      ]),
      d = new Set(),
      m = new Set([e.MediaDataStage.PROGRESSIVE_READY]),
      p = new Set([e.MediaDataStage.INIT, e.MediaDataStage.EXISTS]);
    function _(e) {
      return e != null && s.has(e);
    }
    function f(e) {
      return e === o("WAWebMediaTypes").MediaDataStage.NEED_UPLOAD;
    }
    function g(e) {
      return e != null && u.has(e);
    }
    function h(e) {
      return e != null && c.has(e);
    }
    function y(e) {
      return _(e) || f(e) || g(e) || h(e);
    }
    function C(e, t) {
      var n = t.hideTransferControls,
        r = t.stage,
        o = t.keptStages,
        a = o === void 0 ? d : o;
      return r != null && a.has(r) ? e : n && y(r) ? null : e;
    }
    ((l.VIEWABLE_PHOTO_STAGES = m),
      (l.STREAMABLE_VIDEO_STAGES = p),
      (l.isUploadingStage = _),
      (l.isUploadFailedStage = f),
      (l.isDownloadingStage = g),
      (l.needsDownloadStage = h),
      (l.hasTransferControl = y),
      (l.withoutHiddenTransferControl = C));
  },
  98,
);
