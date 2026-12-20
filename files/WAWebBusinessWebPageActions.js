__d(
  "WAWebBusinessWebPageActions",
  [
    "fbt",
    "WAWebBusinessProfileCollection",
    "WAWebBusinessProfileTypes",
    "WAWebBusinessWebPageCreateMutation",
    "WAWebBusinessWebPageDeleteMutation",
    "WAWebCopyToClipboard",
    "WAWebExternalLink.react",
    "WDSToastImperativeHost",
  ],
  function (t, n, r, o, a, i, l, s) {
    async function e(e) {
      var t = await o(
        "WAWebBusinessWebPageCreateMutation",
      ).publishBusinessWebPage(e);
      if (t) {
        var n;
        (n = o(
          "WAWebBusinessProfileCollection",
        ).BusinessProfileCollection.getMeBusinessProfile()) == null ||
          n.set({ customUrlPath: e });
      }
      return t;
    }
    async function u(e) {
      var t = await o(
        "WAWebBusinessWebPageDeleteMutation",
      ).deleteBusinessWebPage(e);
      if (t) {
        var n;
        (n = o(
          "WAWebBusinessProfileCollection",
        ).BusinessProfileCollection.getMeBusinessProfile()) == null ||
          n.set({ customUrlPath: null });
      }
      return t;
    }
    function c(e) {
      o("WAWebExternalLink.react").openExternalLink(m(e), {
        noApiCmdHandling: !0,
      });
    }
    async function d(e) {
      var t = await o("WAWebCopyToClipboard").copyTextToClipboard(m(e));
      t &&
        o("WDSToastImperativeHost").showWDSToast({
          message: s._(/*BTDS*/ ""),
          testid: "business_web_page_link_copied_toast",
        });
    }
    function m(e) {
      return (
        "https://" + o("WAWebBusinessProfileTypes").BUSINESS_URL_DOMAIN + e
      );
    }
    ((l.publishMyBusinessWebPage = e),
      (l.deleteMyBusinessWebPage = u),
      (l.openBusinessWebPage = c),
      (l.copyBusinessWebPageLink = d));
  },
  226,
);
