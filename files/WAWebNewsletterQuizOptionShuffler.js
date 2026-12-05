__d(
  "WAWebNewsletterQuizOptionShuffler",
  [
    "WACryptoSha256BuilderV2",
    "WAHex",
    "WALogger",
    "WAWebNewsletterGatingUtils",
    "WAWebPollOptionAuthoredOrder",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new TextEncoder();
    function u(t, n) {
      var r;
      if (
        !c(n, t.length) ||
        !o("WAWebNewsletterGatingUtils").isQuizOptionReshuffleEnabled() ||
        !d(t)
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
        : m(
            o("WAWebPollOptionAuthoredOrder").inAuthoredOrder(t),
            a,
            n.stanzaId,
          );
    }
    function c(e, t) {
      var n = e.isFromMe,
        r = e.isNewsletter,
        o = e.isQuiz,
        a = e.shuffleOptions;
      return o && r && !n && t >= 2 && a === !0;
    }
    function d(e) {
      var t = new Set();
      return e.every(function (n) {
        var r = n.authoredIndex;
        return r == null || r < 0 || r >= e.length || t.has(r)
          ? !1
          : (t.add(r), !0);
      });
    }
    function m(e, t, n) {
      var r = t + "|" + n + "|",
        o = e.map(function (e, t) {
          return { index: t, key: p(r + String(t)) };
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
    function p(e) {
      return o("WAHex").toLowerCaseHex(
        new (o("WACryptoSha256BuilderV2").Sha256BuilderV2)()
          .update(s.encode(e))
          .finish(),
      );
    }
    ((l.applyViewerQuizOptionOrder = u),
      (l.hasCompleteAuthoredIndices = d),
      (l.viewerOptionOrder = m),
      (l.orderingKey = p));
  },
  98,
);
