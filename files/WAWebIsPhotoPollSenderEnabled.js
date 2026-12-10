__d(
  "WAWebIsPhotoPollSenderEnabled",
  ["WAWebChatGetters", "WAWebNewsletterCommonGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebChatGetters").getIsNewsletter(e) &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
      );
    }
    l.isPhotoPollSenderEnabled = e;
  },
  98,
);
