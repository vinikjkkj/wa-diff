__d(
  "WAWebMuseInitiatorNotice",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebLazyLoadedRetriable",
    "WAWebModalManager",
    "WAWebPDFNMetaModalLoadable",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = c || (c = o("react")),
      m = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebMuseInitiatorNoticeModal.react",
        )
          .__setRef("WAWebMuseInitiatorNotice")
          .load();
      }, "MuseInitiatorNoticeModal"),
      p = null;
    async function _(t) {
      var n,
        a = (n = t == null ? void 0 : t.isOverModal) != null ? n : !0,
        i = o("WAWebBotTosIds").getMuseGroupInitiatorNoticeId();
      if (i == null) return !1;
      try {
        if ((await h(), await y(), o("WAWebBotTos").hasAcceptedMuseGroupTos()))
          return !0;
        var l = await Promise.all([
            m(),
            o(
              "WAWebPDFNMetaModalLoadable",
            ).WAWebPDFNMetaModalLoadable.preload(),
          ]),
          s = l[0];
        return (a &&
          !(await o("WAWebModalManager").ModalManager.existsAsync())) ||
          (t == null || t.canShow == null ? void 0 : t.canShow()) === !1
          ? !1
          : await new Promise(function (e) {
              (f(a, function (t) {
                return d.jsx(s, {
                  modalManagerType: t,
                  noticeId: Number(i),
                  onAcceptSent: g,
                  onClosed: e,
                });
              }),
                t == null || t.onShown == null || t.onShown());
            });
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[MuseInitiatorNotice] failed to confirm the notice",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("muse-initiator-notice-confirm-failed"),
          !1
        );
      }
    }
    function f(e, t) {
      e
        ? o("WAWebModalManager").ModalManager.openSupportModal(t("support"))
        : o("WAWebModalManager").ModalManager.open(t("modal"));
    }
    function g(e) {
      p = e;
      var t = function () {
        p === e && (p = null);
      };
      e.then(t, t);
    }
    async function h() {
      var e = p;
      if (e != null)
        try {
          await o("WAPromiseTimeout").promiseTimeout(
            e,
            o("WAWebBotTos").GROUP_NOTICE_CONFIRMATION_TIMEOUT_MS,
            "Muse initiator notice stage write timed out",
          );
        } catch (e) {
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[MuseInitiatorNotice] notice stage write did not succeed: ",
                "",
              ])),
            String(e),
          );
        }
    }
    async function y() {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebBotTos").refreshMuseGroupTosNotices(),
          o("WAWebBotTos").GROUP_NOTICE_CONFIRMATION_TIMEOUT_MS,
          "Muse group notice refresh timed out",
        );
      } catch (e) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[MuseInitiatorNotice] notice stage refresh failed: ",
              "",
            ])),
          String(e),
        );
      }
    }
    l.confirmMuseInitiatorNotice = _;
  },
  98,
);
