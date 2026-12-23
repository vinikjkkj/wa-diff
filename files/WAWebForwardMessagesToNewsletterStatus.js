__d(
  "WAWebForwardMessagesToNewsletterStatus",
  [
    "WALogger",
    "WAWebForwardNewsletterStatusUtils",
    "WAWebLogStatusPost",
    "WAWebMediaPrep",
    "WAWebMsgType",
    "WAWebNewsletterSendStatusAction",
    "WAWebPrepareMediaForStatusForwarding",
    "WAWebSendMsgResultAction",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumStatusPostOrigin",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = e.appendedText,
        n = e.includeCaption,
        r = e.msgs,
        a = e.newsletterChat,
        i = o("WAWebForwardNewsletterStatusUtils").planChannelStatusPosts({
          appendedText: t,
          includeCaption: n,
          msgs: r,
        }),
        l = i.appendedTextAsCaption,
        s = i.appendedTextStatus;
      (await r.reduce(function (e, t) {
        return e.then(async function () {
          var e = n && t.caption != null ? t.caption : null,
            r = l != null ? l : e,
            o = await u(t);
          await d(a, t.type, r, c(t, o, a, r));
        });
      }, Promise.resolve()),
        s != null &&
          (await d(a, o("WAWebMsgType").MSG_TYPE.CHAT, null, function () {
            return o(
              "WAWebNewsletterSendStatusAction",
            ).sendNewsletterStatusTextMsgAction(
              o("WAWebWidFactory").asNewsletterWidOrThrow(a.id),
              { text: s },
            );
          })));
    }
    async function u(e) {
      if (e.type === o("WAWebMsgType").MSG_TYPE.CHAT) return null;
      var t = await o(
        "WAWebPrepareMediaForStatusForwarding",
      ).prepareMediaForStatusForwarding(e);
      if ((t == null ? void 0 : t.mediaBlob) == null)
        throw r("err")("Channel Status forward has no media");
      return t;
    }
    function c(e, t, n, a) {
      if (t == null) {
        var i,
          l = (i = e.body) != null ? i : "";
        return function () {
          return o(
            "WAWebNewsletterSendStatusAction",
          ).sendNewsletterStatusTextMsgAction(
            o("WAWebWidFactory").asNewsletterWidOrThrow(n.id),
            { text: l },
          );
        };
      }
      return function () {
        return new (r("WAWebMediaPrep"))(e.type, Promise.resolve(t)).sendToChat(
          {
            chat: n,
            options: {
              caption: a,
              addEvenWhilePreparing: !0,
              isNewsletterStatus: !0,
            },
          },
        );
      };
    }
    async function d(e, t, n, a) {
      var i;
      try {
        i = await a();
      } catch (r) {
        throw (
          m(
            {
              messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                .ERROR_UNKNOWN,
            },
            e,
            t,
            n,
          ),
          r
        );
      }
      if (
        (m(i, e, t, n),
        i.messageSendResult !== o("WAWebSendMsgResultAction").SendMsgResult.OK)
      )
        throw r("err")("Channel Status forward failed");
    }
    function m(t, n, a, i) {
      var l, s;
      o("WAWebLogStatusPost")
        .logStatusPost({
          statusPostOrigin: o("WAWebWamEnumStatusPostOrigin").STATUS_POST_ORIGIN
            .FORWARD_FROM_MESSAGES,
          statusPostResult: o("WAWebLogStatusPost").getStatusPostResult(
            t.messageSendResult,
          ),
          mediaType:
            a === o("WAWebMsgType").MSG_TYPE.CHAT
              ? o("WAWebWamEnumMediaType").MEDIA_TYPE.TEXT
              : o("WAWebLogStatusPost").getStatusMediaType(a),
          isNewsletterStatus: !0,
          newsletterWid: o("WAWebWidFactory").asNewsletterWidOrThrow(n.id),
          newsletterStatusId:
            (l = (s = t.msg) == null ? void 0 : s.serverId) != null
              ? l
              : void 0,
          msg: t.msg,
          hasCaption: i != null && i !== "",
          hasFilters: !1,
          retryCount: 0,
        })
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Channel Status forward metric failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("forward-channel-status-metric-failed");
        });
    }
    l.forwardMessagesToNewsletterStatus = s;
  },
  98,
);
