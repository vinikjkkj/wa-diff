__d(
  "WAWebContactsAndGroupsBlockContactsAction",
  [
    "fbt",
    "WAWebActionToast.react",
    "WAWebBlockContactAction",
    "WAWebBlockContants",
    "WAWebContactGetters",
    "WAWebContactsAndGroupsContacts",
    "WAWebContactsAndGroupsOneByOne",
    "WAWebContactsAndGroupsRequestPacers",
    "WAWebFindChatAction",
    "WAWebFrontendContactGetters",
    "WAWebToastManager",
    "WDSConfirmDialog.react",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return e.filter(function (e) {
        return (
          !o("WAWebFrontendContactGetters").getIsContactBlocked(e) && !_(e)
        );
      });
    }
    function d(e, t, n) {
      var a = !1,
        i = function (i) {
          a ||
            ((a = !0),
            o("WDSDialogBridge").closeWDSDialog(),
            i && (t(), m(e, n)));
        };
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(r("WDSConfirmDialog.react"), {
          confirmLabel: s._(/*BTDS*/ ""),
          description: s._(/*BTDS*/ ""),
          destructive: !0,
          onConfirm: function () {
            return i(!0);
          },
          onDismiss: function () {
            return i(!1);
          },
          open: !0,
          testid: "contacts-and-groups-block-contacts-confirm",
          title: s._(/*BTDS*/ "", [s._plural(e.length, "count")]),
        }),
      );
    }
    function m(e, t) {
      var n = 0,
        r = o("WAWebContactsAndGroupsOneByOne").runOneByOneForResult(
          e,
          async function (e) {
            (await f(e)) || n++;
          },
          null,
          o("WAWebContactsAndGroupsRequestPacers").blockRateLimit.waitOut,
        ),
        a = r.then(function (t) {
          var r = t.failedCount;
          return new (o("WAWebActionToast.react").ActionType)(
            g(e.length - r - n, r, n),
          );
        });
      (o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebActionToast.react").ActionToast, {
          initialAction: new (o("WAWebActionToast.react").ActionType)(
            p(e.length),
          ),
          pendingAction: a,
        }),
      ),
        r.then(function (e) {
          var r = e.errorCode,
            a = e.failedCount;
          return t(
            o("WAWebContactsAndGroupsOneByOne").getBulkActionResult(a + n, r),
          );
        }));
    }
    function p(e) {
      return e > o("WAWebContactsAndGroupsRequestPacers").BLOCKS_PER_WINDOW
        ? s._(/*BTDS*/ "", [s._plural(e, "count")])
        : s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    function _(e) {
      var t,
        n =
          (t = o("WAWebContactsAndGroupsContacts").getContactChat(e)) == null
            ? void 0
            : t.contact;
      return (
        o("WAWebContactGetters").getIsBusiness(e) ||
        (n != null && o("WAWebContactGetters").getIsBusiness(n))
      );
    }
    async function f(e) {
      var t = await o("WAWebFindChatAction").findOrCreateLatestChat(
          e.id,
          "chatListUtils",
        ),
        n = t.chat;
      return o("WAWebContactGetters").getIsBusiness(e) ||
        o("WAWebContactGetters").getIsBusiness(n.contact)
        ? !1
        : (await o(
            "WAWebContactsAndGroupsRequestPacers",
          ).blockContactPacer.waitForTurn(),
          await o("WAWebBlockContactAction").blockContact({
            blockEntryPoint:
              o("WAWebBlockContants").BlockEntryPoint.ChatListContextMenuBlock,
            contact: n.contact,
            showToast: !1,
          }),
          !0);
    }
    function g(e, t, n) {
      return n > 0
        ? h(e, t)
        : t === 0
          ? s._(/*BTDS*/ "", [s._plural(e, "count")])
          : e === 0
            ? s._(/*BTDS*/ "", [s._plural(t, "count")])
            : s._(/*BTDS*/ "", [
                s._plural(e, "blockedCount"),
                s._plural(t, "notBlockedCount"),
              ]);
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e, t) {
      return e === 0 && t === 0
        ? s._(/*BTDS*/ "")
        : t === 0
          ? s._(/*BTDS*/ "", [s._plural(e, "count")])
          : e === 0
            ? s._(/*BTDS*/ "", [s._plural(t, "count")])
            : s._(/*BTDS*/ "", [
                s._plural(e, "blockedCount"),
                s._plural(t, "notBlockedCount"),
              ]);
    }
    ((h.displayName = h.name + " [from " + i.id + "]"),
      (l.getContactsToBlock = c),
      (l.blockContactsFromContactsAndGroups = d));
  },
  226,
);
