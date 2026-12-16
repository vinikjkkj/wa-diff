__d(
  "WAWebMediaResumeUploadMsg",
  [
    "WALogger",
    "WAWebAck",
    "WAWebFrontendMsgGetters",
    "WAWebMediaEntry",
    "WAWebMediaGetUploadOriginForChat",
    "WAWebMediaHandleUtils",
    "WAWebMediaInMemoryKeyCache",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaPrepHelpers",
    "WAWebMediaTypes",
    "WAWebMediaUpdateMsg",
    "WAWebMmsMsgMediaType",
    "WAWebMsgGetters",
    "WAWebSendMsgChatAction",
    "WAWebWamEnumMessageSendResultType",
    "err",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("requireDeferred")("WAWebNewsletterSendMsgAction").__setRef(
        "WAWebMediaResumeUploadMsg",
      );
    function u(t) {
      var n,
        a = t.mediaObject;
      if (!a)
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "id: ",
                  " type: ",
                  "",
                ])),
              t.id.toString(),
              t.type,
            )
            .sendLogs("media-fault: resumeUploadMsg msg without mediaObject"),
          Promise.resolve(void 0)
        );
      a.userUploadAttemptCount++;
      var i = a.filehash,
        l =
          i != null &&
          (n = o("WAWebMediaInMemoryKeyCache").MediaKeyCache.get(i)) != null
            ? n
            : void 0;
      t.ack = o("WAWebAck").ACK.CLOCK;
      var u = o("WAWebMsgGetters").getIsNewsletterMsg(t)
          ? o("WAWebMediaMmsV4Upload").uploadUnencryptedMedia
          : o("WAWebMediaMmsV4Upload").uploadMedia,
        d = u({
          mimetype: t.mimetype,
          mediaObject: a,
          mediaKeyInfo: l,
          mediaType: o("WAWebMmsMsgMediaType").getMsgMediaType(t),
          forwardedFromWeb: !!t.forwardedFromWeb,
          uploadOrigin: r("WAWebMediaGetUploadOriginForChat")(
            o("WAWebFrontendMsgGetters").getChat(t),
          ),
          fileOrigin: null,
          isViewOnce: !!t.isViewOnce,
          getMessageKeyHash: function () {
            var e;
            return (e = t.wamMessageSendReporter) == null
              ? void 0
              : e.getMessageKeyHash();
          },
        }).then(async function (e) {
          i != null && o("WAWebMediaInMemoryKeyCache").MediaKeyCache.delete(i);
          var n = e.mediaEntry;
          if (!n)
            throw (
              c(t, e),
              r("err")("upload failed: media entry was not created")
            );
          a.userUploadAttemptCount = 0;
          var l = {
            deprecatedMms3Url: n.deprecatedMms3Url,
            directPath: n.directPath,
            filehash: a.filehash,
            size: a.size,
            streamingSidecar: n.sidecar,
            firstFrameSidecar: n.firstFrameSidecar,
          };
          return (
            n instanceof o("WAWebMediaEntry").EncryptedMediaEntry
              ? ((l.mediaKey = n.mediaKey),
                (l.mediaKeyTimestamp = n.mediaKeyTimestamp),
                (l.encFilehash = n.encFilehash))
              : n instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
                (l.mediaHandle = o("WAWebMediaHandleUtils").combineMediaHandles(
                  n.handle,
                  o("WAWebMediaHandleUtils").getAdditionalMediaHandle(
                    t.mediaHandle,
                  ),
                )),
            await r("WAWebMediaUpdateMsg")(t, l),
            t
          );
        }),
        m = o("WAWebMsgGetters").getIsNewsletterMsg(t)
          ? s.load().then(function (e) {
              return e.sendNewsletterMediaMsg(
                o("WAWebFrontendMsgGetters").getChat(t),
                t,
                function () {
                  return d;
                },
              );
            })
          : o("WAWebSendMsgChatAction").resendMsgToChat(
              o("WAWebFrontendMsgGetters").getChat(t),
              d,
            );
      return m.catch(function () {
        t.ack = o("WAWebAck").ACK.FAILED;
        var e = t.wamMessageSendReporter;
        e != null &&
          e.isManualRetry() &&
          !e.isPosted() &&
          e.postFailure({
            result: o("WAWebWamEnumMessageSendResultType")
              .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
            isTerminal: !0,
          });
      });
    }
    function c(e, t) {
      var n,
        r = e.wamMessageSendReporter;
      if (!(r == null || !r.isManualRetry())) {
        if (t.kind !== o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR) {
          r.postFailure({
            result: o("WAWebWamEnumMessageSendResultType")
              .MESSAGE_SEND_RESULT_TYPE.ERROR_CANCELLED,
            isTerminal: !0,
          });
          return;
        }
        (o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
          error: t.error,
          msg: e,
        }),
          r.postFailure({
            result:
              ((n = e.mediaObject) == null ? void 0 : n.uploadStage) ===
              o("WAWebMediaTypes").UploadStage.ERROR_MISSING
                ? o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_EXPIRED
                : o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_UPLOAD,
            isTerminal: !0,
          }));
      }
    }
    l.resumeUploadMsg = u;
  },
  98,
);
