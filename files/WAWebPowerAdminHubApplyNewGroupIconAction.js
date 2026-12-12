__d(
  "WAWebPowerAdminHubApplyNewGroupIconAction",
  [
    "fbt",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebContactProfilePicThumbBridge",
    "WAWebProfilePicThumbCollection",
    "WAWebProfilePictureService",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    async function m(t, n) {
      var a = o(
        "WAWebProfilePicThumbCollection",
      ).ProfilePicThumbCollection.gadd(t);
      if (!a.canSet()) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] new group icon not allowed",
              ])),
          )
          .sendLogs("power-admin-hub-new-group-icon-not-allowed"),
          p());
        return;
      }
      try {
        var i = await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebProfilePictureService").ProfilePictureService,
                ).sendSetPicture
              : o("WAWebContactProfilePicThumbBridge").sendSetPicture
          )(t, n.thumb, n.full),
          l = i.eurl,
          s = i.tag;
        a.set({ eurl: l, tag: s });
      } catch (e) {
        (o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] new group icon dropped",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("power-admin-hub-new-group-icon-failed"),
          p());
      }
    }
    function p() {
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    l.applyNewGroupIcon = m;
  },
  226,
);
