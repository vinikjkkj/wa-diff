__d(
  "WAWebContactsAndGroupsMessageAction",
  [
    "WALogger",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsContactActions",
    "WAWebContactsAndGroupsGatingUtils",
    "WAWebContactsAndGroupsMessageCard.react",
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebContactsAndGroupsPageEvents",
    "WDSDialogBridge",
    "react",
    "useWAWebListener",
    "useWAWebOnUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = s.useRef;
    function d(e, t) {
      (t === void 0 && (t = "other"),
        o("WAWebContactsAndGroupsGatingUtils").isPeopleInlineChatEnabled()
          ? o(
              "WAWebContactsAndGroupsNavigationAction",
            ).openContactChatInContactsAndGroups(e, t)
          : m(e));
    }
    function m(e) {
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(
          r("WAWebContactsAndGroupsMessageCard.react"),
          {
            contactId: e.id,
            onClose: o("WDSDialogBridge").closeWDSDialog,
            onUnblock: function () {
              return o(
                "WAWebContactsAndGroupsContactActions",
              ).unblockContactFromContactsAndGroups(e, function (t) {
                return u.jsx(p, { contactId: e.id, children: t });
              });
            },
          },
          e.id.toString(),
        ),
      );
    }
    function p(t) {
      var n = t.children,
        a = t.contactId,
        i = c(!0);
      return (
        o("useWAWebListener").useListener(
          o("WAWebContactsAndGroupsPageEvents").contactsAndGroupsPageEvents,
          "close",
          function () {
            i.current = !1;
          },
        ),
        r("useWAWebOnUnmount")(function () {
          if (i.current) {
            var t = o("WAWebContactCollection").ContactCollection.get(a);
            if (t == null) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[contacts-and-groups] reopening the message card skipped, contact not in the collection",
                  ])),
              );
              return;
            }
            m(t);
          }
        }),
        n
      );
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.openContactsAndGroupsMessage = d),
      (l.openContactsAndGroupsMessageCard = m));
  },
  98,
);
