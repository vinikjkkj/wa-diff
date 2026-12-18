__d(
  "WAWebPhotoSendPrepDiagnostics",
  [
    "Random",
    "WAAbortError",
    "WALogger",
    "WAWebDownloadManagerErrors",
    "WAWebMediaTypes",
    "WAWebMsgType",
    "WAWebPairedMediaTypeUtils",
    "WAWebWamMediaMetricUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u() {
      return { attempted: !1 };
    }
    var c = 0.01,
      d = new Map([
        [(s = o("WAWebMediaTypes")).DownloadStage.INIT, "init"],
        [s.DownloadStage.EXISTS, "exists"],
        [s.DownloadStage.REUPLOADING, "reuploading"],
        [s.DownloadStage.FETCHING, "fetching"],
        [s.DownloadStage.PROCESSING, "processing"],
        [s.DownloadStage.NEED_POKE, "need_poke"],
        [s.DownloadStage.ERROR_MISSING, "missing"],
        [s.DownloadStage.ERROR_UNSUPPORTED, "unsupported"],
        [s.DownloadStage.PROGRESSIVE_READY, "progressive_ready"],
        [s.DownloadStage.RESOLVED, "resolved"],
      ]);
    function m(t) {
      var n = t.downloadStage,
        a = t.error,
        i = t.forwardedFromWeb,
        l = t.originalMsgType,
        s = t.pairedMediaType,
        u = t.phase,
        m = t.scope;
      if (l === o("WAWebMsgType").MSG_TYPE.IMAGE)
        try {
          var p, _;
          if ((m == null ? void 0 : m.attempted) === !0) return;
          var f = r("getErrorSafe")(a);
          if (
            f.name === o("WAAbortError").ABORT_ERROR ||
            f instanceof o("WAWebDownloadManagerErrors").MediaNotOnPhone ||
            (m != null && (m.attempted = !0), r("Random").random() >= c)
          )
            return;
          var g =
              (p = o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
                msgType: l,
                pairedMediaType: s,
              })) != null
                ? p
                : "none",
            h = n == null ? "unknown" : (_ = d.get(n)) != null ? _ : "unknown",
            y = o("WAWebWamMediaMetricUtils").getMetricUploadErrorResultType(f),
            C = f.name;
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[photo-send-prep] phase=",
                  " forwarded=",
                  " paired_role=",
                  " download_stage=",
                  " upload_error_bucket=",
                  " error_name=",
                  "",
                ])),
              u,
              i,
              g,
              h,
              y,
              C,
            )
            .tags("non-sad")
            .sendLogs("photo-send-prep-failure", {
              sampling: 1,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            });
        } catch (e) {
          return;
        }
    }
    ((l.createPhotoSendPrepDiagnosticScope = u),
      (l.logPhotoSendPrepFailure = m));
  },
  98,
);
