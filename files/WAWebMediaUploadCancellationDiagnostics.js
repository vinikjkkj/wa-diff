__d(
  "WAWebMediaUploadCancellationDiagnostics",
  ["WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 0.1;
    function u(t) {
      var n = t.origin,
        r = t.pairedMediaType,
        a = t.phase;
      if (!(r == null || a == null))
        try {
          var i = n != null ? n : "unknown";
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] paired_role=",
                  " cancel_origin=",
                  " cancel_phase=",
                  "",
                ])),
              r,
              i,
              a,
            )
            .tags("non-sad")
            .sendLogs("paired-media-upload-cancelled", {
              sampling: s,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            });
        } catch (e) {}
    }
    l.logPairedMediaUploadCancellation = u;
  },
  98,
);
