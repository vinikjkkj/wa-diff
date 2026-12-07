__d(
  "WAWebGroupMemberSentCountCache",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebQueryFrequentlyContactedMsgCount",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 6 * o("WATimeUtils").HOUR_SECONDS,
      u = new Map();
    async function c(t, n) {
      var a = o("WAWebUserUtils").getMaybeMeLidUser(),
        i = o("WATimeUtils").unixTime(),
        l = new Map(),
        s = [];
      if (
        (t.forEach(function (e) {
          var t = d(e, i);
          t == null ? s.push(e) : l.set(e, t);
        }),
        s.length > 0)
      ) {
        var c = await o("WAWebQueryFrequentlyContactedMsgCount")
            .queryFrequentlyContactedMsgCountJob({
              chatIds: s.map(function (e) {
                return e.toString();
              }),
              sinceTs: n,
            })
            .catch(function (t) {
              return (
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "group member suggestions: frequent contacts query failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("group-member-suggestions-frequent-query-failed"),
                new Map()
              );
            }),
          m = a === o("WAWebUserUtils").getMaybeMeLidUser();
        s.forEach(function (e) {
          var t,
            n = (t = c.get(e.toString())) != null ? t : null;
          (l.set(e, n), m && n != null && u.set(e, { count: n, fetchedAt: i }));
        });
      }
      return l;
    }
    function d(e, t) {
      var n = u.get(e);
      if (n == null) return null;
      var r = t - n.fetchedAt;
      return r >= 0 && r < s ? n.count : null;
    }
    ((l.sentMessageCounts = u), (l.getCachedGroupMemberSentCounts = c));
  },
  98,
);
