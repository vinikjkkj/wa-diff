__d(
  "WAWebRcodResumeStore",
  [
    "WAWebRcodResumeBoundaryStore",
    "WAWebSchemaRcodResume",
    "WAWebSchemaRcodResumeBoundary",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      if (!o("WAWebSchemaRcodResume").canUseRcodResumeTable()) return !1;
      if (
        o("WAWebSchemaRcodResumeBoundary").canUseRcodResumeBoundaryTable() &&
        (await o("WAWebRcodResumeBoundaryStore").readRcodResumeBoundary()) !=
          null
      )
        return !0;
      var e = await o("WAWebSchemaRcodResume")
        .getRcodResumeTable()
        .allKeys({ limit: 1, returnKeyType: "keys" });
      return e.length !== 0;
    }
    function s(e, t) {
      return e.get(t);
    }
    function u(e) {
      return e.all();
    }
    async function c(e, t) {
      await e.createOrReplace(t);
    }
    function d(e, t) {
      return e.remove(t);
    }
    ((l.hasActiveRcodResume = e),
      (l.readRcodResumeInLock = s),
      (l.readRcodResumesInLock = u),
      (l.writeRcodResumeInLock = c),
      (l.removeRcodResumeInLock = d));
  },
  98,
);
