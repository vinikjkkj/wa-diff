__d(
  "WAWebSuggestibleContact",
  ["WAWebBotUtils", "WAWebContactExternalUserState", "WAWebUserUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return !s.some(function (t) {
        return t(e);
      });
    }
    var s = [
      function (e) {
        return o("WAWebUserUtils").isMeAccount(e.id);
      },
      function (e) {
        return e.isContactBlocked;
      },
      function (e) {
        return e.id.isBot();
      },
      function (e) {
        return o("WAWebBotUtils").isAnyMetaAiBot(e.id);
      },
      function (e) {
        return o("WAWebBotUtils").isBusinessAssistantBot(e.id);
      },
      function (e) {
        return e.id.equals(o("WAWebBotUtils").META_BOT_LID_WID);
      },
      function (e) {
        return e.id.isAiHub();
      },
      function (e) {
        return e.id.isPSA();
      },
      function (e) {
        var t;
        return (
          ((t = e.externalUserState) != null
            ? t
            : o("WAWebContactExternalUserState").ExternalUserState.Unset) !==
          o("WAWebContactExternalUserState").ExternalUserState.Unset
        );
      },
    ];
    l.isSuggestibleContact = e;
  },
  98,
);
