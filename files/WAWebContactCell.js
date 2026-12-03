__d(
  "WAWebContactCell",
  [
    "WAWebBotUtils",
    "WAWebChatTextStatusWrapper",
    "WAWebContactGetters",
    "WAWebContactImage.react",
    "WAWebMetaAiSubtitle.react",
    "WAWebMobilePlatforms",
    "WAWebName.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return c({
        contactId: e.id,
        showBusinessCheckmark: o(
          "WAWebContactGetters",
        ).getShowBusinessCheckmarkAsPrimary(e),
      });
    }
    function c(e) {
      var t = e.contactId,
        n = e.showBusinessCheckmark,
        a = s.jsx(o("WAWebName.react").Name, {
          contactId: t,
          showBusinessCheckmark: n,
          showLabelIcon: o("WAWebMobilePlatforms").isSMB(),
          titlify: !0,
          ellipsify: !0,
          you: !0,
        }),
        i = null;
      o("WAWebBotUtils").isMetaAiBot(t)
        ? (i = s.jsx(r("WAWebMetaAiSubtitle.react"), {}))
        : t.isRegularUser() &&
          (i = s.jsx(o("WAWebChatTextStatusWrapper").TextStatus, {
            contactId: t,
            waitIdle: !0,
          }));
      var l = s.jsx(r("WAWebContactImage.react"), { contactId: t, size: 40 });
      return { primary: a, secondary: i, detailLeft: l };
    }
    ((l.getContactCellContent = u), (l.getContactCellContentFor = c));
  },
  98,
);
