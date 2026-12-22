__d(
  "WAWebBusinessFolderActivationSync",
  [
    "WALogger",
    "WAPromiseEach",
    "WAWebBackendApi",
    "WAWebBusinessFolderGatingUtils",
    "WAWebBusinessFolderKillSwitchListener",
    "WAWebBusinessFolderUserPrefs",
    "WAWebMobilePlatforms",
    "WAWebSyncdAction",
    "WAWebSyncdConst",
    "WAWebSyncdIndexUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.collectionName = o("WAWebSyncdConst").CollectionName.RegularLow),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.getVersion = function () {
            return 1;
          }),
          (r.getAction = function () {
            return o("WAWebSyncdConst").Actions.BusinessFolderActivation;
          }),
          (r.applyMutations = async function (t) {
            var e = this;
            return o("WAPromiseEach").promiseEach(t, function (t) {
              return e.applyMutation(t);
            });
          }),
          (r.applyMutation = async function (n) {
            var t;
            if (n.indexParts.length !== 1) return this.malformedActionIndex();
            if (o("WAWebMobilePlatforms").isSMB())
              return {
                actionState: o("WAWebSyncdConst").SyncActionState.Skipped,
              };
            if (n.operation !== "set")
              return (
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      ": unsupported operation ",
                      "",
                    ])),
                  n.indexParts[0],
                  n.operation,
                ),
                {
                  actionState: o("WAWebSyncdConst").SyncActionState.Unsupported,
                }
              );
            var r =
              (t = n.value.businessFolderActivationAction) == null
                ? void 0
                : t.activated;
            return r == null
              ? (o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "BusinessFolderActivationSync: missing activated value",
                    ])),
                ),
                o("WAWebSyncdIndexUtils").malformedActionValue(
                  this.collectionName,
                ))
              : (await c(r),
                { actionState: o("WAWebSyncdConst").SyncActionState.Success });
          }),
          n
        );
      })(o("WAWebSyncdAction").AccountSyncdActionBase);
    async function c(e) {
      if (
        !o(
          "WAWebBusinessFolderGatingUtils",
        ).isBusinessFolderKillSwitchEnabled() &&
        (await o(
          "WAWebBusinessFolderUserPrefs",
        ).setBusinessFolderSyncedActivated(e),
        !o(
          "WAWebBusinessFolderGatingUtils",
        ).isBusinessFolderKillSwitchEnabled())
      ) {
        o("WAWebBackendApi").frontendFireAndForget("applyAppSetting", {
          field: "businessFolderActivation",
          value: e,
        });
        return;
      }
      await o(
        "WAWebBusinessFolderKillSwitchListener",
      ).clearBusinessFolderActivationIfKilled();
    }
    var d = new u();
    l.default = d;
  },
  98,
);
