__d(
  "WAWebBusinessWebPageUsernameCreation",
  [
    "$InternalEnum",
    "WAWebContactCollection",
    "WAWebCreateUsernameDrawer.react",
    "WAWebDrawerManager",
    "WAWebFrontendContactGetters",
    "WAWebUserUtils",
    "WAWebUsernameCreationActionLogger",
    "WAWebUsernameCreationInfoDrawer.react",
    "WAWebUsernameTypes",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumUsernameCreationActionName",
    "WAWebWamEnumUsernameCreationCurrentScreen",
    "WAWebWamEnumUsernameCreationFlowType",
    "react",
    "useWAWebFlow",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e.useEffect,
      c = n("$InternalEnum").Mirrored(["Info", "Create"]);
    function d(e, t, n) {
      p(
        e,
        s.jsx(m, {
          onExit: (function (e) {
            function t(t) {
              return e.apply(this, arguments);
            }
            return (
              (t.toString = function () {
                return e.toString();
              }),
              t
            );
          })(function (r) {
            (n == null ? _(e) : n(), t(r));
          }),
        }),
      );
    }
    function m(e) {
      var t = e.onExit,
        n = o("useWAWebFlow").useFlow(c.Info, {
          transitions: o("useWAWebFlow").FlowTransitions.None,
        }),
        a = n[0],
        i = n[1];
      (u(function () {
        o(
          "WAWebUsernameCreationActionLogger",
        ).UsernameCreationActionLogger.resetSessionId();
      }, []),
        u(
          function () {
            i.step === c.Info &&
              o(
                "WAWebUsernameCreationActionLogger",
              ).UsernameCreationActionLogger.logView(
                o("WAWebWamEnumUsernameCreationCurrentScreen")
                  .USERNAME_CREATION_CURRENT_SCREEN.USERNAME_EDUCATION,
                o("WAWebWamEnumUsernameCreationFlowType")
                  .USERNAME_CREATION_FLOW_TYPE.CREATION,
              );
          },
          [i.step],
        ));
      var l = function (n) {
        t(n != null ? n : f());
      };
      if (i.step == null) return null;
      var d =
        i.step === c.Info
          ? s.jsx(r("WAWebUsernameCreationInfoDrawer.react"), {
              onBack: function () {
                (g(), l(null));
              },
              onContinue: function () {
                (o(
                  "WAWebUsernameCreationActionLogger",
                ).UsernameCreationActionLogger.log({
                  usernameCreationCurrentScreen: o(
                    "WAWebWamEnumUsernameCreationCurrentScreen",
                  ).USERNAME_CREATION_CURRENT_SCREEN.USERNAME_EDUCATION,
                  usernameCreationActionName: o(
                    "WAWebWamEnumUsernameCreationActionName",
                  ).USERNAME_CREATION_ACTION_NAME.CLICK_CREATE_USERNAME,
                  usernameCreationFlowType: o(
                    "WAWebWamEnumUsernameCreationFlowType",
                  ).USERNAME_CREATION_FLOW_TYPE.CREATION,
                }),
                  i.push(c.Create));
              },
            })
          : s.jsx(r("WAWebCreateUsernameDrawer.react"), {
              contactId: o("WAWebUserUtils").getMeUserOrThrow(),
              onBack: function () {
                (g(), i.pop());
              },
              onUsernameCreated: l,
            });
      return s.jsx(a, { flow: i, children: d });
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e, t) {
      e === o("WAWebWamEnumEntryPoint").ENTRY_POINT.NAV_BAR
        ? o("WAWebDrawerManager").DrawerManager.openDrawerMid(t)
        : o("WAWebDrawerManager").DrawerManager.openDrawerLeft(t);
    }
    function _(e) {
      e === o("WAWebWamEnumEntryPoint").ENTRY_POINT.NAV_BAR
        ? o("WAWebDrawerManager").DrawerManager.closeDrawerMid()
        : o("WAWebDrawerManager").DrawerManager.closeDrawerLeft();
    }
    function f() {
      var e = o("WAWebContactCollection").ContactCollection.get(
        o("WAWebUserUtils").getMeUserOrThrow(),
      );
      return e == null
        ? null
        : o("WAWebUsernameTypes").serializeMaybeUsername(
            o("WAWebFrontendContactGetters").getUsername(e),
          );
    }
    function g() {
      o(
        "WAWebUsernameCreationActionLogger",
      ).UsernameCreationActionLogger.logBackClicked(
        o("WAWebWamEnumUsernameCreationCurrentScreen")
          .USERNAME_CREATION_CURRENT_SCREEN.USERNAME_EDUCATION,
        o("WAWebWamEnumUsernameCreationFlowType").USERNAME_CREATION_FLOW_TYPE
          .CREATION,
      );
    }
    ((l.openBusinessWebPageUsernameCreation = d),
      (l.WAWebBusinessWebPageUsernameCreationFlow = m));
  },
  98,
);
