__d(
  "WAWebNewsletterViewInviteAction",
  [
    "WALogger",
    "WAWebContactCollection",
    "WAWebLoadNewsletterPreviewChatAction",
    "WAWebModalManager",
    "WAWebNewsletterAdminInviteDialogOperation",
    "WAWebNewsletterCollection",
    "WAWebPDFNModal.react",
    "WAWebWamoPDFNGatingUtils",
    "err",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react"));
    async function d(e) {
      var t,
        n = e.expiration,
        a = e.invitee,
        i = e.isSentByMe,
        l = e.newsletterWid;
      if (!(l == null || n == null)) {
        var s = r("WAWebNewsletterCollection").get(l);
        if (!i) {
          var u = o(
            "WAWebWamoPDFNGatingUtils",
          ).hasAckedNewsletterAdminInviteNuxOrTos();
          return o("WAWebModalManager").ModalManager.open(
            c.jsx(r("WAWebPDFNModal.react"), {
              pdfnId: o(
                "WAWebWamoPDFNGatingUtils",
              ).getNewsletterAdminInviteNuxOrTos(),
              verifyTosAccepted: o("WAWebWamoPDFNGatingUtils")
                .hasAckedNewsletterAdminInviteNuxOrTos,
              runIfTosAccepted: function () {
                return m(l, n, u);
              },
            }),
          );
        }
        var d =
          a != null
            ? o("WAWebContactCollection").ContactCollection.get(a)
            : null;
        s != null &&
          s != null &&
          (t = s.newsletterMetadata) != null &&
          t.iAmAdminOrOwner() &&
          d != null &&
          o(
            "WAWebNewsletterAdminInviteDialogOperation",
          ).openNewsletterRevokeInvitePopupWithNewsletterInformation(
            s.id,
            d.id,
          );
      }
    }
    async function m(t, n, a) {
      var i = o(
        "WAWebNewsletterAdminInviteDialogOperation",
      ).captureNewsletterAdminInviteRequestCheckpoint();
      try {
        var l = await o(
          "WAWebLoadNewsletterPreviewChatAction",
        ).loadNewsletterPreviewChat(t.toString());
        if (l == null) throw r("err")("Failed to retrieve newsletter");
        if (!i.isCurrent()) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[openNewsletterAndInviteModal] admin invite open skipped, a newer dialog request took over",
              ])),
          );
          return;
        }
        o(
          "WAWebNewsletterAdminInviteDialogOperation",
        ).openNewsletterAcceptAdminInviteModal(l.id, n, a);
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[openNewsletterAndInviteModal] admin invite open failed ",
                "",
              ])),
            e,
          )
          .tags("newsletter")
          .sendLogs("newsletter-failed-to-open-newsletter-invite");
      } finally {
        i.dispose();
      }
    }
    l.viewNewsletterInviteAction = d;
  },
  98,
);
