__d(
  "WAWebRcodResumeBoundaryStore",
  [
    "WATimeUtils",
    "WAWebCommitCurrentIdbTransaction",
    "WAWebModelStorageUtils",
    "WAWebRcodResumeBoundaryIdentity",
    "WAWebSchemaRcodResume",
    "WAWebSchemaRcodResumeBoundary",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebSchemaRcodResumeBoundary")
        .getRcodResumeBoundaryTable()
        .get(o("WAWebSchemaRcodResumeBoundary").RCOD_ACTIVE_BOUNDARY);
    }
    async function s(e) {
      await o("WAWebSchemaRcodResumeBoundary")
        .getRcodResumeBoundaryTable()
        .create(
          babelHelpers.extends({}, e, {
            key: o("WAWebSchemaRcodResumeBoundary").RCOD_ACTIVE_BOUNDARY,
            createdAtMs: o("WATimeUtils").unixTimeMs(),
            phase: "snapshot-committed",
          }),
        );
    }
    async function u(t) {
      var n = await e();
      if (
        n == null ||
        n.accountLid !== t.accountLid ||
        n.envelopeId !== t.envelopeId ||
        n.requestId !== t.requestId ||
        n.ciphertextDigest !== t.ciphertextDigest ||
        !o("WAWebRcodResumeBoundaryIdentity").isCurrentRcodBoundaryAccount(
          t.accountLid,
        )
      )
        throw r("err")(
          "The selected RCOD reply has no matching durable boundary",
        );
      return n;
    }
    async function c(e) {
      if (
        !o("WAWebRcodResumeBoundaryIdentity").isCurrentRcodBoundaryAccount(
          e.accountLid,
        )
      )
        throw r("err")("RCOD account changed before reconciliation");
      await o("WAWebSchemaRcodResumeBoundary")
        .getRcodResumeBoundaryTable()
        .createOrReplace(babelHelpers.extends({}, e, { phase: "reconciled" }));
    }
    function d(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          [
            o("WAWebSchemaRcodResumeBoundary").RCOD_RESUME_BOUNDARY_TABLE,
            o("WAWebSchemaRcodResume").RCOD_RESUME_TABLE,
          ],
          async function () {
            var n = await u(e);
            if (n.phase === "snapshot-committed")
              throw r("err")(
                "RCOD reply reached Signal persistence before reconciliation",
              );
            (await p(),
              n.phase !== "checkpointed" &&
                (await o("WAWebSchemaRcodResumeBoundary")
                  .getRcodResumeBoundaryTable()
                  .createOrReplace(
                    babelHelpers.extends({}, n, { phase: "checkpointed" }),
                  )),
              o("WAWebCommitCurrentIdbTransaction").commitCurrentIdbTransaction(
                t,
              ));
          },
          "checkpointRcodBoundary",
        );
    }
    function m(e, t, n) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          [
            o("WAWebSchemaRcodResumeBoundary").RCOD_RESUME_BOUNDARY_TABLE,
            o("WAWebSchemaRcodResume").RCOD_RESUME_TABLE,
          ],
          async function () {
            var t = await u(e);
            if (t.phase !== "checkpointed")
              throw r("err")(
                "RCOD reply has not reached a durable Signal checkpoint",
              );
            (await p(),
              await o("WAWebSchemaRcodResumeBoundary")
                .getRcodResumeBoundaryTable()
                .remove(
                  o("WAWebSchemaRcodResumeBoundary").RCOD_ACTIVE_BOUNDARY,
                ),
              o("WAWebCommitCurrentIdbTransaction").commitCurrentIdbTransaction(
                n,
              ));
          },
          "retireRcodBoundary",
          { signal: t },
        );
    }
    async function p() {
      if ((await o("WAWebSchemaRcodResume").getRcodResumeTable().count()) !== 0)
        throw r("err")("RCOD chat reconciliation is still pending");
    }
    ((l.readRcodResumeBoundary = e),
      (l.createRcodResumeBoundaryInLock = s),
      (l.requireMatchingRcodBoundaryInLock = u),
      (l.markRcodBoundaryReconciledInLock = c),
      (l.checkpointRcodBoundary = d),
      (l.retireRcodBoundary = m));
  },
  98,
);
