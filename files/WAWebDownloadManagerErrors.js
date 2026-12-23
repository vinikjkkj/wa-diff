__d(
  "WAWebDownloadManagerErrors",
  ["WAAbortError", "WAWebBackendErrors"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
        function t() {
          return e.call(this, "auto-download is disabled") || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAAbortError").AbortError),
      s = (function (e) {
        function t() {
          var t;
          return (
            (t = e.call(this, 404) || this),
            (t.name = "MediaNotOnPhone"),
            t
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebBackendErrors").ServerStatusCodeError);
    ((l.AutoDownloadDisabledError = e), (l.MediaNotOnPhone = s));
  },
  98,
);
