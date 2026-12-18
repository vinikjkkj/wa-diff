__d(
  "WAWebInboundMsgMessageWriter",
  [
    "WALogger",
    "WAResolvable",
    "WAShiftTimer",
    "WAWebDecryptsOutsideInboundMsgRows",
    "WAWebDuplicateOriginalRegistry",
    "WAWebGetMessageCache",
    "WAWebMessageBatchWriter",
    "WAWebMessageProcessorCache",
    "WAWebMessageReceiveFlow",
    "WAWebNoop",
    "WAWebPromiseQueue",
    "WAWebSignalStateOneQueueFlushable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (function () {
        function t() {
          ((this.$1 = []),
            (this.$2 = []),
            (this.$3 = null),
            (this.$4 = new (o("WAWebPromiseQueue").PromiseQueue)()),
            (this.$5 = !1));
        }
        var n = t.prototype;
        return (
          (n.addMessages = function (t, n) {
            var e, r;
            if (
              (n === void 0 && (n = !1), t.length === 0 && this.$1.length === 0)
            )
              return Promise.resolve();
            ((e = this.$1).push.apply(e, t),
              o("WAWebDuplicateOriginalRegistry").noteDuplicateOriginalStaged(
                t,
              ));
            var a =
              (r = this.$3) != null ? r : new (o("WAResolvable").Resolvable)();
            return (
              (this.$3 = a),
              (this.$5 = n),
              n && this.createSnapshot(),
              a.promise
            );
          }),
          (n.addAdditionalInfo = function (t, n) {
            if ((n === void 0 && (n = !1), this.$2.push(t), n)) {
              var e = this.$2;
              ((this.$2 = []),
                o("WAWebMessageBatchWriter").processMsgAdditionalInfo(e));
            }
          }),
          (n.createSnapshot = function () {
            var t = this,
              n = this.$1,
              a = this.$2,
              i = this.$3;
            if (
              ((this.$1 = []), (this.$2 = []), (this.$3 = null), n.length === 0)
            ) {
              (d(a), i == null || i.resolve());
              return;
            }
            var l = o("WAWebMessageBatchWriter").getCheckpointStanzaIds(n).all,
              u = o(
                "WAWebMessageReceiveFlow",
              ).withoutHandedOffMessageReceiveWrites(l);
            (this.$4.enqueue(async function () {
              try {
                await o("WAWebMessageBatchWriter").writeMessageBatch(n, u);
              } catch (t) {
                (o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[inbound-msg-writer] a batch of ",
                        " failed to be written",
                      ])),
                    n.length,
                  )
                  .catching(r("getErrorSafe")(t))
                  .tags("messaging"),
                  o("WAWebMessageReceiveFlow").failMessageReceiveCheckpoint(u),
                  i == null || i.reject(t));
                return;
              }
              (t.onBatchWritten(n), d(a), i == null || i.resolve());
            }),
              o("WAWebMessageBatchWriter")
                .handleChangedAddressingMode(n, function () {
                  return !t.$5;
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "[inbound-msg-queue] handling a changed addressing mode failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .tags("messaging")
                    .sendLogs("inbound-msg-changed-addressing-mode-failed");
                }));
          }),
          (n.waitForWrites = function () {
            return this.$4.wait();
          }),
          (n.pendingWriteCount = function () {
            return this.$4.size();
          }),
          (n.bufferedCount = function () {
            return this.$1.length;
          }),
          (n.startAfter = function (t) {
            this.$4.enqueue(function () {
              return t.catch(r("WAWebNoop"));
            });
          }),
          (n.onBatchWritten = function (t) {}),
          t
        );
      })(),
      c = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.$InboundMsgMessageWriter$p_1 = new (o(
              "WAShiftTimer",
            ).ShiftTimer)(function () {
              return t.createSnapshot();
            })),
            (t.$InboundMsgMessageWriter$p_2 = new WeakMap()),
            (t.$InboundMsgMessageWriter$p_3 = []),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.addMessages = function (n, r) {
            var t = this;
            r === void 0 && (r = !1);
            var a = o(
              "WAWebSignalStateOneQueueFlushable",
            ).getNextSignalStateWrite();
            n.forEach(function (e) {
              t.$InboundMsgMessageWriter$p_2.set(e, a);
            });
            var i = e.prototype.addMessages.call(this, n, r);
            if (r || this.bufferedCount() === 0) return i;
            if (
              this.bufferedCount() >=
              o("WAWebMessageBatchWriter").getMessageBatchMaxSize()
            )
              return (this.createSnapshot(), i);
            var l = o("WAWebMessageBatchWriter").getMessageBatchTimeoutMs();
            return (
              l > 0 &&
                !this.$InboundMsgMessageWriter$p_1.isScheduled() &&
                this.$InboundMsgMessageWriter$p_1.onOrBefore(l),
              i
            );
          }),
          (n.createSnapshot = function () {
            (this.$InboundMsgMessageWriter$p_1.isScheduled() &&
              this.$InboundMsgMessageWriter$p_1.cancel(),
              e.prototype.createSnapshot.call(this));
          }),
          (n.onBatchWritten = function (t) {
            var e = this;
            t.forEach(function (t) {
              var n = e.$InboundMsgMessageWriter$p_2.get(t);
              n != null &&
                m(t) &&
                e.$InboundMsgMessageWriter$p_3.push({
                  entry: t,
                  signalStateWrite: n,
                });
            });
          }),
          (n.holdCheckpointUntilMessageStaged = function () {
            return r("WAWebNoop");
          }),
          (n.isFailClosed = function () {
            return !1;
          }),
          (n.releaseCheckpointHoldsOfStagedRow = function () {}),
          (n.writeSignalState = function (t) {
            return o(
              "WAWebSignalStateOneQueueFlushable",
            ).writeSignalStateAfterInboundMsgRows();
          }),
          (n.checkpointQueueWait = function () {
            return this.waitForWrites();
          }),
          (n.checkpointQueueSize = function () {
            return Promise.resolve(this.pendingWriteCount());
          }),
          (n.size = function () {
            return Promise.resolve(this.bufferedCount());
          }),
          (n.hasPendingWork = function () {
            return (
              this.bufferedCount() > 0 ||
              this.pendingWriteCount() > 0 ||
              this.$InboundMsgMessageWriter$p_3.length > 0
            );
          }),
          (n.takeWrittenReceipts = function () {
            var e = this.$InboundMsgMessageWriter$p_3
              .filter(function (e) {
                var t = e.signalStateWrite;
                return o(
                  "WAWebSignalStateOneQueueFlushable",
                ).isSignalStateWriteDurable(t);
              })
              .map(function (e) {
                var t = e.entry;
                return t;
              });
            return (
              (this.$InboundMsgMessageWriter$p_3 =
                this.$InboundMsgMessageWriter$p_3.filter(function (e) {
                  var t = e.signalStateWrite;
                  return !o(
                    "WAWebSignalStateOneQueueFlushable",
                  ).isSignalStateWriteDurable(t);
                })),
              e
            );
          }),
          t
        );
      })(u);
    function d(e) {
      e.length > 0 && o("WAWebMessageBatchWriter").processMsgAdditionalInfo(e);
    }
    function m(e) {
      var t = e.duplicateMsgReceiptInfo,
        n = e.msg,
        r = e.receiptInfo,
        o = e.retryReceiptInfo;
      return n == null && (r != null || t != null || o != null);
    }
    var p = new c(),
      _ = new u();
    function f() {
      var e = o("WAWebMessageProcessorCache").messageProcessorCache.replaceWith(
        p,
      );
      (p.startAfter(e),
        _.startAfter(e),
        o("WAWebGetMessageCache").setMessageCache(p),
        o(
          "WAWebDecryptsOutsideInboundMsgRows",
        ).noteDecryptOutsideInboundMsgRows());
    }
    ((l.inboundMsgMessageWriter = p),
      (l.drainMessageWriter = _),
      (l.installInboundMsgMessageWriter = f));
  },
  98,
);
