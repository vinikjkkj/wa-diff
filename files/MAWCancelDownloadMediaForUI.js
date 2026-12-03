__d(
  "MAWCancelDownloadMediaForUI",
  ["MpsMediaManagerV2"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("MpsMediaManagerV2").mpsMediaManager().dequeueDownload(e);
    }
    l.cancelDownloadMediaForUI = e;
  },
  98,
);
