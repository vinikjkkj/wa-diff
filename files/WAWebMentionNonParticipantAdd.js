__d(
  "WAWebMentionNonParticipantAdd",
  [
    "fbt",
    "WALogger",
    "WAWebConfirmPopup.react",
    "WAWebEmojiText.react",
    "WAWebFbtCommon",
    "WAWebGroupHistoryNewMemberAddDialog.react",
    "WAWebGroupHistoryNewMemberAddSendInfo",
    "WAWebModalManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = !1;
    async function m(e, t, n, r) {
      var o = r.confirmBeforeAdd,
        a = r.isShown,
        i = r.onAddCancelled,
        l = r.onAddDialogShown;
      if (!a() || d) return null;
      d = !0;
      var s = await p(e, t, n, {
        confirmBeforeAdd: o,
        isShown: a,
        onAddDialogShown: l,
      }).finally(function () {
        d = !1;
      });
      return (
        s == null &&
          b(function () {
            return i == null ? void 0 : i();
          }),
        s
      );
    }
    async function p(e, t, n, r) {
      var o = r.confirmBeforeAdd,
        a = r.isShown,
        i = r.onAddDialogShown,
        l = null,
        s = function () {
          l == null && ((l = a()), l && (i == null || i()));
        };
      return !(await v(o, s)) || !(l != null ? l : a())
        ? null
        : (s(), _(e, t, n));
    }
    async function _(e, t, n) {
      var a = e.groupMetadata,
        i =
          a == null
            ? null
            : await o(
                "WAWebGroupHistoryNewMemberAddSendInfo",
              ).resolveGroupHistoryNewMemberAddSendInfo(
                a,
                t,
                "group_history_send_adding_from_mention",
              ),
        l = e.contact.name;
      if (a != null && i != null)
        return o(
          "WAWebGroupHistoryNewMemberAddDialog.react",
        ).waitForGroupHistoryMentionAddDialog(a, l, t.id, n, i);
      var u = await o("WAWebConfirmPopup.react").waitForConfirmPopup({
        children: c.jsx(o("WAWebEmojiText.react").EmojiText, {
          text: s._(/*BTDS*/ "", [
            s._param("participant", n),
            s._param("subject", l),
          ]),
        }),
        okText: s._(/*BTDS*/ ""),
        cancelText: r("WAWebFbtCommon")("Cancel"),
      });
      return u ? { groupHistorySend: null } : null;
    }
    function f(e, t, n, r) {
      return t.participants.some(function (e) {
        return e.code === "403";
      })
        ? (g(r), !0)
        : y(e, t)
          ? (C(n, r), !0)
          : !1;
    }
    function g(e) {
      o("WAWebModalManager").ModalManager.once("close_modal", function () {
        o("WAWebModalManager")
          .ModalManager.existsAsync()
          .then(function (t) {
            t || e();
          });
      });
    }
    function h() {
      var e = !1,
        t = {};
      return (
        o("WAWebModalManager").ModalManager.on(
          "open_modal",
          function () {
            e = !0;
          },
          t,
        ),
        o("WAWebModalManager").ModalManager.on(
          "close_modal",
          function () {
            e = !1;
          },
          t,
        ),
        {
          isOpen: function () {
            return e;
          },
          stop: function () {
            o("WAWebModalManager").ModalManager.off(null, null, t);
          },
        }
      );
    }
    function y(e, t) {
      return (
        e.id.isBot() &&
        !t.participants.some(function (t) {
          return t.code === "200" && t.userWid.equals(e.id);
        })
      );
    }
    function C(e, t) {
      e.isOpen()
        ? o("WAWebModalManager").ModalManager.once("close_modal", function () {
            return b(t);
          })
        : t();
    }
    function b(t) {
      o("WAWebModalManager")
        .ModalManager.existsAsync()
        .then(function (e) {
          e
            ? o("WAWebModalManager").ModalManager.once(
                "close_modal",
                function () {
                  return b(t);
                },
              )
            : t();
        })
        .catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[MentionNonParticipantAdd] the picker reopen after the add failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("mention-picker-reopen-failed");
        });
    }
    async function v(e, t) {
      return e == null || (await e(t));
    }
    ((l.confirmNonParticipantAddWhileShown = m),
      (l.reopenWhenInvitedOrAgentRejected = f),
      (l.watchModalOpen = h));
  },
  226,
);
