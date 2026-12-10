__d(
  "WAWebGroupMembershipFormActions",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormTypes",
    "WAWebGroupSettingsService",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormSaveJob",
      ).__setRef("WAWebGroupMembershipFormActions");
    function u(e, t) {
      return p(e, t);
    }
    function c(e) {
      return p(e, null);
    }
    function d() {
      return (
        o("WAWebGroupMembershipFormDevStore").isGMFDevMode() ||
        o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormSettingEnabled()
      );
    }
    async function m(t) {
      try {
        await c(t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[gmf] delete after turning off approval failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("gmf-delete-form-after-approval-off-failed");
      }
    }
    function p(e, t) {
      if (!d())
        return Promise.reject(
          new (o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveError)(
            o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
              .NOT_AVAILABLE,
          ),
        );
      if (o("WAWebGroupMembershipFormDevStore").isGMFDevMode())
        return (
          o("WAWebGroupMembershipFormDevStore").saveDevMembershipForm(e, t),
          Promise.resolve()
        );
      var n = o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebGroupSettingsService").GroupSettingsService)
            .saveGroupMembershipForm(e, t)
        : s.load().then(function (n) {
            var r = n.saveGroupMembershipFormJob;
            return r(e, t);
          });
      return n.then(function (e) {
        if (e.type === "error")
          throw new (o(
            "WAWebGroupMembershipFormTypes",
          ).GroupMembershipFormSaveError)(e.code);
      });
    }
    ((l.saveGroupMembershipForm = u),
      (l.deleteGroupMembershipForm = c),
      (l.isGroupMembershipFormWriteAvailable = d),
      (l.deleteGroupMembershipFormInBackground = m));
  },
  98,
);
