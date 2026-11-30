__d(
  "MentionsInputUtility",
  ["UnicodeUtils", "createEditorStateWithRanges", "sanitizeDraftText"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new RegExp(/@\[(\d+):((\\\]|[^\]])+)\]/g),
      u = new RegExp(/@\[(\d+):(\d+):((\\\]|[^\]])+)\]/g);
    function c(e) {
      for (
        var t = r("sanitizeDraftText")(e),
          n = t.replace(u, "@[$1:$3]"),
          o = [],
          a;
        (a = s.exec(n));
      ) {
        var i = a[2]
            .replace(/\\:/g, ":")
            .replace(/\\]/g, "]")
            .replace(/\n/g, ""),
          l = {
            uid: a[1],
            text: i,
            offset: a.index,
            length: i.length,
            weakreference: !1,
            entity: { uid: a[1], weakreference: !1 },
          };
        (o.push(l),
          (n = n.substr(0, l.offset) + i + n.substr(l.offset + a[0].length)),
          (s.lastIndex = l.offset + l.length));
      }
      return { text: n, ranges: o };
    }
    function d(t, n) {
      var r = 0,
        a = 0;
      n.forEach(function (n) {
        var i, l;
        ((i = n.offset),
          (l = t.slice(r, i)),
          (a += l.length - (e || (e = o("UnicodeUtils"))).strlen(l)),
          (r = i));
        var s = i - a;
        ((i = n.offset + n.length),
          (l = t.slice(r, i)),
          (a += l.length - e.strlen(l)),
          (r = i));
        var u = i - a;
        ((n.offset = s), (n.length = u - s));
      });
    }
    function m(e, t) {
      var n = c(e),
        o = n.ranges,
        a = n.text;
      return (
        d(a, o),
        r("createEditorStateWithRanges")({
          text: a,
          ranges: o,
          decorator: t,
          addEntityToContentStateFn: function (t, n) {
            return n.createEntity("MENTION", "IMMUTABLE", {
              id: t.entity.uid,
              isWeak: t.entity.weakreference,
            });
          },
          splitIntoBlocks: !0,
          allowUndo: !0,
        })
      );
    }
    ((l.parseTextWithMentions = c), (l.createFromTextWithMentions = m));
  },
  98,
);
