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
      y = 100,
      C = 31,
      b = { startTimeInMin: 540, endTimeInMin: 1080 };
    function v() {
      var e = { isOpen: !0, sets: [b] };
      return {
        title: "",
        color: "GREEN",
        length: "MIN_30",
        customHours: "0",
        customMinutes: "45",
        locationType: "IN_PERSON",
        address: "",
        capacity: "ONE",
        customCapacity: "2",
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
    function S(e) {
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
      return t != null ? t : R(e) == null ? B(e) : null;
    }
    function R(e) {
      var t = B(e);
      return t == null || t < g ? "too_short" : t > h ? "too_long" : null;
    }
    function L(e) {
      if (e.capacity === "ONE") return null;
      var t = W(e.customCapacity);
      return t == null || t < 1
        ? "too_small"
        : e.locationType !== "IN_PERSON"
          ? t > C
            ? "too_large_for_calls"
            : null
          : t > y
            ? "too_large"
            : null;
    }
    function E(e) {
      return e.capacity === "ONE"
        ? 1
        : L(e) == null
          ? W(e.customCapacity)
          : null;
    }
    function k(e) {
      return E(e) != null;
    }
    function I(e) {
      return e.title.trim() !== "" && e.title.length <= d;
    }
    function T(e) {
      return (
        S(e) != null &&
        (e.locationType !== "IN_PERSON" || e.address.trim() !== "")
      );
    }
    function D(e) {
      return e.week.every(function (e) {
        return q(e) && $(e) == null;
      });
    }
    function x(e) {
      return (
        e.questions.length <= p &&
        e.questions.every(function (e) {
          return e.length <= m;
        })
      );
    }
    function $(e) {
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
    function P(e, t, n) {
      return babelHelpers.extends({}, e, {
        week: e.week.map(function (e, r) {
          return r === t ? n : e;
        }),
      });
    }
    function N(e) {
      return e.isOpen
        ? babelHelpers.extends({}, e, { isOpen: !1 })
        : { isOpen: !0, sets: e.sets.length > 0 ? e.sets : [b] };
    }
    function M(e) {
      return e.isOpen && e.sets.length < c && U(e) <= _;
    }
    function w(e) {
      var t = Math.min(U(e) + 60, _),
        n = Math.min(t + 60, f);
      return babelHelpers.extends({}, e, {
        sets: [].concat(e.sets, [{ startTimeInMin: t, endTimeInMin: n }]),
      });
    }
    function A(e, t) {
      var n = S(e),
        r = E(e);
      return n == null || r == null
        ? null
        : {
            title: e.title.trim(),
            durationMinutes: n,
            color: e.color,
            locationTypes: [e.locationType],
            location: e.locationType === "IN_PERSON" ? e.address.trim() : null,
            customLocationText: null,
            availability: F(e.week),
            timezoneId: t,
            bookingFormFields: [
              { label: H(), isEnabled: !0, key: "phone_number" },
              { label: G(), isEnabled: e.askName, key: "name" },
              { label: z(), isEnabled: e.askEmail, key: "email" },
              { label: j(), isEnabled: e.askAddress, key: "address" },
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
            slotCapacity: r,
          };
    }
    function F(e) {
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
    function O() {
      try {
        var e = Intl.DateTimeFormat().resolvedOptions().timeZone;
        return e == null || e === "" ? "UTC" : e;
      } catch (e) {
        return "UTC";
      }
    }
    function B(e) {
      var t = W(e.customHours),
        n = W(e.customMinutes);
      return t == null || n == null ? null : t * 60 + n;
    }
    function W(e) {
      var t = e.trim();
      return t === "" ? 0 : /^\d+$/.test(t) ? Number(t) : null;
    }
    function q(e) {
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
    function U(e) {
      var t, n;
      return (t =
        (n = e.sets[e.sets.length - 1]) == null ? void 0 : n.endTimeInMin) !=
        null
        ? t
        : b.startTimeInMin;
    }
    function V(e) {
      return e === "phone_number"
        ? H()
        : e === "name"
          ? G()
          : e === "email"
            ? z()
            : e === "address"
              ? j()
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function H() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function G() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function z() {
      return r("fbs")._(/*BTDS*/ "").toString();
    }
    function j() {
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
      (l.createServiceForm = v),
      (l.getDurationMinutes = S),
      (l.getCustomLengthError = R),
      (l.getCapacityError = L),
      (l.getSlotCapacity = E),
      (l.isCapacityStepValid = k),
      (l.isTitleStepValid = I),
      (l.isLengthStepValid = T),
      (l.isHoursStepValid = D),
      (l.isInfoStepValid = x),
      (l.getDayHoursError = $),
      (l.updateDay = P),
      (l.toggleDay = N),
      (l.canAddHoursSet = M),
      (l.addHoursSet = w),
      (l.toServiceDraft = A),
      (l.toAvailability = F),
      (l.getBrowserTimezoneId = O),
      (l.getBuiltInFieldLabel = V));
  },
  226,
);
