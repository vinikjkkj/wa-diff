__d(
  "WAWebDBQueryChatVisibleMessageHelper",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebDBAddOnProviders",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageStoreUtils",
    "WAWebFutureproofReparseMsgsAction",
    "WAWebMsgType",
    "WAWebReparseRichResponseMsgs",
    "WAWebRichResponse.flow",
    "WAWebSchemaMessage",
    "WAWebSilentProtocolMsg",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = ["limit"];
    async function u(t) {
      var n = t.lowerBound,
        r = t.upperBound,
        a = t.options,
        i = t.count,
        l = t.addOnReparseExclusionList,
        u = l === void 0 ? [] : l,
        m = t.index,
        p = a.limit,
        _ = babelHelpers.objectWithoutPropertiesLoose(a, s),
        f = o("WAWebABProps").getABPropConfigValue(
          "web_init_chat_max_unread_message_count",
        ),
        g = [],
        h = [],
        y = 0,
        C = 0,
        b = !1,
        v = function (t) {
          return (
            C++,
            i != null && y === i
              ? !0
              : (o("WAWebDBMessageStoreUtils").shouldRenderInUI(t, u) &&
                  (c(t) && y++, y > f && (b = !0)),
                !1)
          );
        },
        S = self.performance.now(),
        R = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(m != null ? m : ["internalId"], n, r, _, v);
      b &&
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "queryChatVisibleMessageHelper: visible ",
              " > limit ",
              "",
            ])),
          y,
          f,
        );
      var L = R.filter(function (e) {
        if (o("WAWebDBMessageStoreUtils").isFutureproof(e)) {
          var t = o("WAWebDBMessageSerialization").messageFromDbRow(e),
            n = o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(t);
          e.futureproofReparsed !== !0 &&
            (!n ||
              (n != null &&
                n.canRenderInUi(t) &&
                !u.includes(e.id.toString()))) &&
            g.push(e);
        } else d(e) && h.push(e);
        return !(
          !o("WAWebDBMessageStoreUtils").shouldRenderInUI(e, u) ||
          o("WAWebDBMessageStoreUtils").isInvalidCAGSystemMessage(e)
        );
      });
      return (
        await o("WAWebDBMessageStoreUtils").maybeUpdateMsgAck(L),
        g.length &&
          o("WAWebFutureproofReparseMsgsAction").processFutureproof(g),
        h.length &&
          o("WAWebReparseRichResponseMsgs").reparseRichResponseMsgs(h),
        L
      );
    }
    function c(e) {
      return (
        !o("WAWebSilentProtocolMsg").isSilentProtocolMsg(e) &&
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          e.viewMode,
        )
      );
    }
    function d(e) {
      var t;
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE &&
        ((t = e.richResponse) == null ? void 0 : t.parseState) !==
          o("WAWebRichResponse.flow").RichResponseParseState.Parsed
      );
    }
    l.queryChatVisibleMessageHelper = u;
  },
  98,
);
