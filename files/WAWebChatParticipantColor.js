__d(
  "WAWebChatParticipantColor",
  [
    "WALogger",
    "WAMd5",
    "WAWebLidMigrationUtils",
    "WAWebStateUtils",
    "WAWebUserPrefsGeneral",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      return o("WAWebUserPrefsGeneral").getGroupParticipantAssignedColor(t.id);
    }
    function u(e) {
      if (e.isUser()) {
        var t;
        return (t = o("WAWebLidMigrationUtils").toLid(e)) != null ? t : e;
      }
      return e;
    }
    function c(e) {
      var t = o("WAWebStateUtils").unproxy(e),
        n = t.colors;
      n && o("WAWebUserPrefsGeneral").setGroupParticipantAssignedColor(t.id, n);
    }
    function d(t, n, a) {
      var i = o("WAWebStateUtils").unproxy(t);
      if (r("WAWebWid").isNewsletter(i.id)) return 1;
      if (n == null)
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "received a null sender wid when getting assigned color-",
                  "",
                ])),
              a,
            )
            .tags("messaging")
            .sendLogs("unexpected null sender wid for getting assigned color"),
          1
        );
      var l = i.colors || (i.colors = s(i)),
        c,
        d = o("WAMd5").md5(u(n).toString());
      if ((c = l[d])) return c;
      var m = {};
      Object.entries(l).forEach(function (e) {
        var t = e[0],
          n = e[1];
        m[n] ? m[n].push(t) : (m[n] = [t]);
      });
      for (var p = Number.POSITIVE_INFINITY, _ = 17, f = 1; f <= _; f++)
        if (m[f]) m[f].length < p && ((p = m[f].length), (c = f));
        else {
          c = f;
          break;
        }
      return ((l[d] = c), i.saveAssignedColorsDebounced(), c);
    }
    ((l.saveAssignedColors = c), (l.getAssignedColor = d));
  },
  98,
);
