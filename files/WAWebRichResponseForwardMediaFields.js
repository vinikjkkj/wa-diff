__d(
  "WAWebRichResponseForwardMediaFields",
  [
    "WACustomError",
    "WALogger",
    "WAWebGetAiBotContextForForwardedMsg",
    "WAWebMsgType",
    "WAWebRichResponseForwardDestinationPolicy",
    "WAWebRichResponseForwardMediaResolver",
    "WAWebRichResponseForwardMediaReupload",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        "botPluginMaybeParent",
        "botPluginReferenceIndex",
        "botPluginSearchProvider",
        "botPluginSearchQuery",
        "botPluginSearchUrl",
        "botPluginType",
        "botSignatureVerificationMetadata",
        "richResponse",
        "unifiedResponse",
        "unifiedResponseRawData",
      ],
      u = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t) || this),
            (n.name = "RichResponseForwardRefusedError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    function c(e) {
      return (
        e instanceof
          o("WAWebRichResponseForwardMediaResolver")
            .RichResponseForwardMediaError || e instanceof u
      );
    }
    async function d(t) {
      var n = t.cache,
        r = t.chat,
        a = t.fields,
        i = t.msg;
      if (a.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE)
        e: {
          var l = o(
            "WAWebRichResponseForwardDestinationPolicy",
          ).getRichResponseForwardDestinationAction(i, r);
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.action === "leaveUnchanged"
          )
            return;
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.action === "refuse" &&
            "reason" in l
          ) {
            var s = l.reason;
            throw (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "rich response forward: media forward refused: ",
                      "",
                    ])),
                  s,
                )
                .sendLogs("rich-response-forward-media-refused"),
              new u(s)
            );
            break e;
          }
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.action === "downgradeToText" &&
            "body" in l
          ) {
            var c = l.body;
            m(i, a, c);
            break e;
          }
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.action === "attachReuploadedMedia" &&
            "media" in l
          ) {
            var d = l.media;
            a.unifiedResponseMutationMediaList = await o(
              "WAWebRichResponseForwardMediaReupload",
            ).reuploadRichResponseForwardMedia({
              cache:
                n != null
                  ? n
                  : o(
                      "WAWebRichResponseForwardMediaResolver",
                    ).createRichResponseForwardMediaCache(),
              chat: r,
              media: d,
            });
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              l,
          );
        }
    }
    function m(e, t, n) {
      (s.forEach(function (e) {
        t[e] = void 0;
      }),
        (t.body = n),
        (t.type = o("WAWebMsgType").MSG_TYPE.CHAT),
        (t.kind = o("WAWebMsgType").MsgKind.Chat),
        (t.forwardedAiBotMessageInfo = o(
          "WAWebGetAiBotContextForForwardedMsg",
        ).getAiBotContextForForwardedMsg(e, o("WAWebMsgType").MSG_TYPE.CHAT)));
    }
    ((l.RichResponseForwardRefusedError = u),
      (l.isRichResponseForwardMediaFailure = c),
      (l.maybeApplyRichResponseForwardMedia = d));
  },
  98,
);
