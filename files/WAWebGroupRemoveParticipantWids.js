__d(
  "WAWebGroupRemoveParticipantWids",
  ["WALogger", "WAWebLidMigrationUtils", "justknobx"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      if (!r("justknobx")._("1426")) return [].concat(t);
      var n = 0,
        a = t.map(function (e) {
          if (!e.isRegularUserPn()) return e;
          var t = o("WAWebLidMigrationUtils").toLid(e);
          return t == null ? (n++, e) : t;
        });
      return (
        n > 0 &&
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[remove] No LID mapping for ",
                  " of ",
                  " participants, sending their phone numbers",
                ])),
              n,
              t.length,
            )
            .sendLogs("remove-participant-missing-lid-mapping"),
        a
      );
    }
    l.toRemoveParticipantWids = s;
  },
  98,
);
