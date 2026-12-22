__d(
  "WAWebRcodResumeRecovery",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCommitCurrentIdbTransaction",
    "WAWebMessageQueueImpl",
    "WAWebModelStorageUtils",
    "WAWebODS",
    "WAWebOfflineResumePrimarySnapshotGating",
    "WAWebRcodRequestLimits",
    "WAWebRcodResumeBoundaryIdentity",
    "WAWebRcodResumeBoundaryStore",
    "WAWebSchemaMessage",
    "WAWebSchemaRcodResume",
    "WAWebSchemaRcodResumeBoundary",
    "WAWebUserUtils",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e12;
    async function c(t) {
      try {
        if (
          !o(
            "WAWebOfflineResumePrimarySnapshotGating",
          ).isOfflineResumePrimarySnapshotEnabled() ||
          o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() ||
          !o("WAWebSchemaRcodResume").canUseRcodResumeTable() ||
          !o("WAWebSchemaRcodResumeBoundary").canUseRcodResumeBoundaryTable()
        )
          return;
        var n = o("WAWebUserUtils").getMaybeMeLidUser(),
          a = await o("WAWebRcodResumeBoundaryStore").readRcodResumeBoundary();
        if (a == null) return;
        var i = o("WATimeUtils").castUnixTimeToMillisTime(t);
        if (n !== o("WAWebUserUtils").getMaybeMeLidUser() || !d(a, i)) {
          r("WAWebODS").incr("web.rcod.boundary_recovery_blocked");
          return;
        }
        var l = a.createdAtMs;
        if (
          l != null &&
          i - l < o("WAWebRcodRequestLimits").OFFLINE_RETENTION_MS
        )
          return;
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [
              o("WAWebSchemaRcodResumeBoundary").RCOD_RESUME_BOUNDARY_TABLE,
              o("WAWebSchemaRcodResume").RCOD_RESUME_TABLE,
              "message",
            ],
            function () {
              return m(a, i);
            },
            "recoverRcodResumeOnStartup",
          ),
          l == null
            ? r("WAWebODS").incr("web.rcod.boundary_recovery_dated")
            : (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][rcod] expired saved reply after server retention",
                  ])),
              ),
              r("WAWebODS").incr("web.rcod.boundary_expired")));
      } catch (e) {
        (o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][rcod] saved reply recovery failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("rcod-saved-reply-recovery-failed"),
          r("WAWebODS").incr("web.rcod.boundary_recovery_failed"));
      }
    }
    function d(e, t) {
      var n = e.accountLid,
        r = e.ciphertextDigest,
        a = e.createdAtMs,
        i = e.envelopeId,
        l = e.requestId;
      return (
        o("WAWebRcodResumeBoundaryIdentity").isCurrentRcodBoundaryAccount(n) &&
        i.length > 0 &&
        l.length > 0 &&
        r.length > 0 &&
        t >= u &&
        (a === void 0 || (Number.isSafeInteger(a) && a >= u && a <= t))
      );
    }
    async function m(e, t) {
      var n = e.accountLid,
        a = e.ciphertextDigest,
        i = e.envelopeId,
        l = e.requestId,
        s = await o(
          "WAWebRcodResumeBoundaryStore",
        ).requireMatchingRcodBoundaryInLock({
          accountLid: n,
          envelopeId: i,
          requestId: l,
          ciphertextDigest: a,
        });
      if (s.createdAtMs !== e.createdAtMs || s.phase !== e.phase)
        throw r("err")("RCOD reply changed before recovery");
      var u = o("WAWebSchemaRcodResume").getRcodResumeTable(),
        c = await u.all({
          limit: o("WAWebRcodRequestLimits").CONVERSATION_COUNT + 1,
        }),
        d = p(s, c),
        m = o("WAWebSchemaRcodResumeBoundary").getRcodResumeBoundaryTable();
      (s.createdAtMs == null
        ? await m.merge(
            o("WAWebSchemaRcodResumeBoundary").RCOD_ACTIVE_BOUNDARY,
            { createdAtMs: t },
          )
        : (await f(s.requestId, d),
          await u.bulkRemove(
            c.map(function (e) {
              return e.chatId;
            }),
          ),
          await m.remove(
            o("WAWebSchemaRcodResumeBoundary").RCOD_ACTIVE_BOUNDARY,
          )),
        o("WAWebCommitCurrentIdbTransaction").commitCurrentIdbTransaction(
          function () {
            if (
              !o(
                "WAWebOfflineResumePrimarySnapshotGating",
              ).isOfflineResumePrimarySnapshotEnabled() ||
              !o(
                "WAWebRcodResumeBoundaryIdentity",
              ).isCurrentRcodBoundaryAccount(s.accountLid)
            )
              throw r("err")("RCOD recovery disabled or account changed");
          },
        ));
    }
    function p(e, t) {
      var n = new Map();
      if (
        t.length > o("WAWebRcodRequestLimits").CONVERSATION_COUNT ||
        (e.phase !== "snapshot-committed" &&
          (t.length !== 0 ||
            (e.phase !== "reconciled" && e.phase !== "checkpointed")))
      )
        throw r("err")("Invalid RCOD boundary state");
      for (var a of t) {
        if (a.chunkEnvelopeId !== e.envelopeId || a.requestId !== e.requestId)
          throw r("err")("RCOD cursor does not belong to the saved reply");
        _(a, n);
      }
      return n;
    }
    function _(e, t) {
      var n = e.chatId,
        a = e.ownedMessages,
        i = e.unconfirmedMessageKeyIds;
      if (
        a == null ||
        a.length > o("WAWebRcodRequestLimits").MESSAGES_PER_CONVERSATION ||
        a.length !== i.length
      )
        throw r("err")("Missing or excessive RCOD ownership evidence");
      var l = new Set(i);
      for (var s of a) {
        var u = s.key,
          c = s.rowId;
        if (
          !l.delete(u) ||
          t.has(u) ||
          u.length === 0 ||
          !Number.isSafeInteger(c) ||
          c <= 0
        )
          throw r("err")("Invalid RCOD ownership evidence");
        t.set(u, { chatId: n, rowId: c });
      }
    }
    async function f(e, t) {
      if (t.size !== 0) {
        var n = o("WAWebSchemaMessage").getMessageTable(),
          a = await n.bulkGet(Array.from(t.keys()), !1);
        await n.bulkMergeOnly(
          a.flatMap(function (n) {
            var o;
            if (n == null || n.rcodSnapshotRequestId !== e) return [];
            var a = t.get(n.id);
            if (a == null || a.rowId !== n.rowId) return [];
            if (
              ((o = n.internalId) == null
                ? void 0
                : o.startsWith(a.chatId + "_")) !== !0
            )
              throw r("err")("RCOD message belongs to another chat");
            return [{ id: n.id, rcodSnapshotRequestId: void 0 }];
          }),
        );
      }
    }
    l.recoverRcodResumeOnStartup = c;
  },
  98,
);
