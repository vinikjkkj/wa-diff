__d(
  "WAWebSendHdImagePair",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebAttachMediaModel",
    "WAWebDualUploadsSendPolicy",
    "WAWebMediaOpaqueData",
    "WAWebMessageAssociation.flow",
    "WAWebMsgType",
    "WAWebPrepRawMedia",
    "WAWebSendMsgResultAction",
    "WAWebViewMode.flow",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e, t, n) {
      var r, a, i;
      if (
        t.type !== o("WAWebMsgType").MSG_TYPE.IMAGE ||
        (n.associationType != null &&
          n.associationType !==
            o("WAWebMessageAssociation.flow").MessageAssociationType
              .MEDIA_ALBUM) ||
        n.isViewOnce === !0 ||
        t.quality !== o("WAWebAttachMediaModel").MediaQuality.HD ||
        !t.hdEligible ||
        t.originalAttachment == null
      )
        return !1;
      var l =
          (r = t.metadataByQuality) == null
            ? void 0
            : r.get(o("WAWebAttachMediaModel").MediaQuality.Standard),
        s =
          (a = t.metadataByQuality) == null
            ? void 0
            : a.get(o("WAWebAttachMediaModel").MediaQuality.HD);
      return l == null ||
        s == null ||
        !o("WAWebDualUploadsSendPolicy").isHdChildBetterThanParent(l, s)
        ? !1
        : o("WAWebDualUploadsSendPolicy").isChatEligibleForHdImagePair(
            e.id,
            (i = e.contact) == null ? void 0 : i.businessProfile,
          );
    }
    function m(e) {
      var t,
        n =
          (t = e.metadataByQuality) == null
            ? void 0
            : t.get(o("WAWebAttachMediaModel").MediaQuality.Standard);
      return n == null
        ? null
        : {
            body: e.previewBase64,
            height: n.height,
            mimetype: e.mimetype,
            width: n.width,
          };
    }
    function p(e) {
      var t = e.chat,
        n = e.childPrep,
        a = e.fileOrigin,
        i = e.options,
        l = e.parentPlaceholderProps,
        s = e.source,
        u = o("WAWebPrepRawMedia").prepRawMedia(
          s.then(function (e) {
            var t = e.file;
            return r("WAWebMediaOpaqueData").createFromData(t, t.type);
          }),
          {
            fileOrigin: a,
            maxDimension:
              o("WAWebABProps").getABPropConfigValue("web_image_max_edge"),
          },
        ),
        c = u.sendToChat({
          chat: t,
          options: babelHelpers.extends({}, i, {
            addEvenWhilePreparing: !0,
            fileOrigin: a,
            pairedMediaType: "SD_IMAGE_PARENT",
            placeholderProps: l != null ? l : void 0,
          }),
        });
      return (
        _({ chat: t, childPrep: n, fileOrigin: a, options: i, parentSend: c }),
        c
      );
    }
    async function _(t) {
      var n,
        a,
        i,
        l,
        d = t.chat,
        m = t.childPrep,
        p = t.fileOrigin,
        _ = t.options,
        g = t.parentSend,
        h;
      try {
        h = await g;
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[dual-uploads] parent send failed, dropping the HD child",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("dual-uploads-send-parent-failed");
        return;
      }
      var y = (n = h) == null || (n = n.msg) == null ? void 0 : n.id;
      if (
        y == null ||
        ((a = h) == null ? void 0 : a.messageSendResult) !==
          o("WAWebSendMsgResultAction").SendMsgResult.OK
      ) {
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[dual-uploads] parent send did not land, dropping the HD child: ",
                "",
              ])),
            f(h, y != null),
          )
          .sendLogs("dual-uploads-send-parent-not-acked");
        return;
      }
      var C;
      try {
        C = await m.sendToChat({
          chat: d,
          options: {
            addEvenWhilePreparing: _.addEvenWhilePreparing,
            associationType: o("WAWebMessageAssociation.flow")
              .MessageAssociationType.HD_IMAGE_DUAL_UPLOAD,
            botPersonaId: _.botPersonaId,
            fileOrigin: p,
            isScheduledMsg: _.isScheduledMsg,
            pairedMediaType: "HD_IMAGE_CHILD",
            parentMsgKey: y,
            pathfinderAccountToken: _.pathfinderAccountToken,
            provenanceDetectionPromise: _.provenanceDetectionPromise,
            scheduledTimestampS: _.scheduledTimestampS,
            threadId: _.threadId,
            type: o("WAWebMsgType").MSG_TYPE.IMAGE,
            viewMode:
              _.isScheduledMsg === !0
                ? o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE
                : o("WAWebViewMode.flow").ViewModeType.HIDDEN,
          },
        });
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[dual-uploads] HD child send failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("dual-uploads-send-child-failed");
        return;
      }
      ((i = C) == null ? void 0 : i.messageSendResult) !==
        o("WAWebSendMsgResultAction").SendMsgResult.OK &&
        o("WALogger")
          .LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[dual-uploads] HD child send did not land: ",
                "",
              ])),
            String((l = C) == null ? void 0 : l.messageSendResult),
          )
          .sendLogs("dual-uploads-send-child-not-acked", {
            sampling: 0.01,
            sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
          });
    }
    function f(e, t) {
      var n,
        r,
        a,
        i = e == null ? void 0 : e.messageSendResult,
        l =
          i == null
            ? "missing"
            : o("WAWebSendMsgResultAction").SendMsgResult.getName(i),
        s = (n = e == null ? void 0 : e.failureReason) != null ? n : "none",
        u = String(
          (r = e == null ? void 0 : e.ackErrorCode) != null ? r : "none",
        ),
        c = (a = e == null ? void 0 : e.failureErrorName) != null ? a : "none";
      return (
        "result=" +
        l +
        " has_parent_key=" +
        String(t) +
        " failure_reason=" +
        s +
        " ack_error_code=" +
        u +
        " failure_error_name=" +
        c
      );
    }
    ((l.shouldSendAsHdImagePair = d),
      (l.getParentPlaceholderProps = m),
      (l.sendHdImagePair = p));
  },
  98,
);
