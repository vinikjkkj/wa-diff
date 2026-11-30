__d(
  "AdsVideoPickerUploadingVideoUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      return e.uploadingVideoID == null ||
        (t != null && t !== e.uploadingVideoUploaderKey)
        ? e
        : babelHelpers.extends({}, e, {
            uploadingVideoFileName: null,
            uploadingVideoID: null,
            uploadingVideoUploaderKey: null,
          });
    }
    i.clearUploadingVideo = e;
  },
  66,
);
