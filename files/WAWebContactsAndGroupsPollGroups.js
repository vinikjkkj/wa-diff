__d(
  "WAWebContactsAndGroupsPollGroups",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebCanUseGroupFromGroup",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebContactsAndGroupsDBGroupPolls",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsSession",
    "WAWebContactsAndGroupsSuggestionDismissals",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebEventEmitter",
    "WAWebFrontendChatGetters",
    "WAWebGroupGatingUtils",
    "WAWebPonyfillsIdleCallback",
    "WAWebUserUtils",
    "WAWebWamEnumGroupCreateEntryPoint",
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
    function S(e, t) {
      return v(e) + "_" + t;
    }
    function R(e, t) {
      return o(
        "WAWebContactsAndGroupsSuggestionDismissals",
      ).isAttentionItemDismissed("pollGroup", v(e.msgKey), t)
        ? []
        : e.options
            .flatMap(function (n, r) {
              var a = n.name,
                i = n.voters;
              if (
                a.trim() === "" ||
                o(
                  "WAWebContactsAndGroupsSuggestionDismissals",
                ).isAttentionItemDismissed("pollGroup", S(e.msgKey, r), t)
              )
                return [];
              var l = T(e.chat, i);
              return l == null ? [] : [{ index: r, name: a, voters: l }];
            })
            .sort(function (e, t) {
              return t.voters.length - e.voters.length;
            });
    }
    function L(t) {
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
              $(e)
            );
          });
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          B(u, s)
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
                W());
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
                W());
            });
        });
      }
    }
    function E(e) {
      !e.fromMe ||
        !e.remote.isGroup() ||
        (y.set(new Map(y.get()).set(v(e), e)), W());
    }
    function k(e) {
      return r("compactMap")(e, function (e) {
        var t = o("WAWebChatCollection").ChatCollection.get(e.msgKey.remote);
        return t != null && $(t) ? I(t, e) : null;
      }).sort(function (e, t) {
        return t.t - e.t;
      });
    }
    function I(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null) return null;
      var a = N(t.votes)
        .filter(function (e) {
          return (
            e.selectedOptionLocalIds.length > 0 &&
            (o("WAWebUserUtils").isMeAccount(e.sender) || A(r, e.sender))
          );
        })
        .sort(M);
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
    function T(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null || !P(e)) return null;
      var a = new Set();
      return (
        t.forEach(function (e) {
          var t = w(r, e);
          t != null && a.add(t);
        }),
        D(a.size, r.filter(F).length)
          ? Array.from(a, function (e) {
              var t = e.id;
              return o("WAWebContactCollection").ContactCollection.gadd(t);
            })
          : null
      );
    }
    function D(e, t) {
      return e >= d && e < t;
    }
    function x(e, t) {
      var n = t.dismissalId,
        r = t.question,
        a = t.voters;
      e(a, {
        entryPoint: o("WAWebWamEnumGroupCreateEntryPoint")
          .GROUP_CREATE_ENTRY_POINT.POLLS,
        logItemCount: a.length,
        onCreated: function () {
          return o(
            "WAWebContactsAndGroupsSuggestionDismissals",
          ).dismissAttentionItem("pollGroup", n, o("WATimeUtils").unixTime());
        },
        subject: H(r),
      });
    }
    function $(e) {
      var t;
      return (
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    function P(e) {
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
    function N(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = O(e.sender),
            r = t.get(n);
          (r == null || e.senderTimestampMs > r.senderTimestampMs) &&
            t.set(n, e);
        }),
        Array.from(t.values())
      );
    }
    function M(e, t) {
      return o("WAWebUserUtils").isMeAccount(e.sender) !==
        o("WAWebUserUtils").isMeAccount(t.sender)
        ? o("WAWebUserUtils").isMeAccount(e.sender)
          ? -1
          : 1
        : t.senderTimestampMs - e.senderTimestampMs;
    }
    function w(e, t) {
      var n,
        r = o("WAWebApiContact").getAlternateUserWid(t),
        a = (n = e.get(t)) != null ? n : r != null ? e.get(r) : null;
      return a != null && F(a) ? a : null;
    }
    function A(e, t) {
      var n = o("WAWebApiContact").getAlternateUserWid(t);
      return e.get(t) != null || (n != null && e.get(n) != null);
    }
    function F(e) {
      var t = e.id;
      return !o("WAWebUserUtils").isMeAccount(t) && !t.isBot();
    }
    function O(e) {
      var t = e.isLid() ? e : o("WAWebApiContact").getAlternateUserWid(e);
      return (t != null ? t : e).toString();
    }
    async function B(e, t) {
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
    function W() {
      f.get() ||
        _.get() != null ||
        p.get() == null ||
        y.get().size === 0 ||
        (f.set(!0),
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          q().finally(function () {
            (f.set(!1), W());
          });
        }));
    }
    async function q() {
      if (p.get() != null) {
        var e = U(),
          t = Array.from(y.get().values());
        y.set(h);
        var n = await Promise.all(t.map(V)),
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
    function U() {
      var e,
        t = (e = g.get()) != null ? e : {};
      return (g.set(t), t);
    }
    function V(e) {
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
    function H(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    ((l.myGroupPollsChanges = C),
      (l.getMyGroupPollsVisit = b),
      (l.getPollGroupKey = v),
      (l.getPollGroupChoiceKey = S),
      (l.getPollGroupChoices = R),
      (l.requestMyGroupPolls = L),
      (l.refreshMyGroupPoll = E),
      (l.getPollResults = k),
      (l.toPollResults = I),
      (l.getGroupFromPollVoters = T),
      (l.hasEnoughVotersForGroup = D),
      (l.startGroupFromPoll = x));
  },
  98,
);
