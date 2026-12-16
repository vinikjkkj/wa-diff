__d(
  "WAWebSmbAppointmentServiceForm",
  ["fbs"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "PURPLE",
        "SKY_BLUE",
        "GREEN",
        "YELLOW",
        "ORANGE",
        "PINK",
        "COOL_GRAY",
        "COBALT",
        "TEAL",
        "RED",
        "CREAM",
      ],
      s = [0, 60, 120, 240, 1440, 2880],
      u = [7, 14, 30, 60, 90, 180, 365],
      c = 2,
      d = 100,
      m = 25,
      p = 16,
      _ = 1410,
      f = 1425,
      g = 10,
      h = 1440,
      y = { startTimeInMin: 540, endTimeInMin: 1080 };
    function C() {
      var e = { isOpen: !0, sets: [y] };
      return {
        title: "",
        color: "GREEN",
        length: "MIN_30",
        customHours: "0",
        customMinutes: "45",
        locationType: "IN_PERSON",
        address: "",
        week: [
          e,
          e,
          e,
          e,
          e,
          { isOpen: !0, sets: [{ startTimeInMin: 600, endTimeInMin: 840 }] },
          { isOpen: !1, sets: [] },
        ],
        acceptManually: !0,
        minNoticeMinutes: 120,
        maxAdvanceDays: 30,
        askName: !0,
        askEmail: !0,
        askAddress: !1,
        questions: [],
      };
    }
    function b(e) {
      var t =
        e.length === "MIN_15"
          ? 15
          : e.length === "MIN_30"
            ? 30
            : e.length === "HOUR_1"
              ? 60
              : e.length === "CUSTOM"
                ? null
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e.length,
                    );
                  })();
      return t != null ? t : v(e) == null ? M(e) : null;
    }
    function v(e) {
      var t = M(e);
      return t == null || t < g ? "too_short" : t > h ? "too_long" : null;
    }
    function S(e) {
      return e.title.trim() !== "" && e.title.length <= d;
    }
    function R(e) {
      return (
        b(e) != null &&
        (e.locationType !== "IN_PERSON" || e.address.trim() !== "")
      );
    }
    function L(e) {
      return e.week.every(function (e) {
        return A(e) && k(e) == null;
      });
    }
    function E(e) {
      return (
        e.questions.length <= p &&
        e.questions.every(function (e) {
          return e.length <= m;
        })
      );
    }
    function k(e) {
      if (!e.isOpen) return null;
      if (
        e.sets.some(function (e) {
          return e.endTimeInMin <= e.startTimeInMin;
        })
      )
        return "reversed";
      var t = [].concat(e.sets).sort(function (e, t) {
        return e.startTimeInMin - t.startTimeInMin;
      });
      return t.some(function (e, n) {
        return n > 0 && e.startTimeInMin < t[n - 1].endTimeInMin;
      })
        ? "overlap"
        : null;
    }
    function I(e, t, n) {
      return babelHelpers.extends({}, e, {
        week: e.week.map(function (e, r) {
          return r === t ? n : e;
        }),
      });
    }
    function T(e) {
      return e.isOpen
        ? babelHelpers.extends({}, e, { isOpen: !1 })
        : { isOpen: !0, sets: e.sets.length > 0 ? e.sets : [y] };
    }
    function D(e) {
      return e.isOpen && e.sets.length < c && F(e) <= _;
    }
    function x(e) {
      var t = Math.min(F(e) + 60, _),
        n = Math.min(t + 60, f);
      return babelHelpers.extends({}, e, {
        sets: [].concat(e.sets, [{ startTimeInMin: t, endTimeInMin: n }]),
      });
    }
    function $(e, t) {
      var n = b(e);
      return n == null
        ? null
        : {
            title: e.title.trim(),
            durationMinutes: n,
            color: e.color,
            locationTypes: [e.locationType],
            location: e.locationType === "IN_PERSON" ? e.address.trim() : null,
            customLocationText: null,
            availability: P(e.week),
            timezoneId: t,
            bookingFormFields: [
              { label: B(), isEnabled: !0, key: "phone_number" },
              { label: W(), isEnabled: e.askName, key: "name" },
              { label: q(), isEnabled: e.askEmail, key: "email" },
              { label: U(), isEnabled: e.askAddress, key: "address" },
            ].concat(
              e.questions
                .map(function (e) {
                  return e.trim();
                })
                .filter(function (e) {
                  return e !== "";
                })
                .map(function (e, t) {
                  return {
                    label: e,
                    isEnabled: !0,
                    key: "question_" + (t + 1),
                  };
                }),
            ),
            acceptMode: e.acceptManually ? "MANUAL" : "AUTO",
            minNoticeMinutes: e.minNoticeMinutes,
            maxAdvanceDays: e.maxAdvanceDays,
          };
    }
    function P(e) {
      return e.flatMap(function (e, t) {
        return e.isOpen
          ? e.sets.map(function (e) {
              return {
                dayOfWeek: t + 1,
                startTimeInMin: e.startTimeInMin,
                endTimeInMin: e.endTimeInMin,
              };
            })
          : [];
      });
    }
    function N() {
      try {
        var e = Intl.DateTimeFormat().resolvedOptions().timeZone;
        return e == null || e === "" ? "UTC" : e;
      } catch (e) {
        return "UTC";
      }
    }
    function M(e) {
      var t = w(e.customHours),
        n = w(e.customMinutes);
      return t == null || n == null ? null : t * 60 + n;
    }
    function w(e) {
      var t = e.trim();
      return t === "" ? 0 : /^\d+$/.test(t) ? Number(t) : null;
    }
    function A(e) {
      return e.isOpen
        ? e.sets.length > 0 &&
            e.sets.length <= c &&
            e.sets.every(function (e) {
              return (
                e.startTimeInMin >= 0 &&
                e.startTimeInMin <= _ &&
                e.endTimeInMin <= f
              );
            })
        : !0;
    }
    function F(e) {
      var t, n;
      return (t =
        (n = e.sets[e.sets.length - 1]) == null ? void 0 : n.endTimeInMin) !=
        null
        ? t
        : y.startTimeInMin;
    }
    function O(e) {
      return e === "phone_number"
        ? B()
        : e === "name"
          ? W()
          : e === "email"
            ? q()
            : e === "address"
              ? U()
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function B() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function W() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function q() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function U() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    ((l.SERVICE_COLORS = e),
      (l.MIN_NOTICE_MINUTES_OPTIONS = s),
      (l.MAX_ADVANCE_DAYS_OPTIONS = u),
      (l.MAX_HOURS_SETS_PER_DAY = c),
      (l.MAX_TITLE_LENGTH = d),
      (l.MAX_QUESTION_LENGTH = m),
      (l.MAX_QUESTIONS = p),
      (l.LAST_START_IN_MIN = _),
      (l.LAST_END_IN_MIN = f),
      (l.createServiceForm = C),
      (l.getDurationMinutes = b),
      (l.getCustomLengthError = v),
      (l.isTitleStepValid = S),
      (l.isLengthStepValid = R),
      (l.isHoursStepValid = L),
      (l.isInfoStepValid = E),
      (l.getDayHoursError = k),
      (l.updateDay = I),
      (l.toggleDay = T),
      (l.canAddHoursSet = D),
      (l.addHoursSet = x),
      (l.toServiceDraft = $),
      (l.toAvailability = P),
      (l.getBrowserTimezoneId = N),
      (l.getBuiltInFieldLabel = O));
  },
  226,
);
