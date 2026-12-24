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
    "WAWebPollMemberCount",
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
      f = c.createContactsAndGroupsSessionValue(null),
      g = c.createContactsAndGroupsSessionValue(!1),
      h = c.createContactsAndGroupsSessionValue(null),
      y = new Map(),
      C = c.createContactsAndGroupsSessionValue(y),
      b = new (r("WAWebEventEmitter"))();
    function v() {
      return p.get();
    }
    function S(e) {
      return f.get() === e;
    }
    function R(e) {
      return e.remote.toString() + "_" + e.id;
    }
    function L(e, t) {
      return R(e) + "_" + t;
    }
    function E(e, t) {
      return o(
        "WAWebContactsAndGroupsSuggestionDismissals",
      ).isAttentionItemDismissed("pollGroup", R(e.msgKey), t)
        ? []
        : e.options
            .flatMap(function (n, r) {
              var a = n.name,
                i = n.voters;
              if (
                a.trim() === "" ||
                o(
                  "WAWebContactsAndGroupsSuggestionDismissals",
                ).isAttentionItemDismissed("pollGroup", L(e.msgKey, r), t)
              )
                return [];
              var l = x(e.chat, i);
              return l == null ? [] : [{ index: r, name: a, voters: l }];
            })
            .sort(function (e, t) {
              return t.voters.length - e.voters.length;
            });
    }
    function k(t) {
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
        var s =
            t -
            o("WAWebContactsAndGroupsThisWeek").getActivityWindowInSeconds(),
          u = o("WAWebChatCollection").ChatCollection.filter(function (e) {
            return (
              o("WAWebContactsAndGroupsThisWeek").happenedInActivityWindow(
                e.t,
                t,
              ) && N(e)
            );
          });
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          q(u, s)
            .then(function (e) {
              _.get() === l &&
                (_.set(null),
                p.set({
                  lastSeen: i,
                  polls: new Map(
                    e.map(function (e) {
                      return [R(e.msgKey), e];
                    }),
                  ),
                  since: s,
                }),
                b.trigger("change"),
                U());
            })
            .catch(function (t) {
              (_.get() === l && (_.set(null), f.set(i), b.trigger("change")),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "requestMyGroupPolls: loading my group polls failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                U());
            });
        });
      }
    }
    function I(e) {
      !e.fromMe ||
        !e.remote.isGroup() ||
        (C.set(new Map(C.get()).set(R(e), e)), U());
    }
    function T(e) {
      return r("compactMap")(e, function (e) {
        var t = o("WAWebChatCollection").ChatCollection.get(e.msgKey.remote);
        return t != null && N(t) ? D(t, e) : null;
      }).sort(function (e, t) {
        return t.t - e.t;
      });
    }
    function D(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null) return null;
      var a = w(t.votes)
        .filter(function (e) {
          return (
            e.selectedOptionLocalIds.length > 0 &&
            (o("WAWebUserUtils").isMeAccount(e.sender) || O(r, e.sender))
          );
        })
        .sort(A);
      return {
        chat: e,
        memberCount: o("WAWebPollMemberCount").getPollMemberCount(r),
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
    function x(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null || !M(e)) return null;
      var a = new Set();
      return (
        t.forEach(function (e) {
          var t = F(r, e);
          t != null && a.add(t);
        }),
        $(a.size, r.filter(B).length)
          ? Array.from(a, function (e) {
              var t = e.id;
              return o("WAWebContactCollection").ContactCollection.gadd(t);
            })
          : null
      );
    }
    function $(e, t) {
      return e >= d && e < t;
    }
    function P(e, t) {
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
        subject: z(r),
      });
    }
    function N(e) {
      var t;
      return (
        o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
        ((t = e.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0
      );
    }
    function M(e) {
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
    function w(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = W(e.sender),
            r = t.get(n);
          (r == null || e.senderTimestampMs > r.senderTimestampMs) &&
            t.set(n, e);
        }),
        Array.from(t.values())
      );
    }
    function A(e, t) {
      return o("WAWebUserUtils").isMeAccount(e.sender) !==
        o("WAWebUserUtils").isMeAccount(t.sender)
        ? o("WAWebUserUtils").isMeAccount(e.sender)
          ? -1
          : 1
        : t.senderTimestampMs - e.senderTimestampMs;
    }
    function F(e, t) {
      var n,
        r = o("WAWebApiContact").getAlternateUserWid(t),
        a = (n = e.get(t)) != null ? n : r != null ? e.get(r) : null;
      return a != null && B(a) ? a : null;
    }
    function O(e, t) {
      var n = o("WAWebApiContact").getAlternateUserWid(t);
      return e.get(t) != null || (n != null && e.get(n) != null);
    }
    function B(e) {
      var t = e.id;
      return !o("WAWebUserUtils").isMeAccount(t) && !t.isBot();
    }
    function W(e) {
      var t = e.isLid() ? e : o("WAWebApiContact").getAlternateUserWid(e);
      return (t != null ? t : e).toString();
    }
    async function q(e, t) {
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
    function U() {
      g.get() ||
        _.get() != null ||
        p.get() == null ||
        C.get().size === 0 ||
        (g.set(!0),
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          V().finally(function () {
            (g.set(!1), U());
          });
        }));
    }
    async function V() {
      if (p.get() != null) {
        var e = H(),
          t = Array.from(C.get().values());
        C.set(y);
        var n = await Promise.all(t.map(G)),
          r = p.get();
        if (!(r == null || h.get() !== e)) {
          var o = new Map(r.polls);
          (t.forEach(function (e, t) {
            var a = n[t];
            if (a != null) {
              var i = a.poll;
              i != null && i.t >= r.since ? o.set(R(e), i) : o.delete(R(e));
            }
          }),
            p.set(babelHelpers.extends({}, r, { polls: o })),
            b.trigger("change"));
        }
      }
    }
    function H() {
      var e,
        t = (e = h.get()) != null ? e : {};
      return (h.set(t), t);
    }
    function G(e) {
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
    function z(e) {
      var t = o("WAWebGroupGatingUtils").getGroupMaxSubject(),
        n = "";
      for (var r of Array.from(e.trim())) {
        if (n.length + r.length > t) break;
        n += r;
      }
      return n;
    }
    ((l.myGroupPollsChanges = b),
      (l.getMyGroupPollsVisit = v),
      (l.hasMyGroupPollsFailed = S),
      (l.getPollGroupKey = R),
      (l.getPollGroupChoiceKey = L),
      (l.getPollGroupChoices = E),
      (l.requestMyGroupPolls = k),
      (l.refreshMyGroupPoll = I),
      (l.getPollResults = T),
      (l.toPollResults = D),
      (l.getGroupFromPollVoters = x),
      (l.hasEnoughVotersForGroup = $),
      (l.startGroupFromPoll = P));
  },
  98,
);
