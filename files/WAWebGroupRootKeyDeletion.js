__d(
  "WAWebGroupRootKeyDeletion",
  [
    "WALogger",
    "WAPromiseEach",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyCandidate",
    "WAWebGroupRootKeyDeferredMsgs",
    "WAWebGroupRootKeyIngest",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyPublication",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyServerState",
    "WAWebSchemaGroupRootKey",
    "WAWebSchemaGroupRootKeyState",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = [
        o("WAWebGroupRootKeyIngest").deleteGroupRootKeyDataAfterIngests,
        o("WAWebGroupRootKeyCandidate").deleteGroupRootKeyDataAfterAdoptions,
        o("WAWebGroupRootKeyRecovery").deleteGroupRootKeyDataAfterRequests,
        o("WAWebGroupRootKeyServerState")
          .deleteGroupRootKeyDataAfterServerRecords,
        o("WAWebGroupRootKeyPublication")
          .deleteGroupRootKeyDataAfterPublications,
      ];
    async function c(e, t, n) {
      n === void 0 && (n = !1);
      var r = function () {
          return o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, t);
        },
        a = async function () {
          return (
            !n ||
            (!(await o("WAWebGroupRootKeyParticipants").isMeStoredParticipant(
              e,
            )) &&
              r())
          );
        };
      return (
        r() &&
          (await a()) &&
          (await o(
            "WAWebGroupRootKeyDeferredMsgs",
          ).deleteDeferredGroupRootKeyMsgs(e, r)),
        await o("WAPromiseEach").promiseEach(u, async function (t) {
          r() && (await t(e, r, a));
        }),
        !r() || !(await a()) || d(e, !(await m(e)))
      );
    }
    function d(t, n) {
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-root-key] confirmed-removal cleanup for ",
              ": keys and state cleared=",
              "",
            ])),
          t.toLogString(),
          n,
        ),
        n
      );
    }
    async function m(e) {
      var t = e.toString(),
        n = await Promise.all([
          o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()
            ? o("WAWebSchemaGroupRootKeyState")
                .getGroupRootKeyStateTable()
                .get(t)
            : null,
          o("WAWebSchemaGroupRootKey").canUseGroupRootKeyTable()
            ? o("WAWebSchemaGroupRootKey")
                .getGroupRootKeyTable()
                .equals(["groupJid"], t)
            : [],
        ]),
        r = n[0],
        a = n[1];
      return r != null || a.length > 0;
    }
    async function p() {
      var e = await o("WAWebSchemaGroupRootKeyState")
        .getGroupRootKeyStateTable()
        .all();
      await o("WAPromiseEach").promiseEach(e, async function (e) {
        try {
          var t = o("WAWebWidFactory").createWid(e.groupJid),
            n = o("WAWebGroupDataEpoch").getGroupJoinEpoch(t);
          (await o(
            "WAWebGroupRootKeyParticipants",
          ).isCurrentUserConfirmedRemoved(t)) && (await c(t, n, !0));
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] skipped a group in the left-group cleanup",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-left-group-cleanup-failed", {
              sampling: 0.01,
            });
        }
      });
    }
    ((l.deleteGroupRootKeyDataAfterWriters = c),
      (l.purgeGroupRootKeyDataOfLeftGroups = p));
  },
  98,
);
