__d(
  "WAWebGetMaybeActiveChat",
  ["WAWebChatCollection", "WAWebNewsletterCollection"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e;
      return (e = o("WAWebChatCollection").ChatCollection.getActive()) != null
        ? e
        : r("WAWebNewsletterCollection").getActive();
    }
    l.getMaybeActiveChat = e;
  },
  98,
);
