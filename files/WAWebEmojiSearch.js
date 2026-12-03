__d(
  "WAWebEmojiSearch",
  [
    "WATrie",
    "WAWebEmoji",
    "WAWebEmojiPrefixSearch",
    "WAWebRecentEmojiCollection",
    "compactMap",
    "gkx",
    "justknobx",
    "once",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAFtsMultiLangTokenizer").__setRef(
        "WAWebEmojiSearch",
      ),
      s = 5,
      u = [
        "\u{1F602}",
        "\u{1F923}",
        "\u2764",
        "\u{1F97A}",
        "\u{1F970}",
        "\u{1F618}",
        "\u{1F62D}",
        "\u{1F60D}",
        "\u{1F601}",
        "\u{1F64F}",
        "\u{1F605}",
        "\u{1F606}",
        "\u{1F60A}",
        "\u{1F642}",
        "\u{1F614}",
        "\u{1F973}",
        "\u{1F612}",
        "\u263A",
        "\u{1F382}",
        "\u{1F44D}",
        "\u{1F496}",
        "\u{1F622}",
        "\u{1F644}",
        "\u{1F60F}",
        "\u{1F60E}",
        "\u{1F48B}",
        "\u{1F61E}",
        "\u{1F609}",
        "\u{1F44F}",
        "\u{1F643}",
        "\u{1F621}",
        "\u{1F600}",
        "\u{1F604}",
        "\u{1F607}",
        "\u{1F929}",
        "\u{1F60C}",
        "\u{1F914}",
        "\u{1F339}",
        "\u{1F60B}",
        "\u{1F497}",
        "\u{1F917}",
        "\u{1F495}",
        "\u{1F494}",
        "\u{1F61A}",
        "\u2639",
        "\u{1F603}",
        "\u{1F389}",
        "\u{1F525}",
        "\u{1F974}",
        "\u{1F633}",
      ],
      c = [
        "SMILEYS_PEOPLE",
        "ANIMALS_NATURE",
        "FOOD_DRINK",
        "ACTIVITY",
        "TRAVEL_PLACES",
        "OBJECTS",
        "SYMBOLS",
        "FLAGS",
        "VARIATION",
      ],
      d = 36,
      m = 50,
      p = 1841,
      _ = 1e8,
      f = 1e6,
      g = 1e4;
    function h(e, t) {
      var n = [];
      if (e) {
        var r = R(e.toLowerCase(), t);
        n = Array.from(new Set(r));
      }
      return n;
    }
    function y(e, t) {
      if (!t) return [];
      if (e.length <= s) return t.getMatches(e);
      var n = e.substring(0, s).trim(),
        r = t.getMatches(n);
      return (
        (r = r.filter(function (t) {
          return t.keyword.startsWith(e);
        })),
        r
      );
    }
    function C(e) {
      return r("compactMap")(e, o("WAWebEmoji").EmojiUtil.normalizeEmoji);
    }
    function b(e) {
      var t,
        n,
        r,
        o = e.emoji,
        a = e.emojiToPickerPosition,
        i = e.recentEmojiToRank,
        l = e.top50EmojiToRank,
        s = e.wordMatchCount,
        u = Math.min(Math.max(s, 0), 99),
        c = (t = i.get(o)) != null ? t : 0,
        d = Math.min(Math.max(c, 0), 99),
        m = (n = l.get(o)) != null ? n : 0,
        h = Math.min(Math.max(m, 0), 99),
        y = (r = a.get(o)) != null ? r : p,
        C = Math.min(Math.max(p - y, 1), 9999);
      return u * _ + d * f + h * g + C;
    }
    function v() {
      var e = new Map(),
        t = C(
          o("WAWebRecentEmojiCollection").RecentEmojiCollection.map(
            function (e) {
              return e.id;
            },
          ),
        );
      return (
        t.forEach(function (t, n) {
          e.set(t, d - n);
        }),
        e
      );
    }
    var S = r("once")(function () {
      var e = new Map(),
        t = C(u);
      return (
        t.forEach(function (t, n) {
          e.set(t, m - n);
        }),
        e
      );
    });
    function R(e, t) {
      var n = e.split(" ").filter(function (e) {
        return e.length > 0;
      });
      if (n.length === 0) return [];
      var r = new Map();
      for (var o of n) {
        var a = y(o, t),
          i = C(
            a.flatMap(function (e) {
              return e.value;
            }),
          ),
          l = new Set(i);
        for (var s of l) {
          var u,
            c = (u = r.get(s)) != null ? u : 0;
          r.set(s, c + 1);
        }
      }
      var d = v(),
        m = S(),
        p = L(),
        _ = [];
      for (var f of r) {
        var g = f[0],
          h = f[1],
          R = b({
            emoji: g,
            emojiToPickerPosition: p,
            recentEmojiToRank: d,
            top50EmojiToRank: m,
            wordMatchCount: h,
          });
        _.push({ emoji: g, rank: R });
      }
      return (
        _.sort(function (e, t) {
          return t.rank - e.rank;
        }),
        _.map(function (e) {
          return e.emoji;
        })
      );
    }
    var L = r("once")(function () {
      var e = new Map(),
        t = 0;
      for (var n of c) {
        var r = o("WAWebEmoji").EmojiUtil.getEmojisInCategory(n);
        for (var a of r) (e.set(a, t), t++);
      }
      return e;
    });
    async function E(t) {
      if (t.length === 0) return T([], "shortKeyword");
      var n = t[0];
      t.length > 1 && (n = babelHelpers.extends({}, n, t[1]));
      var o = await e.load(),
        a = new o();
      if (r("gkx")("8898")) return I(k(n, a));
      var i;
      return (
        r("justknobx")._("2148")
          ? (i = Object.entries(n).flatMap(function (e) {
              var t = e[0],
                n = e[1],
                r = t.toLowerCase(),
                o = Array.from(a.tokenize(r));
              return o.map(function (e) {
                return {
                  value: n,
                  keyword: e,
                  shortKeyword: e.substring(0, 5),
                };
              });
            }))
          : (i = Object.entries(n).flatMap(function (e) {
              var t = e[0],
                n = e[1],
                r = t.toLowerCase(),
                o = r.substring(0, 5);
              return { value: n, keyword: r, shortKeyword: o };
            })),
        T(i, "shortKeyword")
      );
    }
    function k(e, t) {
      var n = Object.entries(e);
      return r("justknobx")._("2148")
        ? n.flatMap(function (e) {
            var n = e[0],
              r = e[1];
            return Array.from(t.tokenize(n.toLowerCase()), function (e) {
              return { value: r, keyword: e };
            });
          })
        : n.map(function (e) {
            var t = e[0],
              n = e[1];
            return { value: n, keyword: t.toLowerCase() };
          });
    }
    function I(e) {
      return {
        getMatches: o("WAWebEmojiPrefixSearch").createPrefixSearch(
          e,
          function (e) {
            return e.keyword;
          },
          s,
        ),
      };
    }
    function T(e, t) {
      var n = r("WATrie").fromForwardsStrings(
        e.map(function (e) {
          return e[t];
        }),
        e,
      );
      return {
        getMatches: function (t) {
          return n.search(t);
        },
      };
    }
    ((l.emojiSearch = h), (l.emojiLocaleDictsToTrie = E));
  },
  98,
);
