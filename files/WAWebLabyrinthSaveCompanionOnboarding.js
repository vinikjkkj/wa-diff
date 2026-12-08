__d(
  "WAWebLabyrinthSaveCompanionOnboarding",
  [
    "WAResultOrError",
    "WAWebLabyrinthDebugDatabase",
    "WAWebLabyrinthDebugStores",
    "WAWebLabyrinthDebugTransactors",
    "WAWebLabyrinthLocalIdentity",
    "WAWebLabyrinthOwnerAccountId",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      try {
        var t,
          n = e.step,
          a =
            n.kind === "prepared" && n.registeredDevice != null
              ? n.prepared
              : null,
          i =
            (t = a == null ? void 0 : a.ownerAccountId) != null
              ? t
              : o("WAWebLabyrinthOwnerAccountId").getOwnerAccountId(),
          l = await o(
            "WAWebLabyrinthDebugDatabase",
          ).getLabyrinthDebugDatabase();
        return (
          await l.runInTransaction(
            ["companionOnboarding"],
            "readwrite",
            async function (t) {
              if (a != null) {
                var n,
                  l = await o(
                    "WAWebLabyrinthDebugTransactors",
                  ).readOwnedCompanionOnboarding(t, i),
                  s = l.success
                    ? (n = l.value) == null
                      ? void 0
                      : n.step
                    : null;
                if (
                  (s == null ? void 0 : s.kind) !== "prepared" ||
                  s.prepared.serverDataId !== a.serverDataId ||
                  s.prepared.localDeviceId !== a.localDeviceId ||
                  o("WAWebLabyrinthLocalIdentity").getLabyrinthIdentityStatus(
                    a,
                  ) === "changed"
                )
                  throw r("err")(
                    "The confirmed join no longer matches the stored enrolment",
                  );
              }
              await t.stores.companionOnboarding.bulkPut([
                babelHelpers.extends({}, e, {
                  id: o("WAWebLabyrinthDebugStores")
                    .LABYRINTH_DEBUG_SINGLETON_ID,
                  ownerAccountId: i,
                }),
              ]);
            },
            "saveLabyrinthCompanionOnboarding",
          ),
          o("WAResultOrError").makeResult(void 0)
        );
      } catch (e) {
        return o("WAResultOrError").makeError({
          error: r("getErrorSafe")(e),
          kind: "storage-error",
          operation: "save",
        });
      }
    }
    l.saveLabyrinthCompanionOnboarding = e;
  },
  98,
);
