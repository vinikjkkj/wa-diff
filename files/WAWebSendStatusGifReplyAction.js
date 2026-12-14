__d(
  "WAWebSendStatusGifReplyAction",
  [
    "WAWebAttachMediaCollection",
    "WAWebComposeBoxUtils",
    "WAWebWamEnumMediaPickerOriginType",
    "WDSToastImperativeHost",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.accessibilityLabel,
        n = e.attribution,
        a = e.chat,
        i = e.gifUrl,
        l = e.statusMsg,
        s = new (r("WAWebAttachMediaCollection"))({
          chatParticipantCount: a.getParticipantCount(),
        });
      await s.processAttachmentsForChat(
        [
          o("WAWebComposeBoxUtils").fetchGif({
            accessibilityLabel: t,
            attribution: n,
            filename: i,
            gifUrl: i,
          }),
        ],
        o("WAWebWamEnumMediaPickerOriginType").MEDIA_PICKER_ORIGIN_TYPE
          .STATUS_REPLY_GIF_INAPP,
        a,
      );
      var u = s.uiProcessMsgs(1),
        c = u.errorMsgs;
      if (c)
        throw (
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: c,
          }),
          r("err")(c)
        );
      var d = r("nullthrows")(s.getValidMedias()[0]);
      return d.sendToChat({ chat: a, options: { type: d.type, quotedMsg: l } });
    }
    l.sendStatusGifReply = e;
  },
  98,
);
