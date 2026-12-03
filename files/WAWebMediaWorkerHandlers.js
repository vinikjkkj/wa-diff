__d(
  "WAWebMediaWorkerHandlers",
  ["WAWebMediaDecryptWorkerHandlers", "WAWebMediaUploadWorkerHandlers"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return babelHelpers.extends(
        {},
        o("WAWebMediaDecryptWorkerHandlers").createMediaDecryptWorkerHandlers(),
        o("WAWebMediaUploadWorkerHandlers").createMediaUploadWorkerHandlers(e),
      );
    }
    l.createMediaWorkerHandlers = e;
  },
  98,
);
