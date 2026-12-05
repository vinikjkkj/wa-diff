__d(
  "WAWebExecApiCmdNewGroup",
  [
    "WALogger",
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebModalManager",
    "WAWebNavBarTypes",
    "WAWebNewGroupFlowLoadable",
    "WAWebNullFunc",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c() {
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()) {
        o("WAWebModalManager").ModalManager.open(
          u.jsx(
            o("WAWebReachoutTimelockRestrictedModalLoadable")
              .ReachoutTimelockRestrictedModalLoadable,
            {},
          ),
        );
        return;
      }
      (o("WAWebCmd").Cmd.closeStatusViewer(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
      var e = o("WAWebKeyboardTabUtils").FocusType.TABBABLE;
      if (o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()) {
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          { descriptorType: "new_group", isSubFlow: !1 },
          { focusType: e },
        );
        return;
      }
      var t = o("WAWebDrawerManager").createOwnedLeftDrawerClose(),
        n = t.close,
        r = t.onDrawerIdAssigned;
      o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
        u.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
          isSubFlow: !1,
          onCreateGroup: function (t) {
            return m(t, n);
          },
          onEnd: function () {
            return void n();
          },
        }),
        { focusType: e, onDrawerIdAssigned: r },
      );
    }
    async function d(e) {
      await m(e, function () {
        return o("WAWebDrawerManager").DrawerManager.closeDrawerLeftAsync();
      });
    }
    async function m(t, n) {
      var a = await t.then(function (e) {
        return e;
      }, o("WAWebNullFunc").returnNull);
      if (a != null)
        try {
          await n();
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Closing the new group flow failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("new-group-flow-close-failed");
        }
    }
    ((l.handleNewGroupDeeplink = c), (l.closeDrawerOnGroupCreation = d));
  },
  98,
);
