__d(
  "WAWebBusinessWebPageMetaOneNavigation",
  [
    "WAWebBusinessProfileGetters",
    "WAWebBusinessWebPageCreateDialog.react",
    "WAWebBusinessWebPageGating",
    "WAWebBusinessWebPageUsernameCreation",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebDrawerManager",
    "WAWebFrontendContactGetters",
    "WAWebGetCurrentAccountBizProfileDrawerContent",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return o("WAWebBusinessWebPageGating").isBusinessWebPageRolloutEnabled()
        ? function () {
            var t = function () {
                o("WAWebDrawerManager").DrawerManager.openDrawerMid(
                  r("WAWebGetCurrentAccountBizProfileDrawerContent")(
                    e,
                    function () {
                      return o(
                        "WAWebDrawerManager",
                      ).DrawerManager.closeDrawerMid();
                    },
                  ),
                );
              },
              n = function (r) {
                return o(
                  "WAWebBusinessWebPageUsernameCreation",
                ).openBusinessWebPageUsernameCreation(e, r, t);
              };
            (t(), c(e, n));
          }
        : null;
    }
    function c(e, t) {
      var n = o("WAWebContactCollection").ContactCollection.get(
          o("WAWebUserUtils").getMeUserOrThrow(),
        ),
        a = n == null ? null : o("WAWebContactGetters").getBusinessProfile(n);
      if (
        !(
          n == null ||
          a == null ||
          o("WAWebBusinessProfileGetters").getIsAuthorizedAgent(a) === !0 ||
          o("WAWebBusinessProfileGetters").getCustomUrlPath(a) != null
        )
      ) {
        var i = o("WAWebUsernameTypes").serializeMaybeUsername(
          o("WAWebFrontendContactGetters").getUsername(n),
        );
        o("WAWebBusinessWebPageGating").canCreateBusinessWebPage(i) &&
          o("WDSDialogBridge").openWDSDialog(
            s.jsx(r("WAWebBusinessWebPageCreateDialog.react"), {
              entryPoint: e,
              onStartUsernameCreation: t,
              username: i,
            }),
          );
      }
    }
    l.getBusinessWebPageOpenerForMetaOne = u;
  },
  98,
);
