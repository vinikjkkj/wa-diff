__d(
  "WAWebAdvUpdateParticipantApi",
  [
    "WAJids",
    "WALogger",
    "WAWeb-dexie",
    "WAWebABProps",
    "WAWebApiParticipantStore",
    "WAWebBackendApi",
    "WAWebGroupUtils",
    "WAWebModelStorageUtils",
    "WAWebPostSenderKeyExpiredMetric",
    "WAWebSchemaGroupMetadata",
    "WAWebSchemaParticipant",
    "WAWebSenderKeyRotationGating",
    "WAWebUserUtils",
    "WAWebWamEnumExpiryReason",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(t, n, r, a) {
      var i, l;
      try {
        l = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .equals(["participants"], String(t));
      } catch (t) {
        throw (
          String(t).includes("Failed to read large IndexedDB value") &&
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "updateGroupParticipantsInTransaction: error: ",
                    "",
                  ])),
                t,
              )
              .sendLogs("indexeddb-participant-read-large-value"),
          t
        );
      }
      var s = await g(l, "updateGroupParticipantsInTransaction", function () {
          return o("WAWebSchemaParticipant")
            .getParticipantTable()
            .equalsPrimaryKeys(["participants"], String(t));
        }),
        u =
          (a == null ? void 0 : a.identityChanged) === !0 &&
          ((i = a.identityGate) != null
            ? i
            : o(
                "WAWebSenderKeyRotationGating",
              ).isSenderKeyIdentityChangeRotationEnabled()),
        c = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled(),
        d =
          (a == null ? void 0 : a.identityGate) === !0 ? await p(s) : new Set(),
        m = s.map(function (e) {
          var a = e.rotateKey,
            i = new Map(e.senderKey),
            l = d.has(e.groupId),
            s = l && c && !o("WAWebGroupUtils").amIGroupAdmin(e.admins),
            m = !1;
          r.forEach(function (n) {
            var r,
              s,
              d = String(
                o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
                  t.user,
                  t.server,
                  n,
                ),
              ),
              p = u && _(e, d);
            ((m =
              m || (l && !c && u && (((r = i.get(d)) != null ? r : !1) || p))),
              (a =
                a ||
                ((s = i.get(d)) != null ? s : !1) ||
                (p && (!l || c)) ||
                (c &&
                  o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(
                    e,
                    d,
                  ))),
              i.delete(d));
          });
          var p = (s && a) || m;
          (s && (a = !1),
            a &&
              i.forEach(function (e, t) {
                return i.set(t, !1);
              }));
          var f = [];
          return (
            n.forEach(function (e) {
              var n = String(
                o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
                  t.user,
                  t.server,
                  e,
                ),
              );
              (i.get(n) === !0 && f.push(n), i.set(n, !1));
            }),
            C({
              added: n,
              identityChanged: u,
              oldRecord: e,
              removed: r,
              rotateKey: a,
              wid: t,
            }),
            babelHelpers.extends({}, e, {
              senderKey: i,
              rotateKey: a,
              unackedSenderKeyHolders: p
                ? void 0
                : o("WAWebApiParticipantStore").addUnackedSenderKeyHolders(
                    e,
                    f,
                  ),
            })
          );
        });
      return o("WAWebSchemaParticipant")
        .getParticipantTable()
        .bulkCreateOrReplace(m);
    }
    function m(e, t, n, r) {
      var a = o(
        "WAWebSenderKeyRotationGating",
      ).isSenderKeyIdentityChangeRotationEnabled();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          a ? ["participant", "group-metadata"] : ["participant"],
          function () {
            return d(e, t, n, { identityChanged: !0, identityGate: a });
          },
          r,
        );
    }
    async function p(e) {
      var t = e.map(function (e) {
          return e.groupId;
        }),
        n = await o("WAWebSchemaGroupMetadata")
          .getGroupMetadataTable()
          .bulkGet(t);
      return new Set(
        t.filter(function (e, t) {
          var r;
          return ((r = n[t]) == null ? void 0 : r.defaultSubgroup) === !0;
        }),
      );
    }
    function _(e, t) {
      return (
        e.unackedSenderKeyHolders == null ||
        o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(e, t)
      );
    }
    async function f(e) {
      if (e.length !== 0) {
        var t;
        try {
          t = await o("WAWebSchemaParticipant")
            .getParticipantTable()
            .anyOf(
              ["participants"],
              e.map(function (e) {
                return String(e.wid);
              }),
            );
        } catch (e) {
          throw (
            String(e).includes("Failed to read large IndexedDB value") &&
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "bulkUpdateGroupParticipantsInTransaction: error: ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("indexeddb-participant-bulk-read-large-value"),
            e
          );
        }
        var n = await g(
          t,
          "bulkUpdateGroupParticipantsInTransaction",
          function () {
            return o("WAWebSchemaParticipant")
              .getParticipantTable()
              .anyOfPrimaryKeys(
                ["participants"],
                e.map(function (e) {
                  return String(e.wid);
                }),
              );
          },
        );
        if (n.length !== 0) {
          var r = new Map();
          e.forEach(function (e) {
            r.set(String(e.wid), e);
          });
          var a = o(
              "WAWebSenderKeyRotationGating",
            ).isSenderKeyStaleHolderRotationEnabled(),
            i = n.map(function (e) {
              var t = e.rotateKey,
                n = new Map(e.senderKey),
                i = [];
              return (
                e.participants.forEach(function (l) {
                  var s = r.get(l);
                  if (s) {
                    var u = s.added,
                      c = s.removed,
                      d = s.wid;
                    (c.forEach(function (r) {
                      var i,
                        l = String(
                          o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
                            s.wid.user,
                            s.wid.server,
                            r,
                          ),
                        );
                      ((t =
                        t ||
                        ((i = n.get(l)) != null ? i : !1) ||
                        (a &&
                          o(
                            "WAWebApiParticipantStore",
                          ).isUnackedSenderKeyHolder(e, l))),
                        n.delete(l));
                    }),
                      t &&
                        n.forEach(function (e, t) {
                          return n.set(t, !1);
                        }),
                      u.forEach(function (e) {
                        var t = String(
                          o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
                            s.wid.user,
                            s.wid.server,
                            e,
                          ),
                        );
                        (n.get(t) === !0 && i.push(t), n.set(t, !1));
                      }),
                      C({
                        added: u,
                        oldRecord: e,
                        removed: c,
                        rotateKey: t,
                        wid: d,
                      }));
                  }
                }),
                babelHelpers.extends({}, e, {
                  senderKey: n,
                  rotateKey: t,
                  unackedSenderKeyHolders: o(
                    "WAWebApiParticipantStore",
                  ).addUnackedSenderKeyHolders(e, i),
                })
              );
            });
          return o("WAWebSchemaParticipant")
            .getParticipantTable()
            .bulkCreateOrReplace(i);
        }
      }
    }
    async function g(e, t, n) {
      var a = e.filter(Boolean);
      if (a.length === e.length) return a;
      var i = await h(a, n),
        l = i.summary,
        s = i.unreadableGroupIds;
      return (
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "",
                ": participant query dropped ",
                " null records out of ",
                ", ",
                "",
              ])),
            t,
            e.length - a.length,
            e.length,
            l,
          )
          .sendLogs("participant-query-null-record"),
        s.length > 0 &&
          o("WAWebABProps").getABPropConfigValue(
            "web_resync_unreadable_participant_rows",
          ) &&
          r("WAWeb-dexie").ignoreTransaction(function () {
            return y(s);
          }),
        a
      );
    }
    async function h(e, t) {
      try {
        var n = new Set(
            e.map(function (e) {
              return String(e.groupId);
            }),
          ),
          r = await t(),
          a = r.filter(function (e) {
            return !n.has(e);
          }),
          i = await o("WAWebSchemaParticipant")
            .getParticipantTable()
            .bulkGet(a),
          l = a.filter(function (e, t) {
            return i[t] == null;
          });
        return {
          summary:
            "primary keys: " +
            r.length +
            ", missing: " +
            a.length +
            ", unreadable by primary key: " +
            l.length,
          unreadableGroupIds: l,
        };
      } catch (e) {
        return {
          summary: "diagnostics failed: " + String(e),
          unreadableGroupIds: [],
        };
      }
    }
    async function y(e) {
      try {
        (await o("WAWebSchemaParticipant").getParticipantTable().bulkRemove(e),
          o("WAWebBackendApi").frontendFireAndForget(
            "resyncGroupParticipantsForChats",
            { chatIds: e },
          ));
      } catch (t) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "removeAndResyncGroups: removing ",
                " unreadable participant records failed",
              ])),
            e.length,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("participant-unreadable-record-recovery-failed");
      }
    }
    function C(e) {
      var t = e.added,
        n = e.identityChanged,
        r = n === void 0 ? !1 : n,
        a = e.oldRecord,
        i = e.removed,
        l = e.rotateKey,
        s = e.wid;
      if (l && !a.rotateKey) {
        var u;
        (r ||
        (i.includes(o("WAJids").DEFAULT_DEVICE_ID) &&
          t.includes(o("WAJids").DEFAULT_DEVICE_ID))
          ? (u = o("WAWebWamEnumExpiryReason").EXPIRY_REASON.IDENTITY_CHANGE)
          : o("WAWebUserUtils").isMeAccount(s)
            ? (u = o("WAWebWamEnumExpiryReason").EXPIRY_REASON
                .PEER_COMPANION_UNPAIR)
            : (u = o("WAWebWamEnumExpiryReason").EXPIRY_REASON
                .OTHER_DEVICE_UNPAIR),
          o("WAWebPostSenderKeyExpiredMetric").postSenderKeyExpiredMetric({
            chatId: a.groupId,
            deviceCount: a.senderKey.size,
            expiryReason: u,
          }));
      }
    }
    ((l.updateGroupParticipantsInTransaction = d),
      (l.updateGroupParticipantsForIdentityChange = m),
      (l.bulkUpdateGroupParticipantsInTransaction = f));
  },
  98,
);
