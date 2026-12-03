__d(
  "WAWebSlashCommandsToolText",
  [
    "fbt",
    "WAWebMentionSuggestionsUtils",
    "WAWebPhoneNumberSearch",
    "WAWebSlashCommandCoworkers",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "@(\\d[\\d-]*@g\\.us)(?![A-Za-z0-9])",
      u = "@\\+?\\d[\\d \\-]{4,}\\d";
    function c(e, t) {
      var n,
        r =
          (n = o("WAWebSlashCommandCoworkers").getContactName(e)) != null
            ? n
            : t != null &&
                t !== "" &&
                !o("WAWebPhoneNumberSearch").isPhoneNumberLike(t)
              ? t
              : null;
      return r != null ? r : C();
    }
    function d(e, t, n) {
      return h(
        e,
        new Map(
          (t != null ? t : []).map(function (e) {
            return [e.user, e];
          }),
        ),
        new Map(
          (n != null ? n : []).map(function (e) {
            var t = e.groupJid,
              n = e.groupSubject;
            return [t.toString(), n];
          }),
        ),
      );
    }
    function m(e, t) {
      var n = "",
        r = e;
      for (var o of t) {
        var a = o.name,
          i = o.wid,
          l = "@" + a,
          s = r.indexOf(l);
        s !== -1 &&
          ((n += r.slice(0, s) + f(i, a)), (r = r.slice(s + l.length)));
      }
      return g(n + r);
    }
    function p(e, t) {
      var n = "",
        r = e;
      for (var a of t) {
        var i = a.name,
          l = a.wid,
          s = [f(l, i), c(l, i)]
            .map(function (e) {
              return { token: e, index: _(r, e) };
            })
            .find(function (e) {
              var t = e.index;
              return t !== -1;
            });
        s != null &&
          ((n +=
            r.slice(0, s.index) +
            o("WAWebMentionSuggestionsUtils").formatMention(l)),
          (r = r.slice(s.index + s.token.length)));
      }
      return n + r;
    }
    function _(e, t) {
      var n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        r = new RegExp(
          "(^|[^\\p{L}\\p{N}_@])" + n + "(?![\\p{L}\\p{N}_])",
          "u",
        ).exec(e);
      return r == null ? -1 : r.index + r[1].length;
    }
    function f(e, t) {
      return y(c(e, t));
    }
    function g(e) {
      return h(e, new Map(), new Map());
    }
    function h(t, n, r) {
      var o = n.size > 0 ? Array.from(n.keys()).join("|") : "(?!)",
        a = new RegExp(e + "|@(" + o + ")(?!\\d)|" + u, "g");
      return t.replace(a, function (e, t, o) {
        if (t != null) {
          var a = r.get(t);
          return y(a != null && a !== "" ? a : b());
        }
        var i = o != null ? n.get(o) : null;
        return i != null ? f(i) : y(C());
      });
    }
    function y(e) {
      return e.startsWith("@") ? e : "@" + e;
    }
    function C() {
      return s._(/*BTDS*/ "").toString();
    }
    function b() {
      return s._(/*BTDS*/ "").toString();
    }
    ((l.getToolMentionName = c),
      (l.nameMessageMentions = d),
      (l.nameComposerMentions = m),
      (l.mentionInChat = p),
      (l.getToolMention = f),
      (l.hideNumberMentions = g));
  },
  226,
);
