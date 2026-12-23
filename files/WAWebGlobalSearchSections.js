__d(
  "WAWebGlobalSearchSections",
  ["WAWebChatlistTypes"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      var o = typeof e == "object" ? e.kept : t;
      return o == null || (n && r().includes(o));
    }
    function s(e) {
      var t = [],
        n = [];
      for (var r of e)
        r.type === o("WAWebChatlistTypes").WAWebChatlistRow.ROW_CHATS
          ? t.push(r.data)
          : r.type === o("WAWebChatlistTypes").WAWebChatlistRow.ROW_CONTACTS &&
            n.push(r.contact);
      return {
        counts: { chats: t.length, people: n.length },
        selection: function (r, o) {
          if (r === "chats") {
            var e =
              t.findIndex(function (e) {
                return e === o;
              }) + 1;
            if (e > 0) return { section: 2, rank: e };
          } else if (r === "people") {
            var a =
              n.findIndex(function (e) {
                return e === o;
              }) + 1;
            if (a > 0) return { section: 3, rank: a };
          }
          return r === "chats" || r === "people" ? null : { section: 4 };
        },
      };
    }
    ((l.currentMessageSection = e), (l.measureSearchSections = s));
  },
  98,
);
