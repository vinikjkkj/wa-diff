__d(
  "WAWebStartNewsletterAdminProfileHydrationWhenEnabled",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBackendEventBusTypes",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterGatingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      if (!u()) {
        var e = function () {
          u() &&
            o("WAWebBackendEventBus").BackendEventBus.off(
              o("WAWebBackendEventBusTypes").BackendEvent.ON_AB_PROPS_UPDATE,
              e,
            );
        };
        o("WAWebBackendEventBus").BackendEventBus.onAbPropsUpdate(e);
      }
    }
    function u() {
      if (
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() ||
        !o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterAdminProfilesIdOnlyResolutionEnabled()
      )
        return !1;
      try {
        return (
          o("WAWebBackendApi").frontendFireAndForget(
            "startNewsletterAdminProfileHydration",
          ),
          !0
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "newsletter admin profile hydration startup failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-admin-profile-hydration-startup-failed"),
          !1
        );
      }
    }
    l.startNewsletterAdminProfileHydrationWhenEnabled = s;
  },
  98,
);
