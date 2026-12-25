__d(
  "WAWebPowerAdminHubSendNeededGroupInvitesAction",
  [
    "fbt",
    "WAWebContactsAndGroupsGroupTitle",
    "WAWebModalManager",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = null;
    function d(e) {
      return e.every(h) && e.some(y);
    }
    function m(e) {
      return e.some(function (e) {
        var t = e.result;
        return C(t).length > 0;
      });
    }
    function p(e, t) {
      (c == null || c(),
        (t == null ? void 0 : t.showAddedToasts) !== !1 &&
          e.forEach(function (e) {
            var t = e.group,
              n = e.result;
            return b(t, n);
          }),
        _(e, 0));
    }
    function _(e, t) {
      var n,
        r = e[t];
      if (r != null) {
        var o = C(r.result),
          a = (n = r.group.groupMetadata) == null ? void 0 : n.participants;
        if (o.length === 0 || a == null) {
          _(e, t + 1);
          return;
        }
        var i = !1,
          l = null,
          s = function () {
            ((i = !0), l == null || l(), (l = null), c === s && (c = null));
          },
          u = function () {
            i || (s(), _(e, t + 1));
          },
          d = function () {
            (l != null && f()) || u();
          };
        (a.sendForNeededAddRequest(o, d),
          !i && m(e.slice(t + 1)) && ((l = g(u, s)), (c = s)));
      }
    }
    function f() {
      var e = !1;
      return (
        o("WAWebModalManager").ModalManager.exists(function (t) {
          e = t;
        }),
        e
      );
    }
    function g(e, t) {
      var n = function (n) {
        n === "modal" && t();
      };
      return (
        o("WAWebModalManager").ModalManager.on("close_modal", e),
        o("WAWebModalManager").ModalManager.on("open_modal", t),
        o("WAWebModalManager").ModalManager.on("slot_unmounted", n),
        function () {
          (o("WAWebModalManager").ModalManager.off("close_modal", e),
            o("WAWebModalManager").ModalManager.off("open_modal", t),
            o("WAWebModalManager").ModalManager.off("slot_unmounted", n));
        }
      );
    }
    function h(e) {
      var t = e.result;
      return (
        t.type === "sent" &&
        t.receipts.every(function (e) {
          var t = e.status;
          return (
            t === "added" || t === "alreadyMember" || t === "privacyRestricted"
          );
        })
      );
    }
    function y(e) {
      var t = e.result;
      return (
        t.receipts.some(function (e) {
          var t = e.status;
          return t === "added";
        }) || C(t).length > 0
      );
    }
    function C(e) {
      return e.receipts.flatMap(function (e) {
        return e.status === "privacyRestricted" &&
          e.participant != null &&
          e.participant.code === "403"
          ? [e.participant]
          : [];
      });
    }
    function b(e, t) {
      var n = t.receipts.filter(function (e) {
        var t = e.status;
        return t === "added";
      }).length;
      n !== 0 &&
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, {
            msg: s._(/*BTDS*/ "", [
              s._plural(n, "number"),
              s._param(
                "group name",
                o(
                  "WAWebContactsAndGroupsGroupTitle",
                ).getContactsAndGroupsGroupTitle(e),
              ),
            ]),
          }),
        );
    }
    ((l.shouldHandOffAddResults = d),
      (l.hasNeededGroupInvites = m),
      (l.sendNeededGroupInvitesInTurn = p),
      (l.attachModalCloseAdvance = g));
  },
  226,
);
