__d(
  "WAWebBusinessFolderKillSwitchListener",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBusinessFolderGatingUtils",
    "WAWebBusinessFolderUserPrefs",
    "WAWebMobilePlatforms",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null;
    function c() {
      var e;
      ((e = o("WAWebBackendEventBus")).BackendEventBus.off(
        e.BackendEvent.AB_PROPS_LOADED,
        p,
      ),
        e.BackendEventBus.off(e.BackendEvent.ON_AB_PROPS_UPDATE, p),
        e.BackendEventBus.onAbPropsLoaded(p),
        e.BackendEventBus.onAbPropsUpdate(p),
        p());
    }
    async function d() {
      o("WAWebMobilePlatforms").isSMB() ||
        !o(
          "WAWebBusinessFolderGatingUtils",
        ).isBusinessFolderKillSwitchEnabled() ||
        !o("WAWebBusinessFolderUserPrefs").getBusinessFolderSyncedActivated() ||
        (u == null &&
          (u = m().finally(function () {
            u = null;
          })),
        await u);
    }
    async function m() {
      (await o(
        "WAWebBusinessFolderUserPrefs",
      ).clearBusinessFolderSyncedActivated(),
        o("WAWebBackendApi").frontendFireAndForget("applyAppSetting", {
          field: "businessFolderActivation",
          value: !1,
        }),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "BusinessFolderKillSwitch: cleared synced activation",
            ])),
        ));
    }
    function p() {
      d().catch(function (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "BusinessFolderKillSwitch: failed to clear activation",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("business-folder-kill-switch-clear-failed");
      });
    }
    ((l.registerBusinessFolderKillSwitchListener = c),
      (l.clearBusinessFolderActivationIfKilled = d));
  },
  98,
);
