__d(
  "MAIBAGeoChatPendingWelcomeMessage",
  ["AdsAIEntrypointEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    function s(t, n, r, o, a, i, l, s, u, c, d, m, p, _) {
      e.set(t, {
        adAccountID: d,
        displayMessage: m,
        message: n,
        userMediaAttachments: r,
        selectedAssets: o,
        selectedSuggestedPrompt: a,
        entrypointContext: i,
        entrypoint: l,
        isSentFromOutOfChat: c,
        onSuccess: p,
        promptIndex: s,
        promptSource: u,
        selectedText: _,
      });
    }
    function u(e, t) {
      var n, o, a, i, l, s, u;
      return {
        adAccountIDOverride: (n = e.adAccountID) != null ? n : void 0,
        botMessageOTID: t.botMessageOTID,
        displayMessage: (o = e.displayMessage) != null ? o : void 0,
        entrypoint:
          (a = r("AdsAIEntrypointEnum").cast(e.entrypoint)) != null
            ? a
            : void 0,
        entrypointContext: (i = e.entrypointContext) != null ? i : void 0,
        initialUserMessage: (l = e.displayMessage) != null ? l : e.message,
        isOnlyDictation: e.isOnlyDictation,
        isSentFromOutOfChat: e.isSentFromOutOfChat,
        messageForSend: e.displayMessage != null ? e.message : void 0,
        onSuccess: e.onSuccess,
        promptIndex: e.promptIndex,
        promptSource: e.promptSource,
        selectedAssetsGraphQL: (s = e.selectedAssets) != null ? s : void 0,
        selectedSuggestedPrompt:
          (u = e.selectedSuggestedPrompt) != null ? u : void 0,
        userMediaAttachments:
          e.userMediaAttachments != null
            ? [].concat(e.userMediaAttachments)
            : void 0,
        userMessageOTID: t.userMessageOTID,
      };
    }
    function c(t, n) {
      var r = e.get(t);
      r != null &&
        e.set(t, babelHelpers.extends({}, r, { isOnlyDictation: n }));
    }
    function d(t) {
      var n = e.get(t);
      n != null &&
        e.set(t, babelHelpers.extends({}, n, { isExistingConversation: !0 }));
    }
    function m(t) {
      var n;
      return (n = e.get(t)) != null ? n : null;
    }
    function p(t) {
      var n,
        r = (n = e.get(t)) != null ? n : null;
      return (e.delete(t), r);
    }
    ((l.setPendingWelcomeMessage = s),
      (l.buildMAIBAGeoPendingConsentInput = u),
      (l.setPendingWelcomeMessageDictationUsage = c),
      (l.markPendingWelcomeMessageForExistingConversation = d),
      (l.peekPendingWelcomeMessage = m),
      (l.consumePendingWelcomeMessage = p));
  },
  98,
);
