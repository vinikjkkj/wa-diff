__d(
  "WAWebDBGroupParticipantHelpers",
  [
    "WAWebApiContact",
    "WAWebApiParticipantStore",
    "WAWebDBParticipantTypes",
    "WAWebGroupType",
    "WAWebGroupUtils",
    "WAWebLeaveReasonType",
    "WAWebLidMigrationUtils",
    "WAWebPostSenderKeyExpiredMetric",
    "WAWebSenderKeyRotationGating",
    "WAWebUserUtils",
    "WAWebWamEnumExpiryReason",
    "WAWebWidFactory",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.deviceIds,
        n = e.oldDBRecord,
        r = e.participantsAdded,
        o = S(n, t),
        a = o.senderKey,
        i = o.unackedSenderKeyHolders,
        l = new Set(
          r.map(function (e) {
            var t = e.id;
            return t.toString();
          }),
        ),
        s = u(n.pastParticipants, l),
        c = [].concat(
          n.participants,
          l
            .values()
            .toArray()
            .map(function (e) {
              return e.toString();
            }),
        );
      return {
        groupId: n.groupId,
        senderKey: a,
        participants: c,
        pastParticipants: s,
        admins: n.admins,
        superAdmins: n.superAdmins,
        rotateKey: n.rotateKey,
        staleType: n.staleType,
        unackedSenderKeyHolders: i,
      };
    }
    function s(e) {
      var t = e.deviceIds,
        n = e.oldDBRecord,
        r = e.participantsAdded,
        o = S(n, t),
        a = o.senderKey,
        i = o.unackedSenderKeyHolders,
        l = new Set(),
        s = new Set();
      r.forEach(function (e) {
        var t = e.id,
          n = e.lid;
        (s.add(t.toString()), n != null && !t.isLid() && l.add(n.toString()));
      });
      var c = u(n.pastParticipants, s),
        d = [].concat(
          n.participants.filter(function (e) {
            return !l.has(e) && !s.has(e);
          }),
          s
            .values()
            .toArray()
            .map(function (e) {
              return e;
            }),
        );
      return {
        groupId: n.groupId,
        senderKey: a,
        participants: d,
        pastParticipants: c,
        admins: n.admins,
        superAdmins: n.superAdmins,
        rotateKey: n.rotateKey,
        staleType: n.staleType,
        unackedSenderKeyHolders: i,
      };
    }
    function u(e, t) {
      var n;
      return (n =
        e == null
          ? void 0
          : e.filter(function (e) {
              var n = o("WAWebWidFactory").createUserWidOrThrow(e.jid),
                r = o("WAWebApiContact").getAlternateUserWid(n),
                a = t.has(e.jid),
                i = r ? t.has(r.toString()) : !1;
              return !a && !i;
            })) != null
        ? n
        : [];
    }
    function c(e, t) {
      return {
        groupId: e.groupId,
        senderKey: e.senderKey,
        participants: e.participants,
        pastParticipants: t.map(function (e) {
          var t = e.id,
            n = e.leaveReason,
            r = e.leaveTs;
          return { jid: t.toString(), leaveTs: r, leaveReason: n };
        }),
        admins: e.admins,
        superAdmins: e.superAdmins,
        rotateKey: e.rotateKey,
        staleType: e.staleType,
        unackedSenderKeyHolders: e.unackedSenderKeyHolders,
      };
    }
    function d(e, t, n, r, a) {
      var i,
        l = new Map(e.senderKey),
        s = e.rotateKey,
        u = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled();
      (l.forEach(function (n, r) {
        var a = o("WAWebWidFactory").createWid(r),
          i = t.some(function (e) {
            var t = o("WAWebLidMigrationUtils").toCommonAddressingMode(e.id, a),
              n = t[0],
              r = t[1];
            if (n != null && r != null)
              return n.isSameAccountAndAddressingMode(r);
          });
        i &&
          ((s =
            s ||
            n ||
            (u &&
              o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(e, r))),
          l.delete(r));
      }),
        s &&
          l.forEach(function (e, t) {
            l.set(t, !1);
          }));
      var c = _(t, e.pastParticipants, n, r);
      !e.rotateKey &&
        s &&
        o("WAWebPostSenderKeyExpiredMetric").postSenderKeyExpiredMetric({
          chatId: e.groupId,
          deviceCount: e.senderKey.size,
          expiryReason: o("WAWebWamEnumExpiryReason").EXPIRY_REASON.USER_LEAVE,
        });
      var d = new Set(
          t.map(function (e) {
            var t = e.id;
            return String(t);
          }),
        ),
        m = e.admins.filter(function (e) {
          return !d.has(e);
        }),
        p =
          (i = e.superAdmins) == null
            ? void 0
            : i.filter(function (e) {
                return !d.has(e);
              }),
        f = e.participants.filter(function (e) {
          return !d.has(e);
        });
      return {
        groupId: e.groupId,
        senderKey: l,
        participants: f,
        pastParticipants: c,
        admins: m,
        superAdmins: p,
        rotateKey: s,
        staleType: e.staleType,
        unackedSenderKeyHolders: e.unackedSenderKeyHolders,
      };
    }
    function m(e, t, n, a, i) {
      var l,
        s = new Map(e.senderKey),
        u = e.rotateKey,
        c = !1,
        d = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled(),
        m = r("compactMap")(t, function (e) {
          return e.id.isLid() ? e.id : e.lid;
        });
      s.forEach(function (n, r) {
        var a = o("WAWebWidFactory").createWid(r);
        if (
          a.isLid() &&
          i !== o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE
        ) {
          var l = m.some(function (e) {
            return e.isSameAccountAndAddressingMode(a);
          });
          l &&
            ((u =
              u ||
              (d &&
                (n ||
                  o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(
                    e,
                    r,
                  )))),
            s.delete(r));
          return;
        }
        if (
          !a.isLid() &&
          i === o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE
        ) {
          ((c = c || n), s.delete(r));
          return;
        }
        var p = t.some(function (e) {
          return e.id.user === a.user && e.id.server === a.server;
        });
        p &&
          ((u =
            u ||
            n ||
            (d &&
              o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(e, r))),
          s.delete(r));
      });
      var f = _(t, e.pastParticipants, n, a),
        g = new Set(
          t.map(function (e) {
            var t = e.id;
            return String(t);
          }),
        ),
        h = e.admins.filter(function (e) {
          return !g.has(e);
        }),
        y =
          (l = e.superAdmins) == null
            ? void 0
            : l.filter(function (e) {
                return !g.has(e);
              }),
        C =
          d &&
          (i === o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE ||
            !o("WAWebGroupUtils").amIGroupAdmin(h)),
        b = p(e, C ? u || c : u, C);
      ((u = b.rotateKey),
        u &&
          s.forEach(function (e, t) {
            var n = o("WAWebWidFactory").createWid(t);
            n.isLid() || s.set(t, !1);
          }),
        !e.rotateKey &&
          u &&
          o("WAWebPostSenderKeyExpiredMetric").postSenderKeyExpiredMetric({
            chatId: e.groupId,
            deviceCount: e.senderKey.size,
            expiryReason: o("WAWebWamEnumExpiryReason").EXPIRY_REASON
              .USER_LEAVE,
          }));
      var v = e.participants;
      if (i === o("WAWebGroupType").REMOVE_REASON.DEFAULT_SUBGROUP_DEMOTE) {
        var S = t.reduce(function (e, t) {
          var n = t.id,
            r = t.lid;
          return r == null || n.isLid() ? e : e.set(n.toString(), r.toString());
        }, new Map());
        v = v.map(function (e) {
          var t;
          return (t = S.get(e)) != null ? t : e;
        });
      } else
        v = v.filter(function (e) {
          return !g.has(e);
        });
      return babelHelpers.extends(
        {
          groupId: e.groupId,
          senderKey: s,
          participants: v,
          pastParticipants: f,
          admins: h,
          superAdmins: y,
          rotateKey: u,
          staleType: e.staleType,
        },
        b.holders,
      );
    }
    function p(e, t, n) {
      var r = e.unackedSenderKeyHolders;
      return n && t
        ? { rotateKey: !1, holders: {} }
        : {
            rotateKey: t,
            holders: r == null ? {} : { unackedSenderKeyHolders: r },
          };
    }
    function _(e, t, n, r) {
      var a = new Set(
          e.map(function (e) {
            var t = e.id;
            return String(t);
          }),
        ),
        i = e.map(function (e) {
          return {
            jid: e.id.toString(),
            leaveTs: n,
            leaveReason: e.id.equals(r)
              ? o("WAWebLeaveReasonType").LeaveReason.Left
              : o("WAWebLeaveReasonType").LeaveReason.Removed,
          };
        });
      return (
        t == null ||
          t.forEach(function (e) {
            var t = o("WAWebWidFactory").createUserWidOrThrow(e.jid),
              n = o("WAWebApiContact").getAlternateUserWid(t),
              r = a.has(e.jid),
              l = n ? a.has(n == null ? void 0 : n.toString()) : !1;
            (!r && !l && i.push(e),
              r || a.add(e.jid),
              n && !l && a.add(n.toString()));
          }),
        i
      );
    }
    function f(e, t, n, r) {
      var a = e.admins,
        i = t.map(function (e) {
          var t = e.id;
          return String(t);
        });
      if (r === o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.DEMOTE)
        a = e.admins.filter(function (e) {
          return !i.includes(e);
        });
      else if (
        r === o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.PROMOTE
      ) {
        var l = new Set(e.admins);
        (i.forEach(function (e) {
          return l.add(e);
        }),
          (a = Array.from(l)));
      }
      return {
        groupId: e.groupId,
        senderKey: e.senderKey,
        participants: e.participants,
        pastParticipants: e.pastParticipants,
        admins: a,
        superAdmins: e.superAdmins,
        rotateKey: e.rotateKey,
        staleType: e.staleType,
        unackedSenderKeyHolders: e.unackedSenderKeyHolders,
      };
    }
    function g(e, t, n, r) {
      var a = e.admins,
        i = t.map(function (e) {
          var t = e.id;
          return String(t);
        }),
        l = S(e, n != null ? n : []),
        s = l.senderKey,
        u = l.unackedSenderKeyHolders,
        c = e.participants;
      if (r === o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.DEMOTE) {
        a = e.admins.filter(function (e) {
          return !i.includes(e);
        });
        var d = o("WAWebGroupUtils").amIGroupAdmin(a);
        if (!d) {
          var m = t.reduce(function (e, t) {
            var n = t.id,
              r = t.lid;
            return r == null || n.isLid()
              ? e
              : e.set(n.toString(), r.toString());
          }, new Map());
          c = c.map(function (e) {
            var t;
            return (t = m.get(e)) != null ? t : e;
          });
        }
      } else if (
        r === o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.PROMOTE
      ) {
        var p = t.reduce(function (e, t) {
          var n = t.id,
            r = t.lid;
          return r == null || n.isLid() ? e : e.set(r.toString(), n.toString());
        }, new Map());
        ((a = e.admins.concat(i)),
          (c = c.map(function (e) {
            var t;
            return (t = p.get(e)) != null ? t : e;
          })));
      }
      return {
        groupId: e.groupId,
        senderKey: s,
        participants: c,
        pastParticipants: e.pastParticipants,
        admins: a,
        superAdmins: e.superAdmins,
        rotateKey: e.rotateKey,
        staleType: e.staleType,
        unackedSenderKeyHolders: u,
      };
    }
    function h(e) {
      var t = e.action,
        n = e.oldDBRecord,
        r = e.participants,
        a = n.admins,
        i = n.participants,
        l = r.map(function (e) {
          var t = e.id;
          return String(t);
        });
      if (
        t ===
        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.LINKED_GROUP_DEMOTE
      )
        ((a = n.admins.filter(function (e) {
          return !l.includes(e);
        })),
          (i = a));
      else if (
        t ===
        o("WAWebDBParticipantTypes").PARTICIPANT_OPERATION.LINKED_GROUP_PROMOTE
      ) {
        var s = l.filter(function (e) {
          return !n.admins.includes(e);
        });
        ((a = n.admins.concat(s)), (i = a));
      }
      return {
        groupId: n.groupId,
        senderKey: n.senderKey,
        participants: i,
        pastParticipants: n.pastParticipants,
        admins: a,
        superAdmins: n.superAdmins,
        rotateKey: n.rotateKey,
        staleType: n.staleType,
        unackedSenderKeyHolders: n.unackedSenderKeyHolders,
      };
    }
    function y(e, t) {
      var n,
        r = t.participants,
        a = r === void 0 ? [] : r,
        i = t.pastParticipants,
        l = i === void 0 ? [] : i,
        s = t.admins,
        u = s === void 0 ? [] : s,
        c = t.deviceIds,
        d = c === void 0 ? [] : c,
        m = new Map();
      return (
        d.forEach(function (e) {
          if (!o("WAWebUserUtils").isMeDevice(e) && !e.isHosted()) {
            var t = String(e);
            m.has(t) || m.set(t, !1);
          }
        }),
        {
          groupId: e,
          senderKey: m,
          participants: a.map(function (e) {
            var t = e.id;
            return String(t);
          }),
          pastParticipants: l.map(function (e) {
            var t = e.id,
              n = e.leaveReason,
              r = e.leaveTs;
            return { jid: t.toString(), leaveTs: r, leaveReason: n };
          }),
          admins: u.map(String),
          superAdmins: (n = t.superAdmins) == null ? void 0 : n.map(String),
          rotateKey: !1,
          staleType:
            a.length === 0
              ? o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
              : void 0,
        }
      );
    }
    function C(e, t) {
      var n = t.admins,
        r = t.deviceIds,
        a = t.participants,
        i = t.superAdmins,
        l = e.rotateKey,
        s = e.senderKey,
        u = new Map();
      if (
        (r.forEach(function (e) {
          if (!o("WAWebUserUtils").isMeDevice(e) && !e.isHosted()) {
            var t = String(e),
              n = s == null ? void 0 : s.get(t);
            n == null ? u.set(t, !1) : (u.set(t, n), s == null || s.delete(t));
          }
        }),
        s != null)
      ) {
        var c = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled();
        for (var d of s.entries()) {
          var m = d[0],
            p = d[1];
          l =
            l ||
            p ||
            (c && o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(e, m));
        }
      }
      return {
        groupId: e.groupId,
        senderKey: u,
        participants: a.map(function (e) {
          var t = e.id;
          return String(t);
        }),
        pastParticipants: e.pastParticipants,
        admins: n.map(String),
        superAdmins: i == null ? void 0 : i.map(String),
        rotateKey: l,
        unackedSenderKeyHolders: e.unackedSenderKeyHolders,
      };
    }
    function b(e, t) {
      var n = t.admins,
        r = t.deviceIds,
        a = t.participants,
        i = t.superAdmins,
        l = e.rotateKey,
        s = e.senderKey,
        u = new Map();
      if (
        (r.forEach(function (e) {
          if (!o("WAWebUserUtils").isMeDevice(e) && !e.isHosted()) {
            var t = String(e),
              n = s == null ? void 0 : s.get(t);
            n == null ? u.set(t, !1) : (u.set(t, n), s == null || s.delete(t));
          }
        }),
        s != null)
      ) {
        var c = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled();
        for (var d of s.entries()) {
          var m = d[0],
            _ = d[1];
          if (
            (_ && !o("WAWebWidFactory").createWid(m).isLid()) ||
            (c &&
              (_ ||
                o("WAWebApiParticipantStore").isUnackedSenderKeyHolder(e, m)))
          ) {
            l = !0;
            break;
          }
        }
      }
      var f = p(
        e,
        l,
        o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyStaleHolderRotationEnabled() &&
          !o("WAWebGroupUtils").amIGroupAdmin(n),
      );
      return babelHelpers.extends(
        {
          groupId: e.groupId,
          senderKey: u,
          participants: a.map(function (e) {
            var t = e.id;
            return String(t);
          }),
          pastParticipants: e.pastParticipants,
          admins: n.map(String),
          superAdmins: i == null ? void 0 : i.map(String),
          rotateKey: f.rotateKey,
        },
        f.holders,
      );
    }
    function v(e, t, n) {
      var r,
        a = String(t),
        i = String(n),
        l = new Map(e.senderKey),
        s = e.participants
          .filter(function (e) {
            return e !== a;
          })
          .concat(i);
      (Array.from(l.keys()).forEach(function (e) {
        var n = o("WAWebWidFactory").createWid(e).user;
        t.user === n ? l.delete(e) : l.set(e, !1);
      }),
        l.set(i, !1));
      var u = e.admins.map(function (e) {
          return e === a ? i : e;
        }),
        c =
          (r = e.superAdmins) == null
            ? void 0
            : r.map(function (e) {
                return e === a ? i : e;
              });
      return babelHelpers.extends({}, e, {
        participants: s,
        senderKey: l,
        admins: u,
        superAdmins: c,
        rotateKey: !0,
      });
    }
    function S(e, t) {
      var n = new Map(e.senderKey),
        r = [];
      return (
        t.forEach(function (e) {
          if (!(o("WAWebUserUtils").isMeDevice(e) || e.isHosted())) {
            var t = String(e);
            (n.get(t) === !0 && r.push(t), n.set(t, !1));
          }
        }),
        {
          senderKey: n,
          unackedSenderKeyHolders: o(
            "WAWebApiParticipantStore",
          ).addUnackedSenderKeyHolders(e, r),
        }
      );
    }
    ((l.addParticipantInfo = e),
      (l.addParticipantInfoCAG = s),
      (l.addPastParticipantInfo = c),
      (l.removeParticipantInfo = d),
      (l.removeParticipantInfoCAG = m),
      (l.changeParticipantAdminInfo = f),
      (l.changeParticipantAdminInfoCAG = g),
      (l.changeCommunityParticipantAdminInfo = h),
      (l.createParticipantInfo = y),
      (l.replaceParticipantInfo = C),
      (l.replaceParticipantInfoCAG = b),
      (l.modifyParticipantInfo = v));
  },
  98,
);
