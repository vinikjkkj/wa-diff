__d(
  "AdsHelpTrayOpenChatThreadDataActionReducerPlugin",
  [
    "AdsHelpTrayNavigationHelper",
    "AdsOsmipChatTypeUtils",
    "CSS",
    "ExecutionEnvironment",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t = n.navigationStack,
            i = a.data,
            l = i.chatInitiationArgs,
            s = i.chatType,
            u = i.existingThreadInfo,
            c = i.isNewThread,
            d = i.isThreadUpdate,
            m = d === void 0 ? !1 : d,
            p = i.maibaConversationId,
            _ = i.originatingAdsAIEntrypoint,
            f = i.setIsHelpTrayOpen,
            g = i.threadGenerationID,
            h = i.threadID,
            y = o("AdsHelpTrayNavigationHelper").getCurrentNavigationState(n),
            C = o("AdsOsmipChatTypeUtils").getOsmipChatType(y),
            b = C != null,
            v = {
              contentType: "CHAT",
              id: h,
              shouldReturnToHome: y.contentType === "SUPPORT_FORM",
              osmipExtraData: babelHelpers.extends(
                {
                  chatInitiationArgs: l,
                  existingThreadInfo: u,
                  isAdsAIChat: o("AdsOsmipChatTypeUtils").isAIChat(s),
                  isNewThread: c,
                  maibaConversationId: p,
                  originatingAdsAIEntrypoint: _,
                  threadGenerationID: g,
                },
                m && y.osmipExtraData,
              ),
            };
          if (o("AdsOsmipChatTypeUtils").isAIChat(s))
            t = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(t, v);
          else if (b) {
            var S,
              R =
                C === s &&
                (g == null
                  ? y.id === h
                  : ((S = y.osmipExtraData) == null
                      ? void 0
                      : S.threadGenerationID) === g);
            if (m ? !R : R) return n;
            t = o("AdsHelpTrayNavigationHelper").replaceLastInNavigationStack(
              t,
              v,
            );
          } else {
            if (m) return n;
            t = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(t, v);
          }
          return (
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
              document.body &&
              o("CSS").conditionClass(document.body, "has-helptray", !0),
            f != null && f(!0),
            babelHelpers.extends({}, n, { isTrayOpen: !0, navigationStack: t })
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
