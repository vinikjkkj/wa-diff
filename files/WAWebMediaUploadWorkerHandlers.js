__d(
  "WAWebMediaUploadWorkerHandlers",
  ["WAWebWorkerQplProxy", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")(
      "WAWebBackendWorkerEncryptAndUploadDep",
    ).__setRef("WAWebMediaUploadWorkerHandlers");
    function s(t) {
      var n = new Map();
      return {
        encryptAndUpload: async function (a) {
          var r = new AbortController();
          n.set(a.uploadId, r);
          try {
            var i = o("WAWebWorkerQplProxy").createWorkerQplProxy(
              a.serializedUploadQpl,
            );
            i.addPoint("worker_module_load_start");
            var l = await e.load();
            return (
              i.addPoint("worker_module_load_end"),
              await l.getEncryptAndUpload(t)(a, r.signal)
            );
          } finally {
            n.delete(a.uploadId);
          }
        },
        abortUpload: function (t) {
          var e = t.uploadId,
            r = n.get(e);
          (n.delete(e), r == null || r.abort());
        },
      };
    }
    l.createMediaUploadWorkerHandlers = s;
  },
  98,
);
