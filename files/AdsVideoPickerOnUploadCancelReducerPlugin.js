__d(
  "AdsVideoPickerOnUploadCancelReducerPlugin",
  ["AdsVideoPickerUploadingVideoUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return o("AdsVideoPickerUploadingVideoUtils").clearUploadingVideo(
            t,
            n.uploaderKey,
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
