__d(
  "WAWebMessageProcessorCache",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAShiftTimer",
    "WAWebDuplicateOriginalRegistry",
    "WAWebGetMessageCache",
    "WAWebMessageBatchWriter",
    "WAWebMessageReceiveFlow",
    "WAWebNoop",
    "WAWebPromiseQueue",
    "WAWebSendOfflineDeliveryReceiptJob",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebSignalSnapshotWriter",
    "WAWebWorkerOnlineMessageAdmission",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = 75e3,
      g = (function () {
        function t() {
          var t = this;
          ((this.$1 = []),
            (this.$2 = []),
            (this.$3 = new (o("WAWebPromiseQueue").PromiseQueue)()),
            (this.$4 = 0),
            (this.$6 = new Map()),
            (this.$7 = !1),
            (this.$8 = new Set()),
            (this.$9 = new Set()),
            (this.$10 = function () {
              return t.createSnapshot();
            }),
            (this.$11 = null),
            (this.$12 = null),
            (this.$13 = null),
            (this.$21 = function () {
              return t.$20();
            }),
            (this.waitForSessionCheckpoint = async function (e) {
              if (t.$11 != null || t.$13 != null)
                throw new (o("WAWebGetMessageCache").MessageCacheClosedError)(
                  "Message cache unavailable",
                );
              var n = o("WAWebSignalCommonUtils").createSignalAddress(e),
                a = t.$14(),
                i = r("nullthrows")(t.$6.get(t.$4));
              if (i.onSnapshot != null)
                throw r("err")("Already waiting for a session checkpoint");
              var l = !1;
              i.onSnapshot = function (e) {
                l =
                  (e == null
                    ? void 0
                    : e.sessionUpdate.some(function (e) {
                        return e.address === n;
                      })) === !0;
              };
              try {
                if (
                  (await o("WAPromiseTimeout").promiseTimeout(a, 1e4),
                  !l || t.$11 != null || t.$13 != null)
                )
                  throw r("err")("Session checkpoint not confirmed");
              } finally {
                delete i.onSnapshot;
              }
            }),
            (this.$5 = new (o("WAShiftTimer").ShiftTimer)(function () {
              (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[message-cache] flushing cache due to timeout",
                  ])),
              ),
                t.createSnapshot());
            })));
        }
        var n = t.prototype;
        return (
          (n.replaceWith = function (t) {
            return (this.createSnapshot(), (this.$13 = t), this.$3.wait());
          }),
          (n.size = function () {
            return this.$13 != null
              ? this.$13.size()
              : Promise.resolve(this.$1.length);
          }),
          (n.checkpointQueueSize = function () {
            return this.$13 != null
              ? this.$13.checkpointQueueSize()
              : Promise.resolve(this.$3.size());
          }),
          (n.checkpointQueueWait = function () {
            return this.$13 != null
              ? this.$13.checkpointQueueWait()
              : this.$3.wait();
          }),
          (n.addMessages = function (t, n) {
            var e;
            if ((n === void 0 && (n = !1), this.$13 != null))
              return this.$13.addMessages(t, n);
            var r = this.$11;
            if (r != null) return Promise.reject(r.error);
            ((e = this.$1).push.apply(e, t),
              o("WAWebDuplicateOriginalRegistry").noteDuplicateOriginalStaged(
                t,
              ));
            var a =
              t.length === 0 && this.$8.size > 0
                ? Promise.resolve()
                : this.$14();
            if (n)
              return (this.$15(t), (this.$7 = !0), this.createSnapshot(), a);
            ((this.$7 = !1), this.$16(t));
            var i = t.map(function (e) {
              var t, n, r, o, a;
              return e.msg != null
                ? "msg " +
                    ((t =
                      (n = e.msg) == null || (n = n.id) == null
                        ? void 0
                        : n.id) != null
                      ? t
                      : "")
                : "receipt " +
                    (((r = e.receiptInfo) == null ? void 0 : r.externalId) ||
                      ((o = e.duplicateMsgReceiptInfo) == null
                        ? void 0
                        : o.externalId) ||
                      ((a = e.retryReceiptInfo) == null
                        ? void 0
                        : a.externalId) ||
                      "");
            });
            if (
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[message-cache] add len=",
                    " nextIdx=",
                    ": ",
                    "",
                  ])),
                this.$1.length,
                this.$4,
                i,
              ),
              this.$1.length >=
                o("WAWebMessageBatchWriter").getMessageBatchMaxSize())
            )
              return (this.createSnapshot(), a);
            var l = o("WAWebMessageBatchWriter").getMessageBatchTimeoutMs();
            return (
              l > 0 && !this.$5.isScheduled() && this.$5.onOrBefore(l),
              a
            );
          }),
          (n.addAdditionalInfo = function (t, n) {
            if ((n === void 0 && (n = !1), this.$13 != null)) {
              this.$13.addAdditionalInfo(t, n);
              return;
            }
            if (this.$11 == null && (this.$2.push(t), n)) {
              var e = this.$2;
              ((this.$2 = []),
                o("WAWebMessageBatchWriter").processMsgAdditionalInfo(e));
            }
          }),
          (n.holdCheckpointUntilMessageStaged = function (t) {
            var e = this;
            if (this.$13 != null)
              return this.$13.holdCheckpointUntilMessageStaged(t);
            if (this.$11 != null) return null;
            var n = new (o("WAShiftTimer").ShiftTimer)(function () {
              return e.expireCheckpointHolds();
            });
            n.onOrBefore(f);
            var r = { msgKey: t, expiry: n, rowStaged: !1 };
            return (
              this.$8.add(r),
              function () {
                (e.$17(r), e.$18());
              }
            );
          }),
          (n.isFailClosed = function () {
            return this.$13 != null
              ? this.$13.isFailClosed()
              : this.$11 != null;
          }),
          (n.releaseCheckpointHoldsOfStagedRow = function (t) {
            var e = this;
            if (this.$13 != null) {
              this.$13.releaseCheckpointHoldsOfStagedRow(t);
              return;
            }
            (this.$8.forEach(function (n) {
              n.rowStaged && n.msgKey.equals(t) && e.$17(n);
            }),
              this.$18());
          }),
          (n.cancelCheckpointHolds = function () {
            this.$11 != null ||
              this.$8.size === 0 ||
              (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[message-cache] cancelled holds=",
                    " deferred=",
                    " cached=",
                    "",
                  ])),
                this.$8.size,
                this.$9.size,
                this.$1.length,
              ),
              this.$19({
                reason: "checkpoint_hold_expired",
                error: new (o("WAWebGetMessageCache").MessageCacheClosedError)(
                  "Message cache closed",
                ),
              }));
          }),
          (n.expireCheckpointHolds = function () {
            this.$11 != null ||
              this.$8.size === 0 ||
              (o("WALogger")
                .WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[message-cache] checkpoint hold expired: holds=",
                      " deferred=",
                      " cached=",
                      "",
                    ])),
                  this.$8.size,
                  this.$9.size,
                  this.$1.length,
                )
                .sendLogs("message-cache-checkpoint-hold-expired"),
              this.$19({
                reason: "checkpoint_hold_expired",
                error: r("err")("Message cache checkpoint hold expired"),
              }));
          }),
          (n.close = function () {
            this.$11 == null &&
              (this.$6.forEach(function (e) {
                var t = e.promise;
                t.catch(r("WAWebNoop"));
              }),
              this.$19({
                reason: "closed",
                error: new (o("WAWebGetMessageCache").MessageCacheClosedError)(
                  "Message cache closed",
                ),
              }));
          }),
          (n.stopCommits = function () {
            var e;
            ((e = this.$11) == null ? void 0 : e.reason) !==
              "commits_stopped" &&
              (this.$6.forEach(function (e) {
                var t = e.promise;
                t.catch(r("WAWebNoop"));
              }),
              this.$19({
                reason: "commits_stopped",
                error: r("err")("Message cache commits stopped"),
              }));
          }),
          (n.$19 = function (t) {
            var e = this,
              n,
              r;
            ((this.$11 = t),
              this.$5.cancel(),
              this.$8.forEach(function (t) {
                return e.$17(t);
              }),
              (n = this.$12) == null || n.call(this, t),
              this.$18(),
              (this.$1 = []),
              (this.$2 = []),
              (r = this.$6.get(this.$4)) == null ||
                r.markCheckpointDone(t.error));
          }),
          (n.onFailClosed = function (t) {
            this.$12 = t;
          }),
          (n.$14 = function () {
            var e = this,
              t = this.$4;
            if (!this.$6.has(t)) {
              var n,
                o = function (t) {};
              this.$6.set(t, {
                promise: new Promise(function (e, t) {
                  ((n = e), (o = t));
                }),
                markCheckpointDone: function (a) {
                  if ((e.$6.delete(t), a != null)) {
                    o(a);
                    return;
                  }
                  n();
                },
              });
            }
            return r("nullthrows")(this.$6.get(t)).promise;
          }),
          (n.$15 = function (t) {
            var e = this;
            this.$8.size !== 0 &&
              (this.$8.forEach(function (n) {
                t.some(function (e) {
                  var t = e.msg;
                  return t == null ? void 0 : t.id.equals(n.msgKey);
                }) && e.$17(n);
              }),
              this.$18());
          }),
          (n.$16 = function (t) {
            this.$8.forEach(function (e) {
              t.some(function (t) {
                var n = t.msg;
                return n == null ? void 0 : n.id.equals(e.msgKey);
              }) && (e.rowStaged = !0);
            });
          }),
          (n.$17 = function (t) {
            (t.expiry.cancel(), this.$8.delete(t));
          }),
          (n.$18 = function () {
            if (!(this.$8.size > 0 || this.$9.size === 0)) {
              var e = this.$9;
              ((this.$9 = new Set()),
                e.forEach(function (e) {
                  return e();
                }));
            }
          }),
          (n.$20 = function () {
            var e = this.$11;
            if ((e == null ? void 0 : e.reason) === "commits_stopped")
              throw e.error;
          }),
          (n.writeSignalState = function (t) {
            var e = this;
            if (this.$13 != null) return this.$13.writeSignalState(t);
            var n = this.$11;
            if (n != null) return Promise.reject(n.error);
            var r = o("WAWebSignalProtocolStore").getSignalProtocolStore();
            if (!t && !r.hasPendingPersistWrites()) return Promise.resolve();
            if (this.$8.size > 0)
              return new Promise(function (n) {
                e.$9.add(function () {
                  return n(e.writeSignalState(t));
                });
              });
            this.createSnapshot();
            var a = r.generateSnapshot();
            return this.$3.enqueue(async function () {
              (e.$20(),
                a != null
                  ? await o("WAWebSignalSnapshotWriter").writeSignalSnapshot(
                      a,
                      e.$21,
                    )
                  : r.hasPendingPersistWrites() &&
                    (await r.flushBufferToDiskIfNotMemOnlyMode(e.$21)));
            });
          }),
          (n.$22 = async function (t, n, r) {
            try {
              await o("WAWebMessageBatchWriter").writeMessageBatch(t, n, r);
            } catch (e) {
              throw (r && this.stopCommits(), e);
            }
          }),
          (n.createSnapshot = function () {
            var e,
              t,
              n,
              r = this;
            if (this.$13 != null) {
              this.$13.createSnapshot();
              return;
            }
            if (this.$11 == null) {
              if (this.$8.size > 0) {
                this.$9.add(this.$10);
                return;
              }
              var a = this.$1,
                i = this.$2;
              ((this.$1 = []),
                (this.$2 = []),
                this.$5.isScheduled() && this.$5.cancel());
              var l = this.$4,
                s = l + a.length;
              if (((this.$4 = s), a.length !== 0)) {
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[message-cache] createSnapshot ",
                      "-",
                      ": ",
                      " messages/receipts",
                    ])),
                  l,
                  s,
                  a.length,
                );
                var u =
                    (e =
                      (t = this.$6.get(l)) == null
                        ? void 0
                        : t.markCheckpointDone) != null
                      ? e
                      : function (e) {
                          o("WALogger")
                            .ERROR(
                              m ||
                                (m = babelHelpers.taggedTemplateLiteralLoose([
                                  "MessageProcessorCache: missing doneFn",
                                ])),
                            )
                            .sendLogs("message-cache-missing-doneFn");
                        },
                  c = o("WAWebSignalProtocolStore")
                    .getSignalProtocolStore()
                    .generateSnapshot();
                (n = this.$6.get(l)) == null ||
                  n.onSnapshot == null ||
                  n.onSnapshot(c);
                var f = o("WAWebMessageBatchWriter").getCheckpointStanzaIds(a),
                  g =
                    o("WAWebWorkerOnlineMessageAdmission")
                      .workerOnlineMessageAdmission.queue != null;
                (this.$3.enqueue(async function () {
                  try {
                    (r.$20(),
                      await r.$22(a, f.all, g),
                      r.$20(),
                      c != null &&
                        (o(
                          "WAWebMessageReceiveFlow",
                        ).markMessageReceiveCheckpoint(
                          f.all,
                          "checkpoint_signal_write_start",
                        ),
                        await o(
                          "WAWebSignalSnapshotWriter",
                        ).writeSignalSnapshot(c, r.$21),
                        o(
                          "WAWebMessageReceiveFlow",
                        ).markMessageReceiveCheckpoint(
                          f.all,
                          "checkpoint_signal_write_end",
                        )));
                    var e = await o(
                      "WAWebSendOfflineDeliveryReceiptJob",
                    ).sendAggregateOfflineReceipts(a);
                    (o("WAWebMessageReceiveFlow").endMessageReceiveWithNack(e),
                      o(
                        "WAWebMessageReceiveFlow",
                      ).endMessageReceiveWithAggregatedReceipt(
                        f.aggregatedReceipts.filter(function (t) {
                          return !e.includes(t);
                        }),
                        { batchSize: a.length, signalDirtyCount: y(c) },
                      ),
                      o("WAWebMessageBatchWriter").processMsgAdditionalInfo(i),
                      o("WALogger").LOG(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "[message-cache] createSnapshot ",
                            "-",
                            ": additional info processed",
                          ])),
                        l,
                        s,
                      ));
                  } catch (e) {
                    (o("WALogger").WARN(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "[message-cache] createSnapshot ",
                          "-",
                          ": failed: ",
                          "",
                        ])),
                      l,
                      s,
                      e,
                    ),
                      o("WAWebMessageReceiveFlow").failMessageReceiveCheckpoint(
                        f.all,
                      ),
                      u(e));
                    return;
                  }
                  u();
                }),
                  o("WAWebMessageBatchWriter").handleChangedAddressingMode(
                    a,
                    function () {
                      return !r.$7;
                    },
                  ));
              }
            }
          }),
          t
        );
      })(),
      h = new g();
    function y(e) {
      return e == null
        ? 0
        : e.sessionUpdate.length +
            e.identityUpdate.length +
            e.senderKeyUpdate.length +
            e.preKeyRemove.length +
            e.sessionRemove.length +
            e.identityRemove.length;
    }
    ((l.MessageProcessorCache = g), (l.messageProcessorCache = h));
  },
  98,
);
