__d(
  "WAWebNewsletterAdminInviteDialogOperation",
  [
    "fbt",
    "WALogger",
    "WAWebContactCollection",
    "WAWebGetMaybeChatById",
    "WAWebModalManager",
    "WAWebNewsletterAcceptAdminInviteAction",
    "WAWebNewsletterAcceptAdminInviteModal.react",
    "WAWebNewsletterErrorPopups.react",
    "WAWebNewsletterRevokeInvitePopup.react",
    "WAWebNoop",
    "WAWebRevokeNewsletterAdminInviteAction",
    "WAWebShowGenericErrorToastAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSDialogBridge",
    "WDSIconIcPersonCancel.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react")),
      _ = 0;
    function f(e, t, n) {
      return y(
        function (o) {
          return p.jsx(
            r("WAWebNewsletterAcceptAdminInviteModal.react"),
            babelHelpers.extends({}, o, {
              chatId: e,
              expiration: t,
              extendedNux: n,
            }),
          );
        },
        async function () {
          (await o(
            "WAWebNewsletterAcceptAdminInviteAction",
          ).acceptNewsletterAdminInviteAction(e),
            o("WAWebToastManager").ToastManager.open(
              p.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
            ));
        },
        o("WAWebNewsletterErrorPopups.react")
          .openNewsletterCouldNotAcceptInvitePopup,
      );
    }
    function g(e, t) {
      return b(e, t, function (e) {
        return p.jsx(
          o("WAWebNewsletterRevokeInvitePopup.react")
            .NewsletterRevokeInvitePopupWithContactName,
          babelHelpers.extends({}, e, { contactId: t }),
        );
      });
    }
    function h(e, t) {
      return b(e, t, function (t) {
        return p.jsx(
          o("WAWebNewsletterRevokeInvitePopup.react")
            .NewsletterRevokeInvitePopupWithNewsletterInformation,
          babelHelpers.extends({}, t, { chatId: e }),
        );
      });
    }
    function y(t, n, a) {
      var i = ++_,
        l = !1,
        s = null,
        c = r("WAWebNoop"),
        d = function () {
          var e;
          return i === _ && ((e = s) == null ? void 0 : e.isCurrent()) === !0;
        },
        m = function () {
          var e;
          (e = s) == null || e.close();
        },
        p = async function () {
          if (!l) {
            var t = C();
            l = !0;
            try {
              await n();
            } catch (n) {
              (o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter-admin-invite] retry failed",
                    ])),
                )
                .catching(r("getErrorSafe")(n))
                .sendLogs("newsletter-admin-invite-retry-failed"),
                i === _ && t.isCurrent()
                  ? a(r("getErrorSafe")(n), p)
                  : r("WAWebShowGenericErrorToastAction")());
            } finally {
              ((l = !1), t.dispose());
            }
          }
        },
        f = async function () {
          if (!(l || !d())) {
            l = !0;
            try {
              (await n(), m());
            } catch (e) {
              (o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter-admin-invite] operation failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("newsletter-admin-invite-operation-failed"),
                d()
                  ? (m(), a(r("getErrorSafe")(e), p))
                  : r("WAWebShowGenericErrorToastAction")());
            } finally {
              l = !1;
            }
          }
        };
      return (
        (s = o("WDSDialogBridge").openWDSDialogWithLifetime(
          t({ isCurrent: d, onConfirm: f, onDismiss: m }),
          function () {
            return c();
          },
        )),
        (c = v(m)),
        s.isCurrent() || c(),
        s
      );
    }
    function C() {
      var e = _,
        t = o(
          "WAWebNewsletterErrorPopups.react",
        ).captureNewsletterModalRequest(),
        n = !0,
        r = S(function () {
          n = !1;
        });
      return {
        isCurrent: function () {
          return n && e === _ && t.isCurrent();
        },
        dispose: function () {
          (t.release(), r());
        },
      };
    }
    function b(e, t, n) {
      return y(
        n,
        async function () {
          var n = o("WAWebGetMaybeChatById").getMaybeChatById(e);
          if (n == null) {
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-revoke-invite] revoke skipped, chat left the collection",
                ])),
            );
            return;
          }
          var a = o("WAWebContactCollection").ContactCollection.get(t);
          if (a == null) {
            o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-revoke-invite] revoke skipped, contact not in the collection",
                ])),
            );
            return;
          }
          (await o(
            "WAWebRevokeNewsletterAdminInviteAction",
          ).revokeNewsletterAdminInviteAction(n, a),
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "default",
              Icon: r("WDSIconIcPersonCancel.react"),
              message: s._(/*BTDS*/ ""),
            }));
        },
        function (e, n) {
          return o(
            "WAWebNewsletterErrorPopups.react",
          ).openNewsletterCouldNotRevokeInvitePopup(t, n);
        },
      );
    }
    function v(e) {
      var t;
      ((t = o("WAWebModalManager")).ModalManager.on("open_modal", e),
        t.ModalManager.on("open_support", e));
      var n = S(e);
      return (
        t.ModalManager.on("close_modal", e),
        t.ModalManager.on("close_support", e),
        t.ModalManager.on("slot_unmounted", e),
        function () {
          var t;
          ((t = o("WAWebModalManager")).ModalManager.off("open_modal", e),
            t.ModalManager.off("open_support", e),
            t.ModalManager.off("close_modal", e),
            t.ModalManager.off("close_support", e),
            t.ModalManager.off("slot_unmounted", e),
            n());
        }
      );
    }
    function S(e) {
      var t;
      return (
        (t = o("WAWebModalManager")).ModalManager.on("open_alert", e),
        t.ModalManager.on("open_media", e),
        t.ModalManager.on("close_alert", e),
        t.ModalManager.on("close_media", e),
        function () {
          var t;
          ((t = o("WAWebModalManager")).ModalManager.off("open_alert", e),
            t.ModalManager.off("open_media", e),
            t.ModalManager.off("close_alert", e),
            t.ModalManager.off("close_media", e));
        }
      );
    }
    ((l.openNewsletterAcceptAdminInviteModal = f),
      (l.openNewsletterRevokeInvitePopupWithContactName = g),
      (l.openNewsletterRevokeInvitePopupWithNewsletterInformation = h),
      (l.openNewsletterAdminInviteOperationDialog = y),
      (l.captureNewsletterAdminInviteRequestCheckpoint = C));
  },
  226,
);
