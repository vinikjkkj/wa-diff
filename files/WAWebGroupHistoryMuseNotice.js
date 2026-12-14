__d(
  "WAWebGroupHistoryMuseNotice",
  [
    "WAWebBotTos",
    "WAWebChatCollection",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupHistoryGating",
    "WAWebModalManager",
    "WAWebMuseInitiatorNotice",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        sendUnlessNoticeOpens: function () {
          return Promise.resolve(!0);
        },
      },
      s = new Set();
    function u(t, n, r) {
      var a = f(n, r),
        i = function () {
          return (
            o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(t) &&
            o("WAWebGroupHistoryGating").isMuseGroupHistoryShareEnabled() &&
            !o("WAWebBotTos").hasAcceptedMuseGroupTos()
          );
        },
        l = null,
        u = function () {
          var e;
          return ((e = l) == null ? void 0 : e.isJoinable()) === !0 ? l : null;
        },
        m = function () {
          var e;
          if (!i()) return Promise.resolve(!1);
          var t = (e = u()) != null ? e : d(a);
          return ((l = t), t.holdsSend);
        };
      if (!a.isAtOrigin()) return e;
      if (!i()) a.open();
      else {
        if (s.has(t)) return e;
        c(t, a, r.chat);
      }
      return {
        sendUnlessNoticeOpens: async function (t) {
          var e = u() != null,
            n = (await m()) || e;
          return (n || (await t()), n);
        },
      };
    }
    function c(e, t, n) {
      var r = function () {
          return o("WAWebChatCollection").ChatCollection.getActive() === n;
        },
        a = !1;
      (s.add(e),
        o("WAWebMuseInitiatorNotice")
          .confirmMuseInitiatorNotice({
            canShow: t.isAtOrigin,
            isOverModal: t.opensOverModal,
            onShown: function () {
              a = !0;
            },
          })
          .finally(function () {
            s.delete(e);
            var n = function () {
              r() &&
                (t.opensOverModal
                  ? t.reopenOverModal()
                  : (a || !g()) && t.open());
            };
            a ? _(t.opensOverModal, n) : n();
          }));
    }
    function d(e) {
      var t = p(),
        n = !1,
        r = m(e, t).finally(function () {
          n = !0;
        });
      return {
        holdsSend: r,
        isJoinable: function () {
          return !n && !t.hasClosed();
        },
      };
    }
    async function m(e, t) {
      var n = !1,
        r = !1,
        a = await o("WAWebMuseInitiatorNotice")
          .confirmMuseInitiatorNotice({
            canShow: function () {
              return !t.hasClosed();
            },
            onShown: function () {
              ((n = !0), (r = e.isOpenOverModal()));
            },
          })
          .finally(t.stopWatching);
      return (r && _(!0, e.reopenOverModal), n || !a || t.hasClosed());
    }
    function p() {
      var e = h() ? "close_support" : "close_modal",
        t = !1,
        n = function () {
          ((t = !0), o("WAWebModalManager").ModalManager.off(e, n));
        };
      return (
        o("WAWebModalManager").ModalManager.on(e, n),
        {
          hasClosed: function () {
            return t;
          },
          stopWatching: function () {
            return o("WAWebModalManager").ModalManager.off(e, n);
          },
        }
      );
    }
    function _(e, t) {
      if (!(e ? h() : g())) {
        t();
        return;
      }
      var n = function () {
        (o("WAWebModalManager").ModalManager.off("close_support", n),
          o("WAWebModalManager").ModalManager.off("close_modal", n),
          t());
      };
      (e && o("WAWebModalManager").ModalManager.on("close_support", n),
        o("WAWebModalManager").ModalManager.on("close_modal", n));
    }
    function f(e, t) {
      var n = t.isOverModal,
        r = !1,
        a = function () {
          (o("WAWebModalManager").ModalManager.off("close_support", a),
            o("WAWebModalManager").ModalManager.off("close_modal", a),
            (r = !1));
        },
        i = function () {
          (n &&
            ((r = !0),
            o("WAWebModalManager").ModalManager.on("close_support", a),
            o("WAWebModalManager").ModalManager.on("close_modal", a)),
            e());
        },
        l = function () {
          return (
            o("WAWebChatCollection").ChatCollection.getActive() === t.chat &&
            g() === n &&
            (!n || !t.hasModalChanged())
          );
        };
      return {
        isAtOrigin: l,
        isOpenOverModal: function () {
          return r;
        },
        open: i,
        opensOverModal: n,
        reopenOverModal: function () {
          l() && i();
        },
      };
    }
    function g() {
      var e = !1;
      return (
        o("WAWebModalManager").ModalManager.exists(function (t) {
          e = t;
        }),
        e
      );
    }
    function h() {
      var e = !1;
      return (
        o("WAWebModalManager").ModalManager.existsSupportModal(function (t) {
          e = t;
        }),
        e
      );
    }
    l.openHistoryPopupWithMuseNotice = u;
  },
  98,
);
