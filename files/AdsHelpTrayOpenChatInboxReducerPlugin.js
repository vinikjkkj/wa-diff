__d(
  "AdsHelpTrayOpenChatInboxReducerPlugin",
  ["AdsHelpTrayNavigationHelper", "CSS", "ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t = n.navigationStack,
            i = !0,
            l = n.source,
            s = o("AdsHelpTrayNavigationHelper").getCurrentNavigationState(n);
          return (
            s.contentType !== "CHAT_INBOX"
              ? ((t = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(
                  t,
                  {
                    contentType: "CHAT_INBOX",
                    osmipExtraData: {
                      chatInitiationArgs: a.chatInitiationArgs,
                      originatingAdsAIEntrypoint: a.originatingAdsAIEntrypoint,
                    },
                  },
                )),
                a.source != null && (l = a.source))
              : a.shouldKeepOpen === !0
                ? (t = o(
                    "AdsHelpTrayNavigationHelper",
                  ).replaceLastInNavigationStack(t, {
                    contentType: "CHAT_INBOX",
                    osmipExtraData: {
                      chatInitiationArgs: a.chatInitiationArgs,
                      originatingAdsAIEntrypoint: a.originatingAdsAIEntrypoint,
                    },
                  }))
                : ((i = !1), (t = [])),
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
              document.body &&
              o("CSS").conditionClass(document.body, "has-helptray", i),
            a.setIsHelpTrayOpen != null && a.setIsHelpTrayOpen(i),
            babelHelpers.extends({}, n, {
              isTrayOpen: i,
              navigationStack: t,
              source: l,
            })
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
