__d(
  "WAWebNewsletterRedeliveredQuiz",
  ["WAWebDBMsgUtils", "WAWebMsgType", "WAWebPollCreationUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      if (
        e.kind !== o("WAWebMsgType").MsgKind.PollCreation ||
        e.pollOptions == null
      )
        return e;
      var t = await o("WAWebDBMsgUtils").getMsgByMsgKey(e.id);
      if (t == null || t.type !== o("WAWebMsgType").MSG_TYPE.POLL_CREATION)
        return e;
      var n = s(e, t);
      return n == null ? e : babelHelpers.extends({}, e, n);
    }
    function s(e, t) {
      var n,
        r,
        a = t.pollOptions,
        i = e.pollOptions;
      if (
        t.pollType !== o("WAWebPollCreationUtils").PollType.QUIZ ||
        a == null ||
        i == null ||
        a.length !== i.length
      )
        return null;
      var l = u(i);
      if (l == null || u(a) == null) return null;
      var s = [];
      for (var c of a) {
        var d = l.get(c.name);
        if (d == null) return null;
        s.push(babelHelpers.extends({}, d, { localId: c.localId }));
      }
      var m =
          (n = i.find(function (t) {
            var n = t.localId;
            return n === e.correctOptionIndex;
          })) == null
            ? void 0
            : n.name,
        p =
          m == null
            ? null
            : (r = a.find(function (e) {
                  var t = e.name;
                  return t === m;
                })) == null
              ? void 0
              : r.localId;
      return p == null
        ? { pollOptions: s }
        : { pollOptions: s, correctOptionIndex: p };
    }
    function u(e) {
      var t = new Map(
        e.map(function (e) {
          return [e.name, e];
        }),
      );
      return t.size === e.length ? t : null;
    }
    ((l.withStoredQuizOptionOrder = e), (l.storedQuizOptionOrder = s));
  },
  98,
);
