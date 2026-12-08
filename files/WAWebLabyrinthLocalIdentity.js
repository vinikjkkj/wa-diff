__d(
  "WAWebLabyrinthLocalIdentity",
  [
    "WAResultOrError",
    "WAWebCanonicalUtils",
    "WAWebLabyrinthCanonicalUserFbid",
    "WAWebLabyrinthLocalDeviceId",
    "WAWebLabyrinthOwnerAccountId",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = u();
      if (!e.success) return e;
      var t = o(
        "WAWebLabyrinthCanonicalUserFbid",
      ).getMaybeWaCanonicalUserFbid();
      return t == null
        ? o("WAResultOrError").makeError({
            kind: "missing-wa-canonical-user-fbid",
          })
        : o("WAResultOrError").makeResult(
            babelHelpers.extends({}, e.value, { waCanonicalUserFbid: t }),
          );
    }
    function s() {
      var e = u();
      return e.success && !o("WAWebCanonicalUtils").isCanonicalPresent()
        ? o("WAResultOrError").makeError({
            kind: "missing-wa-canonical-user-fbid",
          })
        : e;
    }
    function u() {
      var e = o("WAWebLabyrinthLocalDeviceId").getMaybeLabyrinthLocalDeviceId();
      if (e == null)
        return o("WAResultOrError").makeError({
          kind: "missing-local-device-id",
        });
      var t = o("WAWebLabyrinthOwnerAccountId").getMaybeOwnerAccountId();
      return t == null
        ? o("WAResultOrError").makeError({ kind: "missing-local-account-id" })
        : o("WAResultOrError").makeResult({
            localDeviceId: e,
            ownerAccountId: t,
          });
    }
    function c(e) {
      return d(e) === "current";
    }
    function d(e) {
      var t = o("WAWebLabyrinthLocalDeviceId").getMaybeLabyrinthLocalDeviceId(),
        n = o("WAWebLabyrinthOwnerAccountId").getMaybeOwnerAccountId();
      return (t != null && t !== e.localDeviceId) ||
        (n != null && n !== e.ownerAccountId)
        ? "changed"
        : t == null || n == null
          ? "unavailable"
          : "current";
    }
    ((l.getLabyrinthLocalIdentity = e),
      (l.getLabyrinthCompanionIdentity = s),
      (l.isCurrentLabyrinthIdentity = c),
      (l.getLabyrinthIdentityStatus = d));
  },
  98,
);
