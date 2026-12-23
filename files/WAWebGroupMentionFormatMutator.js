__d(
  "WAWebGroupMentionFormatMutator",
  [
    "WAWebExtractRangesUsingRegex",
    "WAWebFormatMutator",
    "WAWebGroupMetadataCollection",
    "WAWebRichTextInputConst",
    "WAWebTextGroupMentionWrapperMutatorComponent.react",
    "WAWebUnjoinedSubgroupMetadataCollection",
    "isEmptyObject",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (
          babelHelpers.inheritsLoose(t, e),
          (t.match = function (t, n) {
            if (!n) return [];
            var e = n.fromChatWid,
              a = n.groupMentions,
              i = n.isDraftMessage;
            if (((this.fromChatWid = e), i === !0)) {
              var l = r("WAWebExtractRangesUsingRegex")(
                  t,
                  new RegExp(
                    o("WAWebRichTextInputConst").groupJidRegexStr,
                    "g",
                  ),
                ),
                s = [];
              for (var u of l) {
                var d = u[4][1],
                  p =
                    r("WAWebUnjoinedSubgroupMetadataCollection").get(d) ||
                    r("WAWebGroupMetadataCollection").get(d);
                if (!p || !p.subject) return [];
                s.push(c(u, d, p.subject, e));
              }
              return s;
            }
            if (!a || r("isEmptyObject")(a)) return [];
            var _ = m(a);
            return r("WAWebExtractRangesUsingRegex")(t, _).map(function (t) {
              var n = t[4][0];
              return c(t, n, a[n], e);
            });
          }),
          (t.jsx = function (t, n, o) {
            var e = o.clickable,
              a = e === void 0 ? !0 : e,
              i = o.lastMessage,
              l = o.selectable,
              u = o.theme;
            return s.jsx(
              r("WAWebTextGroupMentionWrapperMutatorComponent.react"),
              {
                groupSubject: n.groupSubject,
                groupJid: n.groupJid,
                selectable: l,
                clickable: a,
                theme: u,
                lastMessage: i,
                fromChatWid: this.fromChatWid,
              },
            );
          }),
          t
        );
      })(r("WAWebFormatMutator"));
    u.compatibility = !0;
    function c(e, t, n, r) {
      var o = e[0],
        a = e[1],
        i = e[2],
        l = e[3];
      return [
        o,
        a,
        i,
        l,
        { groupJid: t.slice(1), groupSubject: n, fromChatWid: r },
      ];
    }
    function d(e) {
      var t = /[\\^$.*+?()[\]{}|]/g,
        n = RegExp(t.source);
      return e && n.test(e) ? e.replace(t, "\\$&") : e;
    }
    function m(e) {
      var t = Object.keys(e).map(d).join("|");
      return new RegExp("(" + t + ")", "g");
    }
    l.GroupMention = u;
  },
  98,
);
