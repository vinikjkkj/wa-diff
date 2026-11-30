__d(
  "AdsCreativeFlexPushUploadCancelLoggerPlugin",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
        "AdsCreativeFlexPushUploadEndedUtils",
      ).__setRef("AdsCreativeFlexPushUploadCancelLoggerPlugin"),
      s = {
        log: function (n, r) {
          var t = r.state,
            o = t.lastEndedPushUploads;
          o == null ||
            o.length === 0 ||
            e.onReady(function (e) {
              var t = e.handlePushUploadsEnded;
              t(o, "cancel");
            });
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
