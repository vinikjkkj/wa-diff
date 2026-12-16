__d(
  "WAWebDBGroupParticipant",
  [
    "$InternalEnum",
    "WABatcher",
    "WAJids",
    "WALogger",
    "WAWebApiParticipantStore",
    "WAWebDBGroupParticipantHelpers",
    "WAWebDBParticipantTypes",
    "WAWebGroupUtils",
    "WAWebLidMigrationUtils",
    "WAWebModelStorageUtils",
    "WAWebPhashUtils",
    "WAWebPnhCagUtils",
    "WAWebSchemaParticipant",
    "WAWebSenderKeyRotationGating",
    "WAWebWamGroupMetricCache",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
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
      f = 3e3;
    async function g(e) {
      var t = e.groupInfos;
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              r = o(
                "WAWebSenderKeyRotationGating",
              ).isSenderKeyStaleHolderRotationEnabled(),
              a = await n.bulkGet(
                t.map(function (e) {
                  return e.id.toString();
                }),
              ),
              i = new Map();
            a.forEach(function (e) {
              return e && i.set(e.groupId, e);
            });
            var l = t.map(function (e) {
              return h(e, i.get(e.id.toString()), r);
            });
            return n.bulkCreateOrReplace(l);
          },
          "updateGroupParticipantTableWithoutDeviceSync",
        );
    }
    function h(e, t, n) {
      var r,
        a,
        i,
        l = [],
        s = [],
        u = e.id.toString(),
        c = t == null ? void 0 : t.senderKey,
        d = [];
      (r = e.participants) == null ||
        r.forEach(function (e) {
          (e.isAdmin && l.push(e.id),
            e.isSuperAdmin && s.push(e.id),
            d.push(e.id));
        });
      var m = !!e.defaultSubgroup,
        p = m
          ? o("WAWebPnhCagUtils").augmentedCagGroupParticipantList(
              o("WAWebGroupUtils").amIGroupAdmin(l),
              e.participants,
            )
          : d,
        _ =
          (a =
            (i = e.pastParticipants) == null
              ? void 0
              : i.map(function (e) {
                  var t = e.id,
                    n = e.leaveReason,
                    r = e.leaveTs;
                  return { jid: t.toString(), leaveTs: r, leaveReason: n };
                })) != null
            ? a
            : [],
        f = new Map();
      p.forEach(function (e) {
        f.set(String(e), !1);
      });
      var g = !1;
      if (c) {
        var h = new Set(
          p.map(function (e) {
            return o("WAWebWidFactory").asUserWidOrThrow(e).user;
          }),
        );
        c.forEach(function (e, r) {
          h.has(o("WAWebWidFactory").createWid(r).user)
            ? f.set(r, e)
            : n &&
              t != null &&
              (g =
                g ||
                e ||
                o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(t, r));
        });
      }
      var y =
          g ||
          (n && (t == null ? void 0 : t.rotateKey) === !0) ||
          (!m &&
            (t == null ? void 0 : t.rotateKey) === !0 &&
            o(
              "WAWebSenderKeyRotationGating",
            ).isSenderKeyIdentityChangeRotationEnabled()),
        C = n && m && !o("WAWebGroupUtils").amIGroupAdmin(l);
      return {
        groupId: u,
        participants: d.map(String),
        pastParticipants: _,
        admins: l.map(String),
        superAdmins: s.map(String),
        senderKey: f,
        rotateKey: y && !C,
        staleType: o("WAWebDBParticipantTypes").STALE_TYPES.DEVICE,
        unackedSenderKeyHolders:
          (y && C) || t == null ? void 0 : t.unackedSenderKeyHolders,
      };
    }
    function y(e) {
      var t = e.admins,
        n = e.deviceIds,
        r = e.group,
        a = e.groupInfo,
        i = e.participants,
        l = e.superAdmins,
        s = !1;
      a != null && (s = !!a.defaultSubgroup);
      var u = r.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var r = e[0],
              a = await r.get(u);
            if (!a)
              return r.create(
                o("WAWebDBGroupParticipantHelpers").createParticipantInfo(u, {
                  participants: i,
                  admins: t,
                  superAdmins: l,
                  deviceIds: n,
                }),
              );
            await r.createOrReplace(
              s
                ? o("WAWebDBGroupParticipantHelpers").replaceParticipantInfoCAG(
                    a,
                    {
                      participants: i,
                      admins: t,
                      superAdmins: l,
                      deviceIds: n,
                    },
                  )
                : o("WAWebDBGroupParticipantHelpers").replaceParticipantInfo(
                    a,
                    {
                      participants: i,
                      admins: t,
                      superAdmins: l,
                      deviceIds: n,
                    },
                  ),
            );
          },
          "replaceGroupParticipants",
        );
    }
    function C(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (t) {
            var n = t[0],
              r = await n.bulkGet(
                e.map(function (e) {
                  return e.groupId;
                }),
              ),
              a = e.map(function (e, t) {
                var n = e.groupId,
                  a = e.pastParticipants,
                  i = r[t];
                return i
                  ? o("WAWebDBGroupParticipantHelpers").addPastParticipantInfo(
                      i,
                      a,
                    )
                  : o("WAWebDBGroupParticipantHelpers").createParticipantInfo(
                      n,
                      { pastParticipants: a },
                    );
              });
            return n.bulkCreateOrReplace(a);
          },
          "addPastParticipants",
        );
    }
    var b = (function () {
        return o("WABatcher").batch({ delayMs: f }, async function (t) {
          var n = Array.from(
            new Set(
              t.map(function (e) {
                return e.id;
              }),
            ),
          );
          return (
            await o("WAWebModelStorageUtils")
              .getStorage()
              .lock(
                ["participant"],
                async function (r) {
                  var a = r[0],
                    i = new Map(
                      (await a.bulkGet(n)).filter(Boolean).map(function (e) {
                        return [e.groupId, e];
                      }),
                    ),
                    l = [],
                    u = [];
                  return (
                    t.forEach(function (e) {
                      var t = e.data,
                        n = e.groupMetadata,
                        r = e.id,
                        a = !!(n != null && n.defaultSubgroup),
                        s = i.get(r);
                      if (!s) {
                        l.length < 3 && l.push(r);
                        return;
                      }
                      var c = t.participants,
                        d = null;
                      switch (t.action) {
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .ADD:
                          d = a
                            ? o(
                                "WAWebDBGroupParticipantHelpers",
                              ).addParticipantInfoCAG({
                                deviceIds: t.deviceIds,
                                oldDBRecord: s,
                                participantsAdded: c,
                              })
                            : o(
                                "WAWebDBGroupParticipantHelpers",
                              ).addParticipantInfo({
                                deviceIds: t.deviceIds,
                                oldDBRecord: s,
                                participantsAdded: c,
                              });
                          break;
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .REMOVE:
                          d = a
                            ? o(
                                "WAWebDBGroupParticipantHelpers",
                              ).removeParticipantInfoCAG(
                                s,
                                c,
                                t.timestamp,
                                t.author,
                                t.reason,
                              )
                            : o(
                                "WAWebDBGroupParticipantHelpers",
                              ).removeParticipantInfo(
                                s,
                                c,
                                t.timestamp,
                                t.author,
                                t.reason,
                              );
                          break;
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .DEMOTE:
                          d = a
                            ? o(
                                "WAWebDBGroupParticipantHelpers",
                              ).changeParticipantAdminInfoCAG(
                                s,
                                c,
                                t.deviceIds,
                                o("WAWebDBParticipantTypes")
                                  .PARTICIPANT_OPERATION.DEMOTE,
                              )
                            : o(
                                "WAWebDBGroupParticipantHelpers",
                              ).changeParticipantAdminInfo(
                                s,
                                c,
                                t.deviceIds,
                                o("WAWebDBParticipantTypes")
                                  .PARTICIPANT_OPERATION.DEMOTE,
                              );
                          break;
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .PROMOTE:
                          d = a
                            ? o(
                                "WAWebDBGroupParticipantHelpers",
                              ).changeParticipantAdminInfoCAG(
                                s,
                                c,
                                t.deviceIds,
                                o("WAWebDBParticipantTypes")
                                  .PARTICIPANT_OPERATION.PROMOTE,
                              )
                            : o(
                                "WAWebDBGroupParticipantHelpers",
                              ).changeParticipantAdminInfo(
                                s,
                                c,
                                t.deviceIds,
                                o("WAWebDBParticipantTypes")
                                  .PARTICIPANT_OPERATION.PROMOTE,
                              );
                          break;
                        default:
                          u.length < 3 && u.push(t.action);
                      }
                      d != null && i.set(d.groupId, d);
                    }),
                    l.length > 0 &&
                      o("WALogger").LOG(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "updateParticipantsBatched: no local record found for ",
                            " groups => ",
                            "",
                          ])),
                        l.length,
                        l,
                      ),
                    u.length > 0 &&
                      o("WALogger").LOG(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "updateParticipants: failed with ",
                            " unknown actions => ",
                            "",
                          ])),
                        u.length,
                        u,
                      ),
                    a.bulkCreateOrReplace(Array.from(i.values()))
                  );
                },
                "updateGroupParticipantsBatch",
              ),
            t.map(function (e) {})
          );
        });
      })(),
      v = (function () {
        return o("WABatcher").batch({ delayMs: f }, async function (e) {
          var t = Array.from(
            new Set(
              e.map(function (e) {
                return e.id;
              }),
            ),
          );
          return (
            await o("WAWebModelStorageUtils")
              .getStorage()
              .lock(
                ["participant"],
                async function (n) {
                  var r = n[0],
                    a = new Map(
                      (await r.bulkGet(t)).filter(Boolean).map(function (e) {
                        return [e.groupId, e];
                      }),
                    ),
                    i = [],
                    l = [];
                  return (
                    e.forEach(function (e) {
                      var t = e.data,
                        n = e.id,
                        r = a.get(n);
                      if (!r) {
                        i.length < 3 && i.push(n);
                        return;
                      }
                      var s = t.participants,
                        u = null;
                      switch (t.action) {
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .LINKED_GROUP_PROMOTE:
                          u = o(
                            "WAWebDBGroupParticipantHelpers",
                          ).changeCommunityParticipantAdminInfo({
                            action: o("WAWebDBParticipantTypes")
                              .PARTICIPANT_OPERATION.LINKED_GROUP_PROMOTE,
                            oldDBRecord: r,
                            participants: s,
                          });
                          break;
                        case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .LINKED_GROUP_DEMOTE:
                          u = o(
                            "WAWebDBGroupParticipantHelpers",
                          ).changeCommunityParticipantAdminInfo({
                            action: o("WAWebDBParticipantTypes")
                              .PARTICIPANT_OPERATION.LINKED_GROUP_DEMOTE,
                            oldDBRecord: r,
                            participants: s,
                          });
                          break;
                        default:
                          l.length < 3 && l.push(t.action);
                      }
                      u != null && a.set(u.groupId, u);
                    }),
                    i.length > 0 &&
                      o("WALogger").LOG(
                        u ||
                          (u = babelHelpers.taggedTemplateLiteralLoose([
                            "updateCommunityParticipantsBatched: no local record found for ",
                            " groups => ",
                            "",
                          ])),
                        i.length,
                        i,
                      ),
                    l.length > 0 &&
                      o("WALogger").LOG(
                        c ||
                          (c = babelHelpers.taggedTemplateLiteralLoose([
                            "updateCommunityParticipantsBatched: failed with ",
                            " unknown actions => ",
                            "",
                          ])),
                        l.length,
                        l,
                      ),
                    r.bulkCreateOrReplace(Array.from(a.values()))
                  );
                },
                "updateCommunityParticipantsBatch",
              ),
            e.map(function (e) {})
          );
        });
      })();
    function S(e) {
      var t = e.data,
        n = e.group,
        a = e.isOffline,
        i = a === void 0 ? !1 : a;
      if (i) return v({ id: String(n), data: t });
      var l = t.participants,
        s = n.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              a = await n.get(s);
            if (!a)
              throw new (o("WAWebDBParticipantTypes").GroupUnSyncedError)(
                "updateCommunityParticipants: group participant info missing for action " +
                  t.action,
              );
            switch (t.action) {
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                .LINKED_GROUP_PROMOTE:
                return n.createOrReplace(
                  o(
                    "WAWebDBGroupParticipantHelpers",
                  ).changeCommunityParticipantAdminInfo({
                    action: o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                      .LINKED_GROUP_PROMOTE,
                    oldDBRecord: a,
                    participants: l,
                  }),
                );
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                .LINKED_GROUP_DEMOTE:
                return n.createOrReplace(
                  o(
                    "WAWebDBGroupParticipantHelpers",
                  ).changeCommunityParticipantAdminInfo({
                    action: o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                      .LINKED_GROUP_DEMOTE,
                    oldDBRecord: a,
                    participants: l,
                  }),
                );
              default:
                throw r("err")(
                  "updateCommunityParticipants: failed with unknown action " +
                    t.action,
                );
            }
          },
          "updateCommunityParticipants",
        );
    }
    function R(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (n) {
            var r = n[0],
              a = await r.get(e.toString());
            if (!a)
              throw new (o("WAWebDBParticipantTypes").GroupUnSyncedError)(
                "updateParticipants: group participant info missing when trying to update super admin",
              );
            return r.createOrReplace(
              babelHelpers.extends({}, a, { superAdmins: [t.toString()] }),
            );
          },
          "setGroupSuperAdmin",
        );
    }
    function L(e) {
      var t = e.data,
        n = e.group,
        a = e.groupMetadata,
        i = e.isOffline,
        l = i === void 0 ? !1 : i,
        s = !!(a != null && a.defaultSubgroup);
      if (l) return b({ id: String(n), data: t, groupMetadata: a });
      var u = t.participants,
        c = n.toString();
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var n = e[0],
              a = await n.get(c);
            if (!a)
              throw new (o("WAWebDBParticipantTypes").GroupUnSyncedError)(
                "updateParticipants: group participant info missing for action " +
                  t.action,
              );
            switch (t.action) {
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.ADD:
                return n.createOrReplace(
                  s
                    ? o("WAWebDBGroupParticipantHelpers").addParticipantInfoCAG(
                        {
                          deviceIds: t.deviceIds,
                          oldDBRecord: a,
                          participantsAdded: u,
                        },
                      )
                    : o("WAWebDBGroupParticipantHelpers").addParticipantInfo({
                        deviceIds: t.deviceIds,
                        oldDBRecord: a,
                        participantsAdded: u,
                      }),
                );
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.REMOVE:
                return n.createOrReplace(
                  s
                    ? o(
                        "WAWebDBGroupParticipantHelpers",
                      ).removeParticipantInfoCAG(
                        a,
                        u,
                        t.timestamp,
                        t.author,
                        t.reason,
                      )
                    : o("WAWebDBGroupParticipantHelpers").removeParticipantInfo(
                        a,
                        u,
                        t.timestamp,
                        t.author,
                        t.reason,
                      ),
                );
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.DEMOTE:
                return n.createOrReplace(
                  s
                    ? o(
                        "WAWebDBGroupParticipantHelpers",
                      ).changeParticipantAdminInfoCAG(
                        a,
                        u,
                        t.deviceIds,
                        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .DEMOTE,
                      )
                    : o(
                        "WAWebDBGroupParticipantHelpers",
                      ).changeParticipantAdminInfo(
                        a,
                        u,
                        t.deviceIds,
                        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .DEMOTE,
                      ),
                );
              case o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.PROMOTE:
                return n.createOrReplace(
                  s
                    ? o(
                        "WAWebDBGroupParticipantHelpers",
                      ).changeParticipantAdminInfoCAG(
                        a,
                        u,
                        t.deviceIds,
                        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .PROMOTE,
                      )
                    : o(
                        "WAWebDBGroupParticipantHelpers",
                      ).changeParticipantAdminInfo(
                        a,
                        u,
                        t.deviceIds,
                        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION
                          .PROMOTE,
                      ),
                );
              default:
                throw r("err")(
                  "updateParticipants: failed with unknown action " + t.action,
                );
            }
          },
          "updateGroupParticipants",
        );
    }
    var E = n("$InternalEnum").Mirrored(["Success", "Error"]);
    async function k(e, t) {
      var n = E.Error;
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["participant", "group-metadata"],
            async function (a) {
              var i = a[0],
                l = a[1],
                s = o("WAWebLidMigrationUtils").toAddressingModeFactory(t);
              try {
                var u = r("nullthrows")(
                    await i.get(e.toString()),
                    "missing participant record to migrate",
                  ),
                  c = Array.from(u.senderKey.entries()),
                  m = c.map(function (e) {
                    var t = e[0];
                    return T(t, s).toString();
                  }),
                  p = new Map(
                    c.map(function (e, t) {
                      var n = e[0];
                      return [n, m[t]];
                    }),
                  ),
                  _ = o("WAWebGroupUtils").amIGroupAdmin(u.admins),
                  f = {
                    admins: u.admins.map(function (e) {
                      return r("nullthrows")(
                        s(o("WAWebWidFactory").createWid(e)),
                        "admin missing a LID-PN mapping",
                      ).toString();
                    }),
                    participants: u.participants.map(function (e) {
                      if (!_ && !t) {
                        var n = o("WAWebWidFactory").createUserWidOrThrow(e);
                        return r("nullthrows")(
                          o("WAWebLidMigrationUtils").toLid(n),
                          "participant missing a LID mapping",
                        ).toString();
                      }
                      return r("nullthrows")(
                        s(o("WAWebWidFactory").createWid(e)),
                        "participant missing a LID-PN mapping",
                      ).toString();
                    }),
                    senderKey: new Map(
                      m.map(function (e) {
                        return [e, !1];
                      }),
                    ),
                    unackedSenderKeyHolders: o(
                      "WAWebApiParticipantStore",
                    ).addUnackedSenderKeyHolders(
                      babelHelpers.extends({}, u, {
                        unackedSenderKeyHolders: I(
                          u.unackedSenderKeyHolders,
                          p,
                        ),
                      }),
                      m.filter(function (e, t) {
                        return c[t][1];
                      }),
                    ),
                  },
                  g = { isLidAddressingMode: t };
                (await Promise.all([
                  i.merge(e.toString(), f),
                  l.merge(e.toString(), g),
                ]),
                  (n = E.Success));
              } catch (t) {
                o("WALogger").ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "addressing mode migration failed for ",
                      ": ",
                      "",
                    ])),
                  e,
                  r("getErrorSafe")(t).message,
                );
              }
            },
            "migrateParticipantAddressingMode",
          ),
        n
      );
    }
    function I(e, t) {
      if (e == null) return e;
      var n = new Set();
      return (
        e.forEach(function (e) {
          var r;
          return n.add((r = t.get(e)) != null ? r : e);
        }),
        n
      );
    }
    function T(e, t) {
      var n,
        a = o("WAWebWidFactory").createDeviceWidOrThrow(e),
        i = t(o("WAWebWidFactory").asUserWidOrThrow(a));
      i == null &&
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "GroupLidInfra: senderkey device missing a LID-PN mapping, device = ",
                "",
              ])),
            a,
          )
          .sendLogs("grouplidinfra-senderkey-missing-mapping", {
            sampling: 0.01,
          });
      var l = r("nullthrows")(i, "senderkey device missing a LID-PN mapping");
      return o("WAWebWidFactory")
        .createDeviceWidFromUserAndDevice(
          l.user,
          l.server,
          (n = a.device) != null ? n : o("WAJids").DEFAULT_DEVICE_ID,
        )
        .toString();
    }
    function D(e) {
      var t = e.group;
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          function (e) {
            var n = e[0];
            return n.merge(String(t), {
              staleType: o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT,
            });
          },
          "markGroupParticipantsStale",
        );
    }
    function x(e) {
      var t = e.groupIds;
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          function (e) {
            var n = e[0];
            return n.bulkCreateOrMerge(
              t.map(function (e) {
                return {
                  groupId: String(e),
                  staleType: o("WAWebDBParticipantTypes").STALE_TYPES
                    .PARTICIPANT,
                };
              }),
            );
          },
          "bulkMarkGroupParticipantsStale",
        );
    }
    function $(e) {
      var t = e.group,
        n = e.newId,
        r = e.oldId,
        a = String(t);
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["participant"],
          async function (e) {
            var t = e[0],
              i = await t.get(a);
            if (!i)
              throw new (o("WAWebDBParticipantTypes").GroupUnSyncedError)(
                "modifyGroupParticipant: group participant info missing",
              );
            return t.createOrReplace(
              o("WAWebDBGroupParticipantHelpers").modifyParticipantInfo(
                i,
                r,
                n,
              ),
            );
          },
          "modifyGroupParticipant",
        );
    }
    async function P(e) {
      var t,
        n,
        r,
        a,
        i,
        l = e.groupWid,
        s = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .get(String(l));
      if (!s) return null;
      if (s.senderKey == null) {
        var u,
          c,
          d,
          m,
          _ = (u = s.admins) == null ? void 0 : u.length,
          f = (c = s.superAdmins) == null ? void 0 : c.length,
          g = (d = s.participants) == null ? void 0 : d.length,
          h = (m = s.pastParticipants) == null ? void 0 : m.length;
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "getGroupParticipant: group participant info missing sender key in ",
                  ": admins ",
                  ", superAdmins ",
                  ", participants ",
                  ", pastParticipants ",
                  ", rotateKey ",
                  ", version ",
                  ", staleType ",
                  "",
                ])),
              l.toString(),
              _,
              f,
              g,
              h,
              s.rotateKey,
              s.version,
              s.staleType,
            )
            .sendLogs("get-group-participant-missing-sender-key"),
          null
        );
      }
      var y = new Set(s.admins),
        C = new Set(s.superAdmins),
        b =
          (t =
            (n = s.participants) == null
              ? void 0
              : n.map(function (e) {
                  return {
                    id: o("WAWebWidFactory").createWid(e),
                    isAdmin: y.has(e),
                    isSuperAdmin: C.has(e),
                  };
                })) != null
            ? t
            : [],
        v =
          (r =
            (a = s.pastParticipants) == null
              ? void 0
              : a.map(function (e) {
                  var t = e.jid,
                    n = e.leaveReason,
                    r = e.leaveTs;
                  return {
                    id: o("WAWebWidFactory").createWid(t),
                    leaveTs: r,
                    leaveReason: n,
                  };
                })) != null
            ? r
            : [];
      o("WAWebWamGroupMetricCache").cacheGroupMetrics(s);
      var S =
        s.deviceSyncComplete != null && !s.deviceSyncComplete
          ? o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
          : void 0;
      return {
        participants: b,
        pastParticipants: v,
        staleType: (i = s.staleType) != null ? i : S,
        deviceCount: s.senderKey.size,
      };
    }
    async function N(e) {
      try {
        var t = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .get(String(e));
        if (!(t != null && t.participants)) return null;
        var n = t.participants.map(function (e) {
          return o("WAWebWidFactory").createWid(e);
        });
        return o("WAWebPhashUtils").phashV2(n);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "computeGroupParticipantsHash: ",
                  "",
                ])),
              e,
            )
            .sendLogs("compute-group-participants-hash-error"),
          null
        );
      }
    }
    ((l.updateGroupParticipantTableWithoutDeviceSync = g),
      (l.replaceParticipants = y),
      (l.addPastParticipants = C),
      (l.updateCommunityParticipants = S),
      (l.setDBGroupSuperAdmin = R),
      (l.updateDBParticipants = L),
      (l.AddressingModeMigrationResult = E),
      (l.migrateParticipantInfoAddressingMode = k),
      (l.markGroupParticipantStale = D),
      (l.bulkMarkGroupParticipantStale = x),
      (l.modifyGroupParticipant = $),
      (l.getGroupParticipant = P),
      (l.computeGroupParticipantsHash = N));
  },
  98,
);
