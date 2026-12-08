__d(
  "WAWebIdbLazyView",
  [
    "Promise",
    "WAWebBrokerGlobalAppState",
    "WAWebDBStats",
    "WAWebDbErrors",
    "WAWebIdbQpl",
    "WAWebStorageCmd",
    "WAWebStorageErrorHandlingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function () {
        function t(e, t, n) {
          ((this.$1 = e),
            (this.$2 = t),
            (this.$3 = n),
            o("WAWebDBStats").dbStats.initTable(this.$2));
        }
        var a = t.prototype;
        return (
          (a.$4 = function (t) {
            return Array.isArray(t) ? t.length : t === void 0 ? 0 : 1;
          }),
          (a.$5 = function (a, i) {
            var t = this;
            if (r("WAWebBrokerGlobalAppState").isLogoutInProgress)
              return (e || (e = n("Promise"))).reject(
                new (o("WAWebDbErrors").DbOnLogoutAbort)(
                  "dropping db read operation due to logout",
                ),
              );
            var l = this.$1(),
              s = self.performance.now();
            return this.$6(a, function () {
              return i(l);
            })
              .then(function (e) {
                return (
                  o("WAWebDBStats").dbStats.trackReadTransaction(
                    t.$2,
                    s,
                    t.$4(e),
                  ),
                  e
                );
              })
              .catch(function (e) {
                throw e;
              });
          }),
          (a.$7 = function (t) {
            throw (
              o("WAWebStorageErrorHandlingUtils").isQuotaExceededError(t) &&
                (o("WAWebStorageCmd").StorageCmd.trigger(
                  "storage_not_enough_space",
                ),
                o("WAWebStorageErrorHandlingUtils").reportQuotaExceededError(
                  t,
                )),
              t
            );
          }),
          (a.$8 = function (a, i, l) {
            var t = this;
            if (
              (l === void 0 && (l = !1),
              l !== !0 && r("WAWebBrokerGlobalAppState").isLogoutInProgress)
            )
              return (e || (e = n("Promise"))).reject(
                new (o("WAWebDbErrors").DbOnLogoutAbort)(
                  "dropping db write operation due to logout",
                ),
              );
            var s = self.performance.now(),
              u = this.$1();
            return this.$6(a, function () {
              return i(u);
            })
              .then(function (e) {
                return (
                  o("WAWebDBStats").dbStats.trackWriteTransaction(t.$2, s),
                  e
                );
              })
              .catch(function (e) {
                return t.$7(r("getErrorSafe")(e));
              });
          }),
          (a.$6 = function (t, n) {
            return t == null
              ? n()
              : o("WAWebIdbQpl").measureIdbOperation(
                  {
                    dbAlias: this.$3,
                    operationType: this.$2 + "." + t,
                    stores: [this.$2],
                  },
                  n,
                );
          }),
          (a.create = function (t) {
            return this.$8("create", function (e) {
              return e.create(t);
            });
          }),
          (a.preflightEncryptSingleRecord = function (t) {
            return this.$8(
              null,
              function (e) {
                return e.preflightEncryptSingleRecord(t);
              },
              !1,
            );
          }),
          (a.postflightDecryptSingleRecord = function (t) {
            return this.$8(
              null,
              function (e) {
                return e.postflightDecryptSingleRecord(t);
              },
              !1,
            );
          }),
          (a.bulkCreateWith_ALREADY_ENCRYPTED_RECORDS_ONLY = function (t, n) {
            return (
              n === void 0 && (n = !1),
              this.$8(
                "bulkCreateWith_ALREADY_ENCRYPTED_RECORDS_ONLY",
                function (e) {
                  return e.bulkCreateWith_ALREADY_ENCRYPTED_RECORDS_ONLY(t, n);
                },
              )
            );
          }),
          (a.bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY = function (t) {
            return this.$8(
              "bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY",
              function (e) {
                return e.bulkCreateOrReplace_ALREADY_ENCRYPTED_RECORDS_ONLY(t);
              },
            );
          }),
          (a.createOrReplace = function (t) {
            return this.$8("createOrReplace", function (e) {
              return e.createOrReplace(t);
            });
          }),
          (a.createOrMerge = function (t, n) {
            return this.$8("createOrMerge", function (e) {
              return e.createOrMerge(t, n);
            });
          }),
          (a.get = function (t, n) {
            return this.$5("get", function (e) {
              return e.get(t, n);
            });
          }),
          (a.merge = function (t, n, r) {
            return this.$8("merge", function (e) {
              return e.merge(t, n, r);
            });
          }),
          (a.remove = function (t) {
            return this.$8("remove", function (e) {
              return e.remove(t);
            });
          }),
          (a.bulkCreate = function (t) {
            return this.$8("bulkCreate", function (e) {
              return e.bulkCreate(t);
            });
          }),
          (a.bulkCreateOrReplace = function (t) {
            return this.$8("bulkCreateOrReplace", function (e) {
              return e.bulkCreateOrReplace(t);
            });
          }),
          (a.bulkCreateOrMerge = function (t) {
            return this.$8("bulkCreateOrMerge", function (e) {
              return e.bulkCreateOrMerge(t);
            });
          }),
          (a.bulkMergeOnly = function (t) {
            return this.$8("bulkMergeOnly", function (e) {
              return e.bulkMergeOnly(t);
            });
          }),
          (a.bulkGet = function (t, n) {
            return this.$5("bulkGet", function (e) {
              return e.bulkGet(t, n);
            });
          }),
          (a.bulkRemoveByIndex = function (t, n) {
            return this.$8("bulkRemoveByIndex", function (e) {
              return e.bulkRemoveByIndex(t, n);
            });
          }),
          (a.bulkRemove = function (t) {
            return this.$8("bulkRemove", function (e) {
              return e.bulkRemove(t);
            });
          }),
          (a.betweenCount = function (t, n, r, o) {
            return this.$8("betweenCount", function (e) {
              return e.betweenCount(t, n, r, o);
            });
          }),
          (a.bulkDeleteRange = function (t, n, r, o) {
            return this.$8("bulkDeleteRange", function (e) {
              return e.bulkDeleteRange(t, n, r);
            });
          }),
          (a.all = function (t, n) {
            return this.$5("all", function (e) {
              return e.all(t, n);
            });
          }),
          (a.allKeys = function (t) {
            return this.$5("allKeys", function (e) {
              return e.allKeys(t);
            });
          }),
          (a.allPrimaryKeys = function () {
            return this.$5("allPrimaryKeys", function (e) {
              return e.allPrimaryKeys();
            });
          }),
          (a.count = function () {
            return this.$5("count", function (e) {
              return e.count();
            });
          }),
          (a.equals = function (t, n, r) {
            return this.$5("equals", function (e) {
              return e.equals(t, n, r);
            });
          }),
          (a.equalsPrimaryKeys = function (t, n, r) {
            return this.$5("equalsPrimaryKeys", function (e) {
              return e.equalsPrimaryKeys(t, n, r);
            });
          }),
          (a.anyOf = function (t, n, r) {
            return this.$5("anyOf", function (e) {
              return e.anyOf(t, n, r);
            });
          }),
          (a.anyOfPrimaryKeys = function (t, n, r) {
            return this.$5("anyOfPrimaryKeys", function (e) {
              return e.anyOfPrimaryKeys(t, n, r);
            });
          }),
          (a.inAnyRange = function (t, n, r) {
            return this.$5("inAnyRange", function (e) {
              return e.inAnyRange(t, n, r);
            });
          }),
          (a.startsWithAnyOf = function (t, n, r) {
            return this.$5("startsWithAnyOf", function (e) {
              return e.startsWithAnyOf(t, n, r);
            });
          }),
          (a.greaterThan = function (t, n, r) {
            return this.$5("greaterThan", function (e) {
              return e.greaterThan(t, n, r);
            });
          }),
          (a.lessThan = function (t, n, r) {
            return this.$5("lessThan", function (e) {
              return e.lessThan(t, n, r);
            });
          }),
          (a.between = function (t, n, r, o, a, i) {
            return this.$5("between", function (e) {
              return e.between(t, n, r, o, a, i);
            });
          }),
          (a.betweenKeys = function (t, n, r, o) {
            return this.$5("betweenKeys", function (e) {
              return e.betweenKeys(t, n, r, o);
            });
          }),
          (a.forEachSortedBy = function (t, n) {
            return this.$5("forEachSortedBy", function (e) {
              return e.forEachSortedBy(t, n);
            });
          }),
          (a.forEach = function (t) {
            return this.$5("forEach", function (e) {
              return e.forEach(t);
            });
          }),
          (a.clear = function (t) {
            return (
              t === void 0 && (t = !1),
              this.$8(
                "clear",
                function (e) {
                  return e.clear();
                },
                t,
              )
            );
          }),
          (a.addHook = function (t) {
            return this.$1().addHook(t);
          }),
          (a.setUpdateListener = function (t, n) {
            (n === void 0 && (n = null), this.$1().setUpdateListener(t, n));
          }),
          t
        );
      })();
    l.default = s;
  },
  98,
);
