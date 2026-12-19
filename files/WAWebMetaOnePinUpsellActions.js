__d(
  "WAWebMetaOnePinUpsellActions",
  [
    "WALogger",
    "WAWebMetaOnePinUpsellGating",
    "WAWebModalManager",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsMeUser",
    "getErrorSafe",
    "react",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = r("requireDeferred")("WAWebMetaOnePinUpsellModal.react").__setRef(
        "WAWebMetaOnePinUpsellActions",
      ),
      d = null;
    async function m(e, t) {
      var n,
        r = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      if (
        r == null ||
        (await o(
          "WAWebMetaOnePinUpsellGating",
        ).prefetchMetaOnePinUpsellRegistration(e),
        ((n = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
          ? void 0
          : n.equals(r)) !== !0 ||
          !o("WAWebMetaOnePinUpsellGating").canOfferMetaOnePinUpsell(e))
      )
        return !1;
      var a = e.toString(),
        i = d;
      if (i != null && i.chat === a && i.opening != null) return i.opening;
      if (!o("WAWebMetaOnePinUpsellGating").shouldShowMetaOnePinUpsell(e))
        return !1;
      var l = { chat: a };
      d = l;
      var s = p(e, t, l);
      l.opening = s;
      var u = await s;
      return (u || _(l), u);
    }
    async function p(t, n, a) {
      var i = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      try {
        var l,
          s = await c.load();
        if (
          i == null ||
          ((l = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : l.equals(i)) !== !0 ||
          !o("WAWebMetaOnePinUpsellGating").canOfferMetaOnePinUpsell(t)
        )
          return !1;
        if (d !== a) {
          var m, p;
          return (m = (p = d) == null ? void 0 : p.opening) != null ? m : !1;
        }
        var f = u.jsx(s, {
          chatId: t,
          pinLimit: n,
          sessionId: r("WAWebPonyfillsCryptoRandomUUID")(),
          onClose: function () {
            return _(a);
          },
        });
        o("WAWebModalManager").ModalManager.openAlert(f);
        var g = function (t) {
            t !== f && _(a);
          },
          h = function () {
            return _(a);
          };
        return (
          o("WAWebModalManager").ModalManager.on("open_alert", g),
          o("WAWebModalManager").ModalManager.on("close_alert", h),
          (a.stopWatching = function () {
            (o("WAWebModalManager").ModalManager.off("open_alert", g),
              o("WAWebModalManager").ModalManager.off("close_alert", h));
          }),
          !0
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta One pin upsell failed to open",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-one-pin-upsell-open-failed"),
          !1
        );
      }
    }
    function _(e) {
      (e.stopWatching == null || e.stopWatching(),
        (e.stopWatching = void 0),
        d === e && (d = null));
    }
    l.maybeShowMetaOnePinUpsell = m;
  },
  98,
);
