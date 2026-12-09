__d(
  "WAWebWorkHoursSilence",
  [
    "WAWebNoop",
    "WAWebUserPrefsMeUser",
    "WAWebWorkDirectoryFetchMemberProfileJob",
    "WAWebWorkFeaturePolicy",
    "WAWebWorkHoursSchedule",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 9e5,
      s = null,
      u = 0,
      c = !1,
      d = !1,
      m = new Set();
    function p() {
      if (!o("WAWebWorkFeaturePolicy").isWork()) return r("WAWebNoop");
      var t = !1,
        n = null;
      c = !0;
      var a = function () {
        y();
        var e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
        if (!(n != null || e == null)) {
          var r = u;
          n = o("WAWebWorkDirectoryFetchMemberProfileJob")
            .fetchWorkDirectoryMemberProfileResult(e)
            .then(function (e) {
              !t &&
                e.type !== "failed" &&
                r === u &&
                ((s = e.type === "found" ? C(e.profile) : null), y());
            })
            .finally(function () {
              n = null;
            });
        }
      };
      a();
      var i = self.setInterval(a, e);
      return function () {
        ((t = !0), (c = !1), self.clearInterval(i), (s = null), y());
      };
    }
    function _() {
      return d;
    }
    function f(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function g(e) {
      c &&
        ((u += 1),
        (s =
          e == null
            ? null
            : {
                intervals: e.intervals,
                timeZone: e.timeZone,
                silenceMessages: e.silenceOutsideWorkHours,
                silenceCalls: e.silenceOutsideWorkHours,
              }),
        y());
    }
    function h(e) {
      if (s == null || !o("WAWebWorkFeaturePolicy").isWork()) return !1;
      var t =
        e === "messages"
          ? s.silenceMessages
          : e === "calls"
            ? s.silenceCalls
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
      return (
        t &&
        !o("WAWebWorkHoursSchedule").isWithinWorkHours(
          s.intervals,
          s.timeZone,
          new Date(),
        )
      );
    }
    function y() {
      var e = h("messages");
      e !== d &&
        ((d = e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function C(e) {
      var t = e.workHours,
        n = e.silenceOutsideWorkHours;
      return t == null || n == null
        ? null
        : {
            intervals: t,
            timeZone: e.workHoursTimeZone,
            silenceMessages: n.messages,
            silenceCalls: n.calls,
          };
    }
    ((l.startWorkHoursSilenceRefresh = p),
      (l.areMessagesSilenced = _),
      (l.onMessagesSilenceChange = f),
      (l.applySavedWorkHoursSilence = g),
      (l.isSilencedOutsideWorkHours = h));
  },
  98,
);
