__d(
  "WAWebContactsAndGroupsPollGroups",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebApiContact",
    "WAWebCanUseGroupFromGroup",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsDBGroupPolls",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsSession",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebEventEmitter",
    "WAWebFrontendChatGetters",
    "WAWebPonyfillsIdleCallback",
    "WAWebUserUtils",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 2,
      m = 4,
      p = (c = o(
        "WAWebContactsAndGroupsSession",
      )).createContactsAndGroupsSessionValue(null),
      _ = c.createContactsAndGroupsSessionValue(null),
      f = c.createContactsAndGroupsSessionValue(!1),
      g = c.createContactsAndGroupsSessionValue(null),
      h = new Map(),
      y = c.createContactsAndGroupsSessionValue(h),
      C = new (r("WAWebEventEmitter"))();
    function b() {
      return p.get();
    }
    function v(e) {
      return e.remote.toString() + "_" + e.id;
    }
    function S(t) {
      var n,
        a,
        i = o(
          "WAWebContactsAndGroupsLastSeen",
        ).getContactsAndGroupsLastSeenBeforeThisVisit();
      if (
        !(
          ((n = p.get()) == null ? void 0 : n.lastSeen) === i ||
          ((a = _.get()) == null ? void 0 : a.lastSeen) === i
        )
      ) {
        var l = { lastSeen: i };
        _.set(l);
        var s = t - o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS,
          u = o("WAWebChatCollection").ChatCollection.filter(function (e) {
            return (
              o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(e.t, t) &&
              I(e)
            );
          });
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          F(u, s)
            .then(function (e) {
              _.get() === l &&
                (_.set(null),
                p.set({
                  lastSeen: i,
                  polls: new Map(
                    e.map(function (e) {
                      return [v(e.msgKey), e];
                    }),
                  ),
                  since: s,
                }),
                C.trigger("change"),
                O());
            })
            .catch(function (t) {
              (_.get() === l && _.set(null),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "requestMyGroupPolls: loading my group polls failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                O());
            });
        });
      }
    }
    function R(e) {
      !e.fromMe ||
        !e.remote.isGroup() ||
        (y.set(new Map(y.get()).set(v(e), e)), O());
    }
    function L(e) {
      return r("compactMap")(e, function (e) {
        var t = o("WAWebChatCollection").ChatCollection.get(e.msgKey.remote);
        return t != null ? D(t, e) : null;
      }).sort(function (e, t) {
        return t.t - e.t;
      });
    }
    function E(e) {
      return r("compactMap")(e, function (e) {
        var t = o("WAWebChatCollection").ChatCollection.get(e.msgKey.remote);
        return t != null && I(t) ? k(t, e) : null;
      }).sort(function (e, t) {
        return t.t - e.t;
      });
    }
    function k(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null) return null;
      var a = x(t.votes)
        .filter(function (e) {
          return (
            e.selectedOptionLocalIds.length > 0 &&
            (o("WAWebUserUtils").isMeAccount(e.sender) || M(r, e.sender))
          );
        })
        .sort($);
      return {
        chat: e,
        memberCount: r.length,
        msgKey: t.msgKey,
        options: t.options.map(function (e) {
          var n = a.filter(function (t) {
            return t.selectedOptionLocalIds.includes(e.localId);
          });
          return {
            isMyVote: n.some(function (e) {
              return o("WAWebUserUtils").isMeAccount(e.sender);
            }),
            name: e.name,
            voteCount: n.length,
            voters: t.hideVoterNames
              ? []
              : n.map(function (e) {
                  var t = e.sender;
                  return t;
                }),
          };
        }),
        question: t.question,
        t: t.t,
        voterCount: a.length,
      };
    }
    function I(e) {
      var t;
      return (
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    function T(e) {
      var t,
        n = (t = e.groupMetadata) == null ? void 0 : t.participants;
      return (
        n != null &&
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
        n.iAmMember() &&
        r("WAWebCanUseGroupFromGroup")(n.length, n.iAmAdmin())
      );
    }
    function D(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null || t.hideVoterNames || !T(e)) return null;
      var a = x(t.votes),
        i = P(t.options, a);
      if (i == null || i.name.trim() === "") return null;
      var l = new Set();
      return (
        a.forEach(function (e) {
          var t = e.selectedOptionLocalIds.includes(i.localId)
            ? N(r, e.sender)
            : null;
          t != null && l.add(t);
        }),
        l.size < d || l.size >= r.filter(w).length
          ? null
          : {
              chat: e,
              msgKey: t.msgKey,
              optionName: i.name,
              question: t.question,
              t: t.t,
              voters: Array.from(l, function (e) {
                var t = e.id;
                return o("WAWebContactCollection").ContactCollection.gadd(t);
              }),
            }
      );
    }
    function x(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = A(e.sender),
            r = t.get(n);
          (r == null || e.senderTimestampMs > r.senderTimestampMs) &&
            t.set(n, e);
        }),
        Array.from(t.values())
      );
    }
    function $(e, t) {
      return o("WAWebUserUtils").isMeAccount(e.sender) !==
        o("WAWebUserUtils").isMeAccount(t.sender)
        ? o("WAWebUserUtils").isMeAccount(e.sender)
          ? -1
          : 1
        : t.senderTimestampMs - e.senderTimestampMs;
    }
    function P(e, t) {
      var n = null,
        r = 0;
      return (
        e.forEach(function (e) {
          var o = t.filter(function (t) {
            return t.selectedOptionLocalIds.includes(e.localId);
          }).length;
          o > r && ((n = e), (r = o));
        }),
        n
      );
    }
    function N(e, t) {
      var n,
        r = o("WAWebApiContact").getAlternateUserWid(t),
        a = (n = e.get(t)) != null ? n : r != null ? e.get(r) : null;
      return a != null && w(a) ? a : null;
    }
    function M(e, t) {
      var n = o("WAWebApiContact").getAlternateUserWid(t);
      return e.get(t) != null || (n != null && e.get(n) != null);
    }
    function w(e) {
      var t = e.id;
      return !o("WAWebUserUtils").isMeAccount(t) && !t.isBot();
    }
    function A(e) {
      var t = e.isLid() ? e : o("WAWebApiContact").getAlternateUserWid(e);
      return (t != null ? t : e).toString();
    }
    async function F(e, t) {
      var n = await o("WAConcurrentIterate").concurrentIterate(
        e.length,
        function (n) {
          return o("WAWebContactsAndGroupsDBGroupPolls")
            .getMyGroupPollsSince(e[n].id, t)
            .catch(function (e) {
              return (
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "loadMyGroupPolls: reading the polls of a group failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                []
              );
            });
        },
        m,
      );
      return n.flat();
    }
    function O() {
      f.get() ||
        _.get() != null ||
        p.get() == null ||
        y.get().size === 0 ||
        (f.set(!0),
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          B().finally(function () {
            (f.set(!1), O());
          });
        }));
    }
    async function B() {
      if (p.get() != null) {
        var e = W(),
          t = Array.from(y.get().values());
        y.set(h);
        var n = await Promise.all(t.map(q)),
          r = p.get();
        if (!(r == null || g.get() !== e)) {
          var o = new Map(r.polls);
          (t.forEach(function (e, t) {
            var a = n[t];
            if (a != null) {
              var i = a.poll;
              i != null && i.t >= r.since ? o.set(v(e), i) : o.delete(v(e));
            }
          }),
            p.set(babelHelpers.extends({}, r, { polls: o })),
            C.trigger("change"));
        }
      }
    }
    function W() {
      var e,
        t = (e = g.get()) != null ? e : {};
      return (g.set(t), t);
    }
    function q(e) {
      return o("WAWebContactsAndGroupsDBGroupPolls")
        .getMyGroupPoll(e)
        .then(
          function (e) {
            return { poll: e };
          },
          function (e) {
            return (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "refreshPendingPolls: reading a group poll failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              null
            );
          },
        );
    }
    ((l.myGroupPollsChanges = C),
      (l.getMyGroupPollsVisit = b),
      (l.getPollGroupKey = v),
      (l.requestMyGroupPolls = S),
      (l.refreshMyGroupPoll = R),
      (l.getPollGroups = L),
      (l.getPollResults = E),
      (l.toPollResults = k));
  },
  98,
);
