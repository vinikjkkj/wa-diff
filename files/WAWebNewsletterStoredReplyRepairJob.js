__d(
  "WAWebNewsletterStoredReplyRepairJob",
  [
    "QPLFlow",
    "WALogger",
    "WAShiftTimer",
    "WATimeUtils",
    "WAWebBackendEventBus",
    "WAWebJobsMigrationGating",
    "WAWebLazyPersistedQueue",
    "WAWebMsgKey",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterStoredReplyRepairBatch",
    "WAWebNewsletterStoredReplyRepairQueueDef",
    "WAWebPersistedQueueQpl",
    "WAWebScheduledOperations",
    "WAWormQueueDef",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e4,
      u = 3e5,
      c = 4,
      d = 12,
      m = Number.MAX_SAFE_INTEGER,
      p = null,
      _ = !1;
    function f(e) {
      return C().repair(e);
    }
    function g(e) {
      return C().repairReplies(e);
    }
    function h(e) {
      return C().recheckParkedUpdates(e);
    }
    function y() {
      C().resume();
    }
    function C() {
      return (
        _ ||
          ((_ = !0),
          o("WAWebBackendEventBus").BackendEventBus.onLogout(function () {
            var e;
            ((e = p) == null || e.stop(), (p = null));
          }),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryStateReset(
            function () {
              var e;
              return (e = p) == null ? void 0 : e.pause();
            },
          ),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
            function () {
              var e;
              (e = p) == null || e.resume();
            },
          )),
        p == null && (p = new b()),
        p
      );
    }
    var b = (function () {
      function e(e, t) {
        (e === void 0 &&
          (e = o(
            "WAWebNewsletterStoredReplyRepairQueueDef",
          ).NEWSLETTER_STORED_REPLY_REPAIR_QUEUE),
          t === void 0 && (t = null),
          (this.$2 = Promise.resolve()),
          (this.$3 = new Map()),
          (this.$4 = null),
          (this.$5 = !1),
          (this.$6 = null),
          (this.$1 = e),
          (this.$4 = t));
      }
      var t = e.prototype;
      return (
        (t.repair = function (t) {
          return this.$7(
            t.map(o("WAWebNewsletterStoredReplyRepairBatch").toRepairRow),
          );
        }),
        (t.repairReplies = function (t) {
          return this.$7(
            t.map(o("WAWebNewsletterStoredReplyRepairBatch").toReplyRepairRow),
          );
        }),
        (t.$7 = async function (t) {
          var e = this,
            n = Array.from(
              {
                length: Math.ceil(
                  t.length / o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
                ),
              },
              function (e, n) {
                return t.slice(
                  n * o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
                  (n + 1) * o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
                );
              },
            );
          return n.reduce(async function (t, n) {
            return [].concat(await t, await e.$8(n));
          }, Promise.resolve([]));
        }),
        (t.$8 = function (t) {
          var e = this;
          return this.$5
            ? Promise.resolve([])
            : this.$9(async function () {
                if (e.$5) return [];
                if (
                  (t.forEach(function (t) {
                    return e.$3.set(t.queueId, t);
                  }),
                  await e.$10(),
                  e.$5)
                )
                  return [];
                var n = await o(
                  "WAWebNewsletterStoredReplyRepairBatch",
                ).attemptRepairRows(t);
                return (
                  await e.$11(t, n),
                  e.$5 ||
                    o(
                      "WAWebNewsletterDBRevokedQuotes",
                    ).notifyStoredReplyQuoteRepairRecovery(n.updatedReplies),
                  n.updatedReplies
                );
              });
        }),
        (t.resume = function () {
          var e = this;
          return this.$5
            ? Promise.resolve()
            : this.$9(async function () {
                if (!e.$5) {
                  if (
                    !o(
                      "WAWebNewsletterGatingUtils",
                    ).isNewsletterReceivingAdminRepliesEnabled() ||
                    !o("WAWebBackendEventBus").BackendEventBus
                      .isOfflineDeliveryEnd
                  ) {
                    e.$12(u);
                    return;
                  }
                  if ((await e.$13(), await e.$10(), !e.$5)) {
                    var t = await e.$14(o("WATimeUtils").unixTimeMs());
                    if (!(e.$5 || t.length === 0)) {
                      var n = await o(
                        "WAWebNewsletterStoredReplyRepairBatch",
                      ).attemptRepairRows(t);
                      e.$5 ||
                        (o(
                          "WAWebNewsletterDBRevokedQuotes",
                        ).notifyStoredReplyQuoteRepairRecovery(
                          n.updatedReplies,
                        ),
                        await e.$11(t, n));
                    }
                  }
                }
              }).catch(L);
        }),
        (t.recheckParkedUpdates = function (t) {
          var e = this;
          if (this.$5) return Promise.resolve();
          var n = new Set(
              t.map(
                o("WAWebNewsletterStoredReplyRepairBatch")
                  .getStoredReplyRepairQueueId,
              ),
            ),
            r = new Set(
              t.map(function (e) {
                var t = e.remote;
                return t.toString();
              }),
            ),
            a = new Set(),
            i = function (t) {
              if (a.has(t.queueId)) return !1;
              var e = t.isReply ? S(t) : null;
              return e != null ? r.has(e) : n.has(t.queueId);
            };
          return this.$13()
            .then(function () {
              return e.$15(i, a);
            })
            .catch(L);
        }),
        (t.$15 = async function (t, n) {
          var e = this,
            r = await this.$9(async function () {
              if (e.$5) return !1;
              var r = Array.from(e.$3.values()).filter(function (e) {
                  return e.nextAttemptAtMs === m && t(e);
                }),
                a = e.$1.isReady()
                  ? await e.$1.readFromIndexRange(
                      "nextAttemptAtMs",
                      { only: [m] },
                      {
                        filter: function (r) {
                          return !e.$3.has(r.queueId) && t(r);
                        },
                        limit: o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
                      },
                    )
                  : [],
                i = []
                  .concat(r, a)
                  .slice(0, o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT);
              if (e.$5 || i.length === 0) return !1;
              i.forEach(function (e) {
                return n.add(e.queueId);
              });
              var l = await o(
                "WAWebNewsletterStoredReplyRepairBatch",
              ).attemptRepairRows(i);
              return e.$5
                ? !1
                : (o(
                    "WAWebNewsletterDBRevokedQuotes",
                  ).notifyStoredReplyQuoteRepairRecovery(l.updatedReplies),
                  await e.$11(i, l),
                  i.length === o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT);
            });
          r && (await this.$15(t, n));
        }),
        (t.$14 = async function (t) {
          var e = this,
            n = Array.from(this.$3.values())
              .filter(function (e) {
                return e.nextAttemptAtMs <= t;
              })
              .slice(0, o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT);
          if (
            !this.$1.isReady() ||
            n.length === o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT
          )
            return n;
          var r = await this.$1.readFromIndexRange(
            "nextAttemptAtMs",
            { lessThanOrEqual: [t] },
            {
              filter: function (n) {
                return !e.$3.has(n.queueId);
              },
              limit: o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT - n.length,
            },
          );
          return [].concat(n, r);
        }),
        (t.stop = function () {
          var e;
          ((this.$5 = !0),
            (e = this.$4) == null || e.cancel(),
            this.$3.clear());
        }),
        (t.pause = function () {
          var e;
          (e = this.$4) == null || e.cancel();
        }),
        (t.$12 = function (t) {
          var e = this;
          this.$5 ||
            !o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd ||
            !o(
              "WAWebNewsletterGatingUtils",
            ).isNewsletterReceivingAdminRepliesEnabled() ||
            (this.$4 == null &&
              (this.$4 = new (o("WAShiftTimer").ShiftTimer)(function () {
                e.resume();
              })),
            this.$4.onOrBefore(t));
        }),
        (t.$9 = function (t) {
          var e = this,
            n = this.$2.then(function () {
              return o("WAWebScheduledOperations").scheduleOperation(
                o("WAWebScheduledOperations").ScheduledOperation
                  .REPAIR_NEWSLETTER_STORED_REPLY_QUOTES,
                t,
              );
            });
          return (
            (this.$2 = n.then(
              function () {
                return e.$16();
              },
              async function (t) {
                (L(t), await e.$16());
              },
            )),
            n
          );
        }),
        (t.$10 = async function () {
          var e = this;
          if (!this.$5) {
            if (!this.$1.isReady()) {
              this.$17();
              return;
            }
            try {
              var t = Array.from(this.$3.values());
              (await this.$1.add(t),
                t.forEach(function (t) {
                  return e.$3.delete(t.queueId);
                }));
            } catch (e) {
              L(e);
            }
          }
        }),
        (t.$17 = function () {
          var e = this;
          this.$6 == null &&
            this.$13()
              .then(function () {
                if (!e.$5 && e.$1.isReady())
                  return e.$9(function () {
                    return e.$10();
                  });
              })
              .catch(L);
        }),
        (t.$13 = function () {
          return this.$1.isReady() ||
            !o("WAWebJobsMigrationGating").isPersistedQueuesEnabled()
            ? Promise.resolve()
            : (this.$6 == null && (this.$6 = v().catch(L)), this.$6);
        }),
        (t.$11 = async function (t, n) {
          var e = this;
          if (!this.$5) {
            var r = n.failedQueueIds,
              o = t.filter(function (e) {
                return !r.has(e.queueId);
              });
            o.forEach(function (t) {
              return e.$3.delete(t.queueId);
            });
            var a = t
              .filter(function (e) {
                return r.has(e.queueId);
              })
              .map(R);
            if (
              (a.forEach(function (t) {
                return e.$3.set(t.queueId, t);
              }),
              !!this.$1.isReady())
            )
              try {
                (await this.$1.add(a),
                  a.forEach(function (t) {
                    return e.$3.delete(t.queueId);
                  }),
                  this.$5 ||
                    (await this.$1.ack(
                      o.map(function (e) {
                        return e.queueId;
                      }),
                    )));
              } catch (e) {
                L(e);
              }
          }
        }),
        (t.$16 = async function () {
          if (!this.$5)
            try {
              var e = await this.$18();
              if (this.$5) return;
              if (e !== 1 / 0) {
                var t = e - o("WATimeUtils").unixTimeMs();
                if (t > 0) {
                  var n;
                  ((n = this.$4) == null || n.cancel(), this.$12(t));
                } else this.$12(s);
              } else if (this.$1.isReady()) {
                var r;
                (r = this.$4) == null || r.cancel();
              }
            } catch (e) {
              (L(e), this.$12(u));
            }
        }),
        (t.$18 = async function () {
          var e = this,
            t = Array.from(this.$3.values()).reduce(function (e, t) {
              return Math.min(e, t.nextAttemptAtMs);
            }, 1 / 0);
          if (this.$1.isReady()) {
            var n = await this.$1.readFromIndex("nextAttemptAtMs", {
                filter: function (n) {
                  return !e.$3.has(n.queueId);
                },
                limit: 1,
              }),
              r = n[0];
            r != null && (t = Math.min(t, r.nextAttemptAtMs));
          }
          return t === m ? 1 / 0 : t;
        }),
        e
      );
    })();
    async function v() {
      await o("WAWebLazyPersistedQueue").whenPersistedQueuesMayOpen();
      var e = o("QPLFlow").startQPLFlow(
        o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
        {
          annotations: {
            bool: { isPQ: !0 },
            string: { operationType: "newsletterStoredReplyRepair" },
          },
          timeoutInMs: o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_TIMEOUT_MS,
        },
      );
      await o("QPLFlow").endWith(e, function () {
        return o("WAWebLazyPersistedQueue").whenPersistedQueuesReady(e);
      });
    }
    function S(e) {
      var t = e.msgKey;
      try {
        return r("WAWebMsgKey").fromString(t).remote.toString();
      } catch (e) {
        return null;
      }
    }
    function R(e) {
      var t = e.attempts + 1,
        n = o("WATimeUtils").unixTimeMs(),
        r =
          t >= d
            ? m
            : n + Math.min(s * Math.pow(2, Math.min(e.attempts, c)), u);
      return babelHelpers.extends({}, e, {
        attempts: t,
        changedAtMs: n,
        nextAttemptAtMs: r,
      });
    }
    function L(t) {
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter] stored reply repair queue failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("newsletter-revoked-quote-repair-queue-failed");
    }
    ((l.repairStoredNewsletterReplyQuotes = f),
      (l.repairStoredNewsletterReplyQuotesByKey = g),
      (l.recheckParkedHistoryRepairs = h),
      (l.startStoredNewsletterReplyQuoteRepair = y),
      (l.NewsletterStoredReplyRepairQueue = b));
  },
  98,
);
