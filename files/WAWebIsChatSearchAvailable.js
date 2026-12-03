__d(
  "WAWebIsChatSearchAvailable",
  ["WAWebChatGetters", "WAWebNewsletterGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        !o("WAWebChatGetters").getIsNewsletter(e) ||
        o("WAWebNewsletterGatingUtils").isNewsletterSearchEnabled(
          e.newsletterMetadata,
        )
      );
    }
    l.isChatSearchAvailable = e;
  },
  98,
);
