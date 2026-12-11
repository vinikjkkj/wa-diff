__d(
  "WAWebContactManagerMetadataSync",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerQplGating",
    "WAWebDBContactManagerMetadataDatabaseApi",
    "WAWebProtobufSyncAction.pb",
    "WAWebProtobufsServerSync.pb",
    "WAWebQplFlowWrapper",
    "WAWebSchemaContactManagerMetadata",
    "WAWebSyncdAction",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdCoreApi",
    "WAWebSyncdIndexUtils",
    "decodeProtobuf",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 100;
    function d(e) {
      var t,
        n =
          e == null || (t = e.contactManagerMetadataAction) == null
            ? void 0
            : t.isHidden;
      return typeof n == "boolean" ? n : null;
    }
    var m = (function (t) {
      function n() {
        for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
          r[a] = arguments[a];
        return (
          (e = t.call.apply(t, [this].concat(r)) || this),
          (e.collectionName = o("WAWebSyncdConst").CollectionName.RegularLow),
          babelHelpers.assertThisInitialized(e) ||
            babelHelpers.assertThisInitialized(e)
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.getVersion = function () {
          return o("WAWebSyncdConst").CONTACT_MANAGER_METADATA_SYNC_VERSION;
        }),
        (a.getAction = function () {
          return o("WAWebSyncdConst").Actions.ContactManagerMetadata;
        }),
        (a.applyMutations = async function (t) {
          if (!this.$ContactManagerMetadataSync$p_1())
            return t.map(function () {
              return {
                actionState: o("WAWebSyncdConst").SyncActionState.Unsupported,
              };
            });
          var e = { appliedCount: 0, outcome: "unknown", startedAt: p() };
          try {
            return await this.$ContactManagerMetadataSync$p_2(t, e);
          } finally {
            f(e);
          }
        }),
        (a.$ContactManagerMetadataSync$p_2 = async function (n, a) {
          var t = this,
            i = 0,
            l = n.map(function (e) {
              var n = t.$ContactManagerMetadataSync$p_3(e.indexParts);
              if (n == null)
                return (
                  i++,
                  { operation: null, result: t.malformedActionIndex() }
                );
              if (e.operation === "remove")
                return {
                  operation: { kind: "remove", metadataJid: n },
                  result: {
                    actionState: o("WAWebSyncdConst").SyncActionState.Success,
                  },
                };
              var r = d(e.value);
              return r == null
                ? (i++,
                  {
                    operation: null,
                    result: o("WAWebSyncdIndexUtils").malformedActionValue(
                      t.collectionName,
                    ),
                  })
                : {
                    operation: {
                      kind: "set",
                      row: { id: n, isHidden: r },
                      timestamp: e.timestamp,
                    },
                    result: {
                      actionState: o("WAWebSyncdConst").SyncActionState.Success,
                    },
                  };
            });
          (i > 0 &&
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[syncd][contact-manager-metadata]: ",
                  " malformed mutations",
                ])),
              i,
            ),
            (a.appliedCount = n.length - i));
          var u = new Map(),
            c = new Set();
          for (var m of l) {
            var p = m.operation;
            if (p != null) {
              if (p.kind === "remove") {
                (c.add(p.metadataJid), u.delete(p.metadataJid));
                continue;
              }
              if (!c.has(p.row.id)) {
                var _ = u.get(p.row.id);
                (_ == null || p.timestamp >= _.timestamp) &&
                  u.set(p.row.id, { row: p.row, timestamp: p.timestamp });
              }
            }
          }
          var f = Array.from(u.values(), function (e) {
              var t = e.row;
              return t;
            }),
            g = Array.from(c),
            h = [].concat(
              f.map(function (e) {
                return e.id;
              }),
              g,
            );
          if (h.length > 0) {
            try {
              (f.length > 0 &&
                (await o(
                  "WAWebDBContactManagerMetadataDatabaseApi",
                ).bulkAddOrEditContactManagerMetadata(f)),
                g.length > 0 &&
                  (await o(
                    "WAWebDBContactManagerMetadataDatabaseApi",
                  ).bulkRemoveContactManagerMetadata(g)));
            } catch (e) {
              return (
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[syncd][contact-manager-metadata]: batch persistence failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("contact-manager-metadata-persistence-failed"),
                (a.outcome = "failure"),
                l.map(function (e) {
                  var t = e.operation,
                    n = e.result;
                  return t == null
                    ? n
                    : {
                        actionState:
                          o("WAWebSyncdConst").SyncActionState.Failed,
                      };
                })
              );
            }
            ((a.outcome = "success"),
              o("WAWebBackendApi").frontendFireAndForget(
                "contactManagerMetadataChanged",
                { metadataJids: h },
              ));
          }
          return l.map(function (e) {
            var t = e.result;
            return t;
          });
        }),
        (a.resolveConflicts = function (t, n) {
          var e = d(
            o("decodeProtobuf").decodeProtobuf(
              o("WAWebProtobufSyncAction.pb").SyncActionDataSpec,
              n.binarySyncData,
            ).value,
          );
          return e == null
            ? Promise.resolve(
                o("WAWebSyncdConst").ConflictResolutionState.SkipRemote,
              )
            : t.operation ===
                  o("WAWebProtobufsServerSync.pb").SyncdMutation$SyncdOperation
                    .REMOVE || t.timestamp > n.timestamp
              ? (this.$ContactManagerMetadataSync$p_1() && _(),
                Promise.resolve(
                  o("WAWebSyncdConst").ConflictResolutionState.SkipRemote,
                ))
              : Promise.resolve(
                  o("WAWebSyncdConst").ConflictResolutionState
                    .ApplyRemoteAndDropLocal,
                );
        }),
        (a.shouldDropPendingMutationForRemoteRemove = function (t, n) {
          return !0;
        }),
        (a.getContactManagerMetadataMutation = function (t) {
          var e = this.$ContactManagerMetadataSync$p_4(t.id);
          if (e == null) throw r("err")("Invalid contact manager metadata JID");
          var n = { contactManagerMetadataAction: { isHidden: t.isHidden } };
          return o("WAWebSyncdActionUtils").buildPendingMutation({
            collection: this.collectionName,
            indexArgs: [e],
            operation: o("WAWebProtobufsServerSync.pb")
              .SyncdMutation$SyncdOperation.SET,
            version: this.getVersion(),
            value: n,
            timestamp: o("WATimeUtils").unixTimeMs(),
            action: this.getAction(),
          });
        }),
        (a.sendContactManagerMetadataUpdate = async function (t) {
          if (!this.$ContactManagerMetadataSync$p_1())
            throw r("err")("Contact manager metadata is unavailable");
          var e = this.getContactManagerMetadataMutation(t);
          (await o("WAWebSyncdCoreApi").lockForSync(
            ["contact_manager_metadata"],
            [e],
            async function () {
              await o(
                "WAWebDBContactManagerMetadataDatabaseApi",
              ).addOrEditContactManagerMetadata(t);
            },
            "updateContactManagerMetadata",
          ),
            o("WAWebBackendApi").frontendFireAndForget(
              "contactManagerMetadataChanged",
              { metadataJids: [t.id] },
            ));
        }),
        (a.$ContactManagerMetadataSync$p_1 = function () {
          return (
            o("WAWebCustomerManagerGating").customerManagerEnabled() &&
            o(
              "WAWebSchemaContactManagerMetadata",
            ).canUseContactManagerMetadataTable()
          );
        }),
        (a.$ContactManagerMetadataSync$p_3 = function (t) {
          return t.length !== 2
            ? null
            : this.$ContactManagerMetadataSync$p_4(t[1]);
        }),
        (a.$ContactManagerMetadataSync$p_4 = function (t) {
          try {
            return o(
              "WAWebDBContactManagerMetadataDatabaseApi",
            ).parseContactManagerMetadataJid(t);
          } catch (e) {
            return null;
          }
        }),
        n
      );
    })(o("WAWebSyncdAction").AccountSyncdActionBase);
    function p() {
      return h(function () {
        return o("WAWebCustomerManagerQplGating").customerManagerQplEnabled()
          ? Math.floor(o("WAWebQplFlowWrapper").QPL.currentTimestamp() / c) * c
          : null;
      });
    }
    function _() {
      var e = p();
      e != null &&
        g({ appliedCount: 1, endedAt: e, outcome: "no_change", startedAt: e });
    }
    function f(e) {
      var t = e.appliedCount,
        n = e.outcome,
        r = e.startedAt;
      if (!(r == null || t === 0)) {
        var o = p();
        o != null &&
          g({ appliedCount: t, endedAt: o, outcome: n, startedAt: r });
      }
    }
    function g(e) {
      h(function () {
        o("WAWebBackendApi").frontendFireAndForget(
          "contactManagerMetadataApplyResult",
          e,
        );
      });
    }
    function h(e) {
      try {
        return e();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[syncd][contact-manager-metadata]: apply timing failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("contact-manager-metadata-apply-timing-failed"),
          null
        );
      }
    }
    var y = new m();
    l.default = y;
  },
  98,
);
