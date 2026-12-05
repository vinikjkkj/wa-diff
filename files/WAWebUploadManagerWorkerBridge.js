__d(
  "WAWebUploadManagerWorkerBridge",
  [
    "WAAbortError",
    "WAPromiseRaceAbort",
    "WAWebAppTracker",
    "WAWebBackendWorkerClient",
    "WAWebCryptoEncryptMedia",
    "WAWebCryptoEncryptMediaFromBlobLoadable",
    "WAWebDeserializeBridgedError",
    "WAWebMainThreadQplHandler",
    "WAWebMainThreadUploadManagerHandler",
    "WAWebMmsClient",
    "WAWebUploadManagerBase",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        return (
          e.call(this, {
            appTracker: o("WAWebAppTracker").AppTracker,
            mmsClient: {
              upload: function (t) {
                return r("WAWebMmsClient").upload(t);
              },
              checkIfUploadExists: function (t) {
                return r("WAWebMmsClient").checkIfUploadExists(t);
              },
            },
            encryptMedia: r("WAWebCryptoEncryptMedia"),
            encryptMediaFromBlob: u,
          }) || this
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.encryptAndUpload = async function (t, n) {
          var e = t.blob;
          t.uploadQpl.addAnnotations({
            bool: {
              worker_bridge_ready: o(
                "WAWebBackendWorkerClient",
              ).isBackendWorkerBridgeReady(),
            },
          });
          var a = await r("WAPromiseRaceAbort")(
            o("WAWebBackendWorkerClient").getBackendWorkerBridge(),
            t.signal,
          ).catch(function (e) {
            throw (s(t.uploadQpl, e), e);
          });
          t.uploadQpl.addPoint("worker_bridge_acquired");
          var i = o("WAWebUploadManagerBase").getNextUploadId();
          if (t.signal.aborted) {
            var l = new (o("WAAbortError").AbortError)();
            throw (s(t.uploadQpl, l), l);
          }
          o("WAWebMainThreadUploadManagerHandler").registerUploadCallbacks(
            i,
            babelHelpers.extends({}, n, {
              handleUploadProgress: function (r) {
                (n.handleUploadProgress(r),
                  t.onProgress == null ||
                    t.onProgress(
                      new ProgressEvent("progress", { loaded: r }),
                      0,
                    ));
              },
            }),
          );
          var u = function () {
            a.fireAndForget("media", "abortUpload", { uploadId: i });
          };
          t.signal.addEventListener("abort", u, { once: !0 });
          var c = function () {
            return o(
              "WAWebMainThreadUploadManagerHandler",
            ).unregisterUploadCallbacks(i);
          };
          try {
            var d = a.sendAndReceive("media", "encryptAndUpload", {
              blob: e,
              type: t.type,
              mediaKey: t.mediaKey,
              mediaKeyTimestamp: t.mediaKeyTimestamp,
              userUploadAttemptCount: t.userUploadAttemptCount,
              forwardedFromWeb: t.forwardedFromWeb,
              uploadOrigin: t.uploadOrigin,
              isViewOnce: t.isViewOnce,
              isHdPhoto: t.isHdPhoto,
              token: t.token,
              uploadId: i,
              mediaId: n.mediaId,
              serializedUploadQpl: o(
                "WAWebMainThreadQplHandler",
              ).serializeQplForBridge(t.uploadQpl),
            });
            d.then(c, function (e) {
              (c(), s(t.uploadQpl, e));
            });
            var m = await r("WAPromiseRaceAbort")(d, t.signal);
            if (m.success) return m.value;
            throw o("WAWebDeserializeBridgedError").deserializeBridgedError(
              m.error,
            );
          } finally {
            t.signal.removeEventListener("abort", u);
          }
        }),
        t
      );
    })(o("WAWebUploadManagerBase").UploadManagerBase);
    function s(e, t) {
      if (e.isActive()) {
        var n = r("getErrorSafe")(t);
        n.name === o("WAAbortError").ABORT_ERROR
          ? e.endFailWithError("upload_canceled", "aborted")
          : e.endFailWithError("upload_failed", n.message);
      }
    }
    var u = function (t) {
        return o("WAWebCryptoEncryptMediaFromBlobLoadable")
          .requireEncryptMediaFromBlob()
          .then(function (e) {
            return e(t);
          });
      },
      c = new e();
    l.default = c;
  },
  98,
);
