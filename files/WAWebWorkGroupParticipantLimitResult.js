__d(
  "WAWebWorkGroupParticipantLimitResult",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebGroupStringsAction",
    "WAWebWorkFeature",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "413",
      u = 207;
    function c(t) {
      if (!o("WAWebWorkFeature").isWork() || t.status !== u) return null;
      var n = t.participants.filter(function (t) {
        var n = t.code;
        return n === e;
      });
      if (n.length === 0) return null;
      var a = r("compactMap")(n, function (e) {
          var t = e.userWid;
          return o("WAWebContactCollection").ContactCollection.get(t);
        }),
        i =
          a.length === n.length
            ? s._(/*BTDS*/ "", [
                s._param(
                  "people",
                  o("WAWebGroupStringsAction").formatMemberNames(a),
                ),
              ])
            : s._(/*BTDS*/ "");
      return {
        message: i,
        remainingResponse: babelHelpers.extends({}, t, {
          participants: t.participants.filter(function (t) {
            var n = t.code;
            return n !== e;
          }),
        }),
      };
    }
    l.getAddParticipantLimitResult = c;
  },
  226,
);
