__d(
  "EBPrewarmSenderUploadQueue",
  ["EBMinosErrors", "EBSenderUploadQueue", "WmiErrorReport"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      try {
        o("EBSenderUploadQueue").ebSenderUploadQueue();
      } catch (e) {
        o("WmiErrorReport").reportWmiError(
          o("EBMinosErrors").EBMinosErrors.classify(
            e,
            "prewarm_sender_upload_queue",
            "db_init_failed",
          ),
          { loggerProject: "wmi_minos" },
        );
      }
    }
    l.prewarmSenderUploadQueue = e;
  },
  98,
);
