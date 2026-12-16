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
            encryptMediaFromBlob: c,
          }) || this
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.encryptAndUpload = async function (t, n) {
          var e = t.blob,
            a = s(n);
          t.uploadQpl.addAnnotations({
            bool: {
              worker_bridge_ready: o(
                "WAWebBackendWorkerClient",
              ).isBackendWorkerBridgeReady(),
            },
          });
          var i = await r("WAPromiseRaceAbort")(
            o("WAWebBackendWorkerClient").getBackendWorkerBridge(),
            t.signal,
          ).catch(function (e) {
            throw (u(t.uploadQpl, e), a.reportUnreportedFailure(e), e);
          });
          t.uploadQpl.addPoint("worker_bridge_acquired");
          var l = o("WAWebUploadManagerBase").getNextUploadId();
          if (t.signal.aborted) {
            var c = new (o("WAAbortError").AbortError)();
            throw (u(t.uploadQpl, c), a.reportUnreportedFailure(c), c);
          }
          o("WAWebMainThreadUploadManagerHandler").registerUploadCallbacks(
            l,
            babelHelpers.extends({}, a.callbacks, {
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
          var d = function () {
            i.fireAndForget("media", "abortUpload", { uploadId: l });
          };
          t.signal.addEventListener("abort", d, { once: !0 });
          var m = function () {
            return o(
              "WAWebMainThreadUploadManagerHandler",
            ).unregisterUploadCallbacks(l);
          };
          try {
            var p = i.sendAndReceive("media", "encryptAndUpload", {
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
              uploadId: l,
              mediaId: n.mediaId,
              serializedUploadQpl: o(
                "WAWebMainThreadQplHandler",
              ).serializeQplForBridge(t.uploadQpl),
            });
            p.then(m, function (e) {
              (m(), u(t.uploadQpl, e), a.reportUnreportedFailure(e));
            });
            var _ = await r("WAPromiseRaceAbort")(p, t.signal);
            if (_.success) return _.value;
            throw o("WAWebDeserializeBridgedError").deserializeBridgedError(
              _.error,
            );
          } finally {
            t.signal.removeEventListener("abort", d);
          }
        }),
        t
      );
    })(o("WAWebUploadManagerBase").UploadManagerBase);
    function s(e) {
      var t = !1,
        n = function () {
          return t ? !1 : ((t = !0), !0);
        };
      return {
        callbacks: babelHelpers.extends({}, e, {
          handleCheckExistingSuccess: function () {
            n() && e.handleCheckExistingSuccess();
          },
          handleUploadSuccess: function () {
            n() && e.handleUploadSuccess();
          },
          handleUploadError: function (r) {
            n() && e.handleUploadError(r);
          },
        }),
        reportUnreportedFailure: function (o) {
          n() && e.handleUploadError(r("getErrorSafe")(o));
        },
      };
    }
    function u(e, t) {
      if (e.isActive()) {
        var n = r("getErrorSafe")(t);
        n.name === o("WAAbortError").ABORT_ERROR
          ? e.endFailWithError("upload_canceled", "aborted")
          : e.endFailWithError("upload_failed", n.message);
      }
    }
    var c = function (t) {
        return o("WAWebCryptoEncryptMediaFromBlobLoadable")
          .requireEncryptMediaFromBlob()
          .then(function (e) {
            return e(t);
          });
      },
      d = new e();
    l.default = d;
  },
  98,
);
