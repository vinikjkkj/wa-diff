__d(
  "WAWebUploadManager",
  [
    "WAWebCreateMediaUploadMetrics",
    "WAWebUploadManagerMainThread",
    "WAWebUploadManagerWorkerBridge",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["getMessageKeyHash"],
      s = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.encryptAndUpload = function (n) {
            var t = n.getMessageKeyHash,
              o = babelHelpers.objectWithoutPropertiesLoose(n, e),
              a = r("WAWebCreateMediaUploadMetrics")({
                type: o.type,
                uploadOrigin: o.uploadOrigin,
                fileOrigin: o.fileOrigin,
                userUploadAttemptCount: o.userUploadAttemptCount,
                forwardedFromWeb: o.forwardedFromWeb,
                isViewOnce: o.isViewOnce,
                isHdPhoto: o.isHdPhoto,
                getMessageKeyHash: t,
                pairedMediaType: o.pairedMediaType,
                uploadQpl: o.uploadQpl,
              }),
              i = r("gkx")("28987");
            o.uploadQpl.addAnnotations({
              string: { upload_path: i ? "worker" : "main" },
            });
            var l = r(
              i
                ? "WAWebUploadManagerWorkerBridge"
                : "WAWebUploadManagerMainThread",
            );
            return l.encryptAndUpload(o, a);
          }),
          (n.unencryptedUpload = function (t) {
            return r("WAWebUploadManagerMainThread").unencryptedUpload(t);
          }),
          (n.uploadCoverPhoto = function (t) {
            return r("WAWebUploadManagerMainThread").uploadCoverPhoto(t);
          }),
          t
        );
      })(),
      u = new s();
    l.default = u;
  },
  98,
);
