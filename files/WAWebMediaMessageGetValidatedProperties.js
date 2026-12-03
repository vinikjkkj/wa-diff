__d(
  "WAWebMediaMessageGetValidatedProperties",
  [
    "$InternalEnum",
    "WALogger",
    "WALongInt",
    "WAWebHandleMsgError",
    "WAWebMediaUrlAllowlist",
    "WAWebMmsMediaTypes",
    "WAWebMsgType",
    "WAWebNewsletterIsNewsletterMsg",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = n("$InternalEnum")({
        MISSING_MEDIA_KEY: "missing_media_key",
        INVALID_SHA256: "invalid_sha256",
        INVALID_ENC_SHA256: "invalid_enc_sha256",
        INVALID_URL: "invalid_url",
        INVALID_MIME_TYPE: "invalid_mime_type",
        INVALID_MEDIA_KEY: "invalid_media_key",
        INVALID_FILE_LENGTH: "invalid_file_length",
      }),
      d = (function (e) {
        function t(t) {
          var n,
            r = t.e2eFailureReason,
            o = t.errorCode,
            a = t.expectedType,
            i = t.options,
            l = String(o) + " for " + a + " message";
          return (
            (n = e.call(this, l, r, i) || this),
            (n.name = "MediaMessageValidationError"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebHandleMsgError").MessageValidationError),
      m = "video/",
      p = "image/";
    function _(e) {
      return f(e) || e.startsWith(p);
    }
    function f(e) {
      return e.startsWith(m);
    }
    function g(e) {
      return e.id == null;
    }
    function h(t, n, a, i) {
      var l = t.fileEncSha256,
        m = t.fileLength,
        p = t.fileSha256,
        _ = t.mediaKey,
        f = t.mimetype,
        h = t.url,
        y =
          a === "relay" ||
          a === "outgoing" ||
          (r("justknobx")._("585") &&
            n.from instanceof r("WAWebWid") &&
            n.from.isNewsletter() &&
            a === "history");
      if (!y)
        return {
          mediaKey: _,
          fileSha256: p,
          fileEncSha256: l,
          fileLength: o("WALongInt").numberOrThrowIfTooLarge(m != null ? m : 0),
          url: h,
          mimetype: f,
        };
      if (g(n))
        return {
          mediaKey: _,
          fileSha256: p,
          fileEncSha256: l,
          fileLength: o("WALongInt").numberOrThrowIfTooLarge(m != null ? m : 0),
          url: h,
          mimetype: f,
        };
      if (!r("WAWebNewsletterIsNewsletterMsg")(n)) {
        if (_ == null)
          throw new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_MEDIA_KEY,
            errorCode: c.MISSING_MEDIA_KEY,
            expectedType: i,
          });
        if (_.byteLength !== 32)
          throw new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_MEDIA_KEY,
            errorCode: c.INVALID_MEDIA_KEY,
            expectedType: i,
          });
        if (l != null && l.byteLength !== 32)
          throw new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_FILE_SHA256,
            errorCode: c.INVALID_ENC_SHA256,
            expectedType: i,
          });
      }
      if ((p == null ? void 0 : p.byteLength) !== 32)
        throw new d({
          e2eFailureReason: o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .INVALID_IMAGE_FILE_SHA256,
          errorCode: c.INVALID_SHA256,
          expectedType: i,
        });
      if (h != null && !o("WAWebMediaUrlAllowlist").isAllowedMediaUrl(h))
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Rejected ",
                  " media url: ",
                  "",
                ])),
              i,
              o("WAWebMediaUrlAllowlist").getRejectedMediaUrlKind(h),
            )
            .sendLogs("media-url-rejected-in-validation", { sampling: 0.01 }),
          new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_MEDIA_URL,
            errorCode: c.INVALID_URL,
            expectedType: i,
          })
        );
      if (i === o("WAWebMsgType").MSG_TYPE.STICKER_PACK && f != null)
        throw new d({
          e2eFailureReason: o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .INVALID_IMAGE_MIME_TYPE,
          errorCode: c.INVALID_MIME_TYPE,
          expectedType: i,
        });
      if (f == null && i !== o("WAWebMsgType").MSG_TYPE.STICKER_PACK)
        throw new d({
          e2eFailureReason: o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .INVALID_IMAGE_MIME_TYPE,
          errorCode: c.INVALID_MIME_TYPE,
          expectedType: i,
        });
      var C = o("WAWebMmsMediaTypes").getValidMimeTypes(i);
      if (f != null && C != null && !C.has(f))
        throw (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Unexpected ",
                " for ",
                " message",
              ])),
            f,
            i,
          ),
          new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_MIME_TYPE,
            errorCode: c.INVALID_MIME_TYPE,
            expectedType: i,
          })
        );
      var b,
        v = !1;
      if (
        (i === o("WAWebMsgType").MSG_TYPE.STICKER
          ? m != null
            ? ((b = o("WALongInt").numberOrThrowIfTooLarge(m)), (v = b >= 0))
            : (v = !0)
          : i === o("WAWebMsgType").MSG_TYPE.DOCUMENT
            ? m == null
              ? (v = !1)
              : ((b = o("WALongInt").numberOrThrowIfTooLarge(m)), (v = b >= 0))
            : m == null
              ? (v = !1)
              : ((b = o("WALongInt").numberOrThrowIfTooLarge(m)), (v = b > 0)),
        !v)
      )
        throw (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Invalid file length ",
                " with a type ",
                " for ",
                " message",
              ])),
            m,
            typeof m,
            i,
          ),
          new d({
            e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
              .E2E_FAILURE_REASON.INVALID_IMAGE_FILE_LENGTH,
            errorCode: c.INVALID_FILE_LENGTH,
            expectedType: i,
            options: {
              sendLogs: i === o("WAWebMsgType").MSG_TYPE.IMAGE ? 0.01 : !0,
            },
          })
        );
      return {
        mediaKey: _,
        fileSha256: p,
        fileEncSha256: l,
        fileLength: b,
        url: h,
        mimetype: f,
      };
    }
    ((l.MediaMessageValidationError = d),
      (l.isMediaMimeType = _),
      (l.isVideoMimeType = f),
      (l.getValidatedMediaMessageProperties = h));
  },
  98,
);
