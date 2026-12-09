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
        l = t.maxRowsToVisit,
        u = t.addOnReparseExclusionList,
        m = u === void 0 ? [] : u,
        p = t.index,
        _ = a.limit,
        f = babelHelpers.objectWithoutPropertiesLoose(a, s),
        g = o("WAWebABProps").getABPropConfigValue(
          "web_init_chat_max_unread_message_count",
        ),
        h = [],
        y = [],
        C = 0,
        b = 0,
        v = !1,
        S = function (t) {
          return (
            b++,
            i != null && C === i
              ? !0
              : (o("WAWebDBMessageStoreUtils").shouldRenderInUI(t, m) &&
                  (c(t) && C++, C > g && (v = !0)),
                !1)
          );
        },
        R = self.performance.now(),
        L = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(
            p != null ? p : ["internalId"],
            n,
            r,
            babelHelpers.extends({}, f, { limit: l }),
            S,
          );
      v &&
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "queryChatVisibleMessageHelper: visible ",
              " > limit ",
              "",
            ])),
          C,
          g,
        );
      var E = L.filter(function (e) {
        if (o("WAWebDBMessageStoreUtils").isFutureproof(e)) {
          var t = o("WAWebDBMessageSerialization").messageFromDbRow(e),
            n = o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(t);
          e.futureproofReparsed !== !0 &&
            (!n ||
              (n != null &&
                n.canRenderInUi(t) &&
                !m.includes(e.id.toString()))) &&
            h.push(e);
        } else d(e) && y.push(e);
        return !(
          !o("WAWebDBMessageStoreUtils").shouldRenderInUI(e, m) ||
          o("WAWebDBMessageStoreUtils").isInvalidCAGSystemMessage(e)
        );
      });
      return (
        await o("WAWebDBMessageStoreUtils").maybeUpdateMsgAck(E),
        h.length &&
          o("WAWebFutureproofReparseMsgsAction").processFutureproof(h),
        y.length &&
          o("WAWebReparseRichResponseMsgs").reparseRichResponseMsgs(y),
        E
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
