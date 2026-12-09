__d(
  "WAWebPathfinderQuotedMessageType",
  [
    "WAWebInteractiveMessageHeaderMediaType",
    "WAWebMsgType",
    "WAWebPollCreationUtils",
    "WAWebProtobufsE2E.pb",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        ((e = {}),
        (e[(u = o("WAWebMsgType")).MSG_TYPE.ALBUM] = "Album"),
        (e[u.MSG_TYPE.AUDIO] = "Audio"),
        (e[u.MSG_TYPE.CALL_LOG] = "CallLog"),
        (e[u.MSG_TYPE.CHAT] = "Text"),
        (e[u.MSG_TYPE.DOCUMENT] = "Document"),
        (e[u.MSG_TYPE.EVENT_CREATION] = "Event"),
        (e[u.MSG_TYPE.EVENT_RESPONSE] = "EventResponse"),
        (e[u.MSG_TYPE.GROUPS_V4_INVITE] = "GroupInvite"),
        (e[u.MSG_TYPE.IMAGE] = "Image"),
        (e[u.MSG_TYPE.INSTANT_IMAGE] = "InstantImage"),
        (e[u.MSG_TYPE.INSTANT_VIDEO] = "InstantVideo"),
        (e[u.MSG_TYPE.LIST] = "List"),
        (e[u.MSG_TYPE.LIST_RESPONSE] = "ListResponse"),
        (e[u.MSG_TYPE.LOCATION] = "Location"),
        (e[u.MSG_TYPE.MULTI_VCARD] = "VCardArray"),
        (e[u.MSG_TYPE.NEWSLETTER_ADMIN_INVITE] = "NewsletterAdminInvite"),
        (e[u.MSG_TYPE.NEWSLETTER_FOLLOWER_INVITE] = "NewsletterFollowerInvite"),
        (e[u.MSG_TYPE.NEWSLETTER_QUESTION_RESPONSE] = "QuestionResponse"),
        (e[u.MSG_TYPE.ORDER] = "Order"),
        (e[u.MSG_TYPE.POLL_CREATION] = "PollCreation"),
        (e[u.MSG_TYPE.POLL_RESULT_SNAPSHOT] = "PollResultSnapshot"),
        (e[u.MSG_TYPE.PRODUCT] = "Product"),
        (e[u.MSG_TYPE.PTT] = "Audio"),
        (e[u.MSG_TYPE.PTV] = "PTV"),
        (e[u.MSG_TYPE.REQUEST_PHONE_NUMBER] = "RequestPhoneNumber"),
        (e[u.MSG_TYPE.RICH_RESPONSE] = "AIRichResponse"),
        (e[u.MSG_TYPE.SHARABLE_EVENT_INVITE] = "EventInvite"),
        (e[u.MSG_TYPE.STICKER] = "Sticker"),
        (e[u.MSG_TYPE.STICKER_PACK] = "StickerPack"),
        (e[u.MSG_TYPE.TEMPLATE_BUTTON_REPLY] = "TemplateHSMReply"),
        (e[u.MSG_TYPE.VCARD] = "VCard"),
        (e[u.MSG_TYPE.VIDEO] = "Video"),
        e),
      d =
        ((s = {}),
        (s[u.MSG_TYPE.AUDIO] = "ViewOnceAudio"),
        (s[u.MSG_TYPE.CHAT] = "ViewOnceText"),
        (s[u.MSG_TYPE.IMAGE] = "ViewOnceImage"),
        (s[u.MSG_TYPE.PTT] = "ViewOnceAudio"),
        (s[u.MSG_TYPE.VIDEO] = "ViewOnceVideo"),
        s);
    function m(e) {
      var t;
      return e.isFromTemplate
        ? null
        : e.isViewOnce
          ? d[e.type]
          : e.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
            ? _(e)
            : e.isGif
              ? "GIF"
              : e.isLive
                ? "LiveLocation"
                : (t = p(e)) != null
                  ? t
                  : c[e.type];
    }
    function p(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION &&
        e.pollContentType === o("WAWebPollCreationUtils").PollContentType.IMAGE
        ? "MediaPoll"
        : e.type === o("WAWebMsgType").MSG_TYPE.LIST &&
            e.listType ===
              o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
                .PRODUCT_LIST
          ? "ProductList"
          : null;
    }
    function _(e) {
      return e.interactiveHeaderMediaType ===
        o("WAWebInteractiveMessageHeaderMediaType")
          .InteractiveMessageHeaderMediaType.IMAGE
        ? "InteractiveImage"
        : e.interactiveHeaderMediaType ===
              o("WAWebInteractiveMessageHeaderMediaType")
                .InteractiveMessageHeaderMediaType.VIDEO && e.isGif
          ? "InteractiveGif"
          : e.interactiveHeaderMediaType ===
              o("WAWebInteractiveMessageHeaderMediaType")
                .InteractiveMessageHeaderMediaType.VIDEO
            ? "InteractiveVideo"
            : e.interactiveHeaderMediaType ===
                o("WAWebInteractiveMessageHeaderMediaType")
                  .InteractiveMessageHeaderMediaType.DOCUMENT
              ? "InteractiveDocument"
              : e.interactiveHeaderMediaType ===
                  o("WAWebInteractiveMessageHeaderMediaType")
                    .InteractiveMessageHeaderMediaType.PRODUCT
                ? "InteractiveProduct"
                : "Interactive";
    }
    l.getQuotedMessageTypeStr = m;
  },
  98,
);
