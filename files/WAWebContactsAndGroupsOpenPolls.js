__d(
  "WAWebContactsAndGroupsOpenPolls",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WAWebContactsAndGroupsDBGroupPolls",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebContactsAndGroupsPollGroups",
    "WAWebContactsAndGroupsSession",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebEventEmitter",
    "WAWebPonyfillsIdleCallback",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = 4,
      d = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      m = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      p = new (r("WAWebEventEmitter"))();
    function _() {
      var e, t;
      return (e = (t = d.get()) == null ? void 0 : t.groupPolls) != null
        ? e
        : null;
    }
    function f(t, n) {
      var a,
        i,
        l = o(
          "WAWebContactsAndGroupsLastSeen",
        ).getContactsAndGroupsLastSeenBeforeThisVisit();
      if (
        !(
          ((a = d.get()) == null ? void 0 : a.lastSeen) === l ||
          ((i = m.get()) == null ? void 0 : i.lastSeen) === l
        )
      ) {
        var s = { lastSeen: l };
        (m.set(s),
          o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
            b(t, n - o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS)
              .then(function (e) {
                m.get() === s &&
                  (m.set(null),
                  d.set({ groupPolls: e, lastSeen: l }),
                  p.trigger("change"));
              })
              .catch(function (t) {
                (m.get() === s && m.set(null),
                  o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "requestGroupPolls: loading the open polls failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t)));
              });
          }));
      }
    }
    function g(e, t, n) {
      return e
        .flatMap(function (e) {
          var r = e.chat,
            a = e.polls;
          return a
            .map(function (e) {
              return { openPoll: h(r, e, n), poll: e };
            })
            .filter(function (e) {
              var n = e.openPoll,
                r = e.poll;
              return y(n, t) && (n.isMine || !r.iVoted);
            })
            .map(function (e) {
              var t = e.openPoll,
                n = e.poll;
              return babelHelpers.extends({}, t, {
                results: o("WAWebContactsAndGroupsPollGroups").toPollResults(
                  r,
                  n,
                ),
              });
            });
        })
        .sort(C);
    }
    function h(e, t, n) {
      return {
        chat: e,
        endTime: n && t.endTimeMs != null ? t.endTimeMs / u : null,
        isMine: t.msgKey.fromMe,
        msgKey: t.msgKey,
        question: t.question,
        t: t.t,
      };
    }
    function y(e, t) {
      return (
        o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(e.t, t) &&
        (e.endTime == null || e.endTime > t)
      );
    }
    function C(e, t) {
      return e.isMine !== t.isMine
        ? e.isMine
          ? -1
          : 1
        : e.endTime != null && t.endTime != null && e.endTime !== t.endTime
          ? e.endTime - t.endTime
          : (e.endTime == null) != (t.endTime == null)
            ? e.endTime != null
              ? -1
              : 1
            : t.t - e.t;
    }
    async function b(e, t) {
      var n = await o("WAConcurrentIterate").concurrentIterate(
        e.length,
        async function (n) {
          return {
            chat: e[n],
            polls: await o("WAWebContactsAndGroupsDBGroupPolls")
              .getGroupPollsSince(e[n].id, t)
              .catch(function (e) {
                return (
                  o("WALogger")
                    .WARN(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "loadGroupPolls: reading the polls of a group failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e)),
                  []
                );
              }),
          };
        },
        c,
      );
      return n.filter(function (e) {
        var t = e.polls;
        return t.length > 0;
      });
    }
    ((l.groupPollsChanges = p),
      (l.getCachedGroupPolls = _),
      (l.requestGroupPolls = f),
      (l.getOpenPolls = g));
  },
  98,
);
