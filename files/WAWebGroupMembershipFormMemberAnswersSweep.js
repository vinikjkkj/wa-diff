__d(
  "WAWebGroupMembershipFormMemberAnswersSweep",
  [
    "WALogger",
    "WAPromiseEach",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGroupMembershipFormGating",
    "WAWebModelStorageUtils",
    "WAWebSchemaGroupMembershipFormMemberAnswers",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 10 * o("WATimeUtils").MINUTE_SECONDS,
      u = "participant",
      c = "pending-membership-approval-request",
      d = {
        pending: "member",
        "pending-undecoded": "member-undecoded",
        member: "member",
        "member-undecoded": "member-undecoded",
      },
      m = { remove: [], mark: [], promote: [], unmark: [], waiting: 0 };
    async function p() {
      var t = o(
        "WAWebSchemaGroupMembershipFormMemberAnswers",
      ).canUseGroupMembershipFormMemberAnswersTable()
        ? await o("WAWebSchemaGroupMembershipFormMemberAnswers")
            .getGroupMembershipFormMemberAnswersTable()
            .allKeys({ index: ["groupId"], returnKeyType: "keys" })
        : [];
      if (
        t.length === 0 ||
        !o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormReviewEnabled()
      )
        return o("WATimeUtils").DAY_SECONDS;
      if (!o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd())
        return s;
      var n = o("WATimeUtils").unixTime(),
        a = await o("WAPromiseEach").promiseEach(
          Array.from(new Set(t)),
          function (t) {
            return _(t, n).catch(function (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[GMF] member answers sweep failed for a group",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("gmf-member-answers-sweep-group-failed", {
                    sampling: 0.01,
                  }),
                0
              );
            });
          },
        );
      return a.some(function (e) {
        return e > 0;
      })
        ? s
        : o("WATimeUtils").DAY_SECONDS;
    }
    function _(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          [
            o("WAWebSchemaGroupMembershipFormMemberAnswers")
              .GROUP_MEMBERSHIP_FORM_MEMBER_ANSWERS_TABLE_NAME,
            u,
            c,
          ],
          async function (n) {
            var r = n[0],
              o = n[1],
              a = n[2],
              i = r,
              l = await Promise.all([
                i.equals(["groupId"], e, { shouldDecrypt: !1 }),
                o.get(e),
                a.equals(["groupId"], e, { shouldDecrypt: !1 }),
              ]),
              s = l[0],
              u = l[1],
              c = l[2],
              d = f(s, u, c, t),
              m = function (t) {
                return [t.groupId, t.memberLid];
              };
            return (
              await Promise.all(
                [i.bulkRemove(d.remove.map(m))].concat(
                  d.mark.map(function (e) {
                    return i.merge(m(e), { orphanedAt: t });
                  }),
                  d.promote.map(function (e) {
                    return i.merge(m(e), {
                      status: h(e.status),
                      orphanedAt: null,
                    });
                  }),
                  d.unmark.map(function (e) {
                    return i.merge(m(e), { orphanedAt: null });
                  }),
                ),
              ),
              d.waiting
            );
          },
          "sweepGroupMembershipFormMemberAnswers",
        );
    }
    function f(e, t, n, r) {
      var o = g(e, t, n);
      if (o == null) return m;
      var a = o.orphaned,
        i = o.promoted,
        l = function (t) {
          var e = t.orphanedAt;
          return e != null && r - e >= s;
        },
        u = new Set([].concat(a, i)),
        c = a.filter(l);
      return {
        remove: c,
        mark: a.filter(function (e) {
          return e.orphanedAt == null || e.orphanedAt > r;
        }),
        promote: i,
        unmark: e.filter(function (e) {
          return e.orphanedAt != null && !u.has(e);
        }),
        waiting: a.length - c.length,
      };
    }
    function g(e, t, n) {
      if (
        t == null ||
        t.staleType === "participant" ||
        t.participants.length === 0
      )
        return null;
      if (!y(t)) return { orphaned: e, promoted: [] };
      var r = C(
          t.participants.map(function (e) {
            return o("WAWebWidFactory").createWid(e);
          }),
        ),
        a = C(
          n.map(function (e) {
            return o("WAWebWidFactory").createWid(e.id);
          }),
        );
      return {
        orphaned: e.filter(function (e) {
          return v(e, r) && v(e, a);
        }),
        promoted: e.filter(function (e) {
          return h(e.status) !== e.status && b(e, r) && !b(e, a);
        }),
      };
    }
    function h(e) {
      var t;
      return (t = d[e]) != null ? t : e;
    }
    function y(e) {
      var t = e.admins,
        n = e.superAdmins;
      return [].concat(t, n != null ? n : []).some(function (e) {
        return o("WAWebUserUtils").isMeAccount(
          o("WAWebWidFactory").createWid(e),
        );
      });
    }
    function C(e) {
      var t = r("compactMap")(e, function (e) {
        return e.isUser() && !e.isBot() ? { lid: S(e) } : null;
      });
      return {
        lids: new Set(
          r("compactMap")(t, function (e) {
            return e.lid;
          }),
        ),
        allHaveLid: t.every(function (e) {
          return e.lid != null;
        }),
      };
    }
    function b(e, t) {
      var n = e.memberLid;
      return t.lids.has(n);
    }
    function v(e, t) {
      return !b(e, t) && t.allHaveLid;
    }
    function S(e) {
      var t = e.isLid() ? e : o("WAWebApiContact").getCurrentLid(e);
      return t != null ? o("WAWebWidToJid").userLidtoLidUserJid(t) : null;
    }
    l.sweepGroupMembershipFormMemberAnswers = p;
  },
  98,
);
