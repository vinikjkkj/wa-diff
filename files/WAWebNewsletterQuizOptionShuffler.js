__d(
  "WAWebNewsletterQuizOptionShuffler",
  [
    "WACryptoSha256HexSync",
    "WALogger",
    "WAWebNewsletterGatingUtils",
    "WAWebPollOptionAuthoredOrder",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      var r;
      if (
        !u(n, t.length) ||
        !o("WAWebNewsletterGatingUtils").isQuizOptionReshuffleEnabled() ||
        !c(t)
      )
        return t;
      var a =
        (r = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
          ? void 0
          : r.user;
      return a == null || a === ""
        ? (o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[quizOptionShuffler] no LID, keeping the authored quiz order",
                ])),
            )
            .sendLogs("quiz-option-order-no-lid"),
          t)
        : d(
            o("WAWebPollOptionAuthoredOrder").inAuthoredOrder(t),
            a,
            n.stanzaId,
          );
    }
    function u(e, t) {
      var n = e.isFromMe,
        r = e.isNewsletter,
        o = e.isQuiz,
        a = e.shuffleOptions;
      return o && r && !n && t >= 2 && a === !0;
    }
    function c(e) {
      var t = new Set();
      return e.every(function (n) {
        var r = n.authoredIndex;
        return r == null || r < 0 || r >= e.length || t.has(r)
          ? !1
          : (t.add(r), !0);
      });
    }
    function d(e, t, n) {
      var r = t + "|" + n + "|",
        o = e.map(function (e, t) {
          return { index: t, key: m(r + String(t)) };
        });
      return (
        o.sort(function (e, t) {
          return e.key === t.key ? 0 : e.key < t.key ? -1 : 1;
        }),
        o.map(function (t) {
          var n = t.index;
          return e[n];
        })
      );
    }
    function m(e) {
      return o("WACryptoSha256HexSync").sha256HexSync(e);
    }
    ((l.applyViewerQuizOptionOrder = s),
      (l.hasCompleteAuthoredIndices = c),
      (l.viewerOptionOrder = d),
      (l.orderingKey = m));
  },
  98,
);
