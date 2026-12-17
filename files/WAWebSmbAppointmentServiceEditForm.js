__d(
  "WAWebSmbAppointmentServiceEditForm",
  ["WAWebSmbAppointmentServiceForm"],
  function (t, n, r, o, a, i, l) {
    var e = "MANUAL",
      s = 7,
      u = ["phone_number", "name", "email", "address"],
      c = o("WAWebSmbAppointmentServiceForm").MAX_QUESTIONS + u.length,
      d = new Set(["PHONE_CALL", "VIDEO_CALL"]);
    function m(e) {
      var t = o("WAWebSmbAppointmentServiceForm").createServiceForm(),
        n = k(e);
      return babelHelpers.extends({}, t, {
        capacity: n === 1 ? "ONE" : "CUSTOM",
        customCapacity: n === 1 ? t.customCapacity : String(n),
        locationType: e.locationTypes.some(function (e) {
          return d.has(e);
        })
          ? "PHONE_CALL"
          : "IN_PERSON",
      });
    }
    function p(e, t) {
      var n = o("WAWebSmbAppointmentServiceForm").getSlotCapacity(t);
      return n == null || n === k(e) ? null : { slotCapacity: n };
    }
    function _(e, t) {
      var n = t.capacity === "ONE" ? 1 : Number(t.customCapacity);
      return n !== k(e);
    }
    function f(t) {
      return babelHelpers.extends(
        {},
        o("WAWebSmbAppointmentServiceForm").createServiceForm(),
        {
          acceptManually: t.acceptMode === e,
          minNoticeMinutes: t.minNoticeMinutes,
          maxAdvanceDays: t.maxAdvanceDays,
        },
      );
    }
    function g(t, n) {
      var r = {
          acceptMode: n.acceptManually ? e : "AUTO",
          minNoticeMinutes: n.minNoticeMinutes,
          maxAdvanceDays: n.maxAdvanceDays,
        },
        o =
          r.acceptMode === t.acceptMode &&
          r.minNoticeMinutes === t.minNoticeMinutes &&
          r.maxAdvanceDays === t.maxAdvanceDays;
      return o ? null : r;
    }
    function h(t, n) {
      return t.acceptMode === e && !n.acceptManually;
    }
    function y(e) {
      return babelHelpers.extends(
        {},
        o("WAWebSmbAppointmentServiceForm").createServiceForm(),
        { week: I(e.availability) },
      );
    }
    function C(e, t) {
      return o("WAWebSmbAppointmentServiceForm").isHoursStepValid(t) && b(e, t)
        ? {
            availability: o("WAWebSmbAppointmentServiceForm").toAvailability(
              t.week,
            ),
          }
        : null;
    }
    function b(e, t) {
      return T(t.week) !== T(y(e).week);
    }
    function v(e) {
      var t = e.bookingFormFields,
        n = function (n) {
          return t.some(function (e) {
            return e.key === n && e.isEnabled;
          });
        };
      return babelHelpers.extends(
        {},
        o("WAWebSmbAppointmentServiceForm").createServiceForm(),
        {
          askName: n("name"),
          askEmail: n("email"),
          askAddress: n("address"),
          questions: t
            .filter(function (e) {
              return e.isEnabled && $(e) == null;
            })
            .map(function (e) {
              return e.label;
            }),
        },
      );
    }
    function S(e, t) {
      var n = E(e, t);
      return n == null || n.length > c ? null : { bookingFormFields: n };
    }
    function R(e, t) {
      var n, r;
      return (
        ((n = (r = E(e, t)) == null ? void 0 : r.length) != null ? n : 0) > c
      );
    }
    function L(e, t) {
      var n = v(e);
      return (
        t.askName !== n.askName ||
        t.askEmail !== n.askEmail ||
        t.askAddress !== n.askAddress ||
        x(t) !== x(n)
      );
    }
    function E(e, t) {
      if (!o("WAWebSmbAppointmentServiceForm").isInfoStepValid(t) || !L(e, t))
        return null;
      var n = e.bookingFormFields,
        r = D(t),
        a = n.map(function (e) {
          var n = $(e);
          if (n != null)
            return babelHelpers.extends({}, e, { isEnabled: P(t, n) });
          var o = r.indexOf(e.label.trim());
          return (
            o !== -1 && r.splice(o, 1),
            babelHelpers.extends({}, e, { isEnabled: o !== -1 })
          );
        }),
        i = u
          .filter(function (e) {
            return !n.some(function (t) {
              return t.key === e;
            });
          })
          .map(function (e) {
            return {
              label: o("WAWebSmbAppointmentServiceForm").getBuiltInFieldLabel(
                e,
              ),
              isEnabled: P(t, e),
              key: e,
            };
          }),
        l = M(n);
      for (var s of r)
        (l++, i.push({ label: s, isEnabled: !0, key: "question_" + l }));
      var c = w([].concat(a, i));
      return A(c, n) ? null : c;
    }
    function k(e) {
      var t;
      return (t = e.slotCapacity) != null ? t : 1;
    }
    function I(e) {
      return Array.from({ length: s }, function (t, n) {
        var r = e
          .filter(function (e) {
            return e.dayOfWeek === n + 1;
          })
          .sort(function (e, t) {
            return e.startTimeInMin - t.startTimeInMin;
          })
          .map(function (e) {
            var t = e.endTimeInMin,
              n = e.startTimeInMin;
            return { endTimeInMin: t, startTimeInMin: n };
          });
        return { isOpen: r.length > 0, sets: r };
      });
    }
    function T(e) {
      return o("WAWebSmbAppointmentServiceForm")
        .toAvailability(e)
        .map(function (e) {
          return e.dayOfWeek + ":" + e.startTimeInMin + "-" + e.endTimeInMin;
        })
        .sort()
        .join(",");
    }
    function D(e) {
      return e.questions
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        });
    }
    function x(e) {
      return D(e).sort().join("\n");
    }
    function $(e) {
      return u.find(function (t) {
        return t === e.key;
      });
    }
    function P(e, t) {
      return t === "phone_number"
        ? !0
        : t === "name"
          ? e.askName
          : t === "email"
            ? e.askEmail
            : t === "address"
              ? e.askAddress
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function N(e) {
      var t,
        n,
        r =
          (t = /^question_(\d+)$/.exec((n = e.key) != null ? n : "")) == null
            ? void 0
            : t[1];
      return r == null ? null : Number(r);
    }
    function M(e) {
      return Math.max.apply(
        Math,
        [0].concat(
          e.map(function (e) {
            var t;
            return (t = N(e)) != null ? t : 0;
          }),
        ),
      );
    }
    function w(e) {
      var t = M(e),
        n = e.filter(function (e) {
          return !e.isEnabled && (t === 0 || N(e) !== t);
        }),
        r = [].concat(
          n
            .filter(function (e) {
              return $(e) != null;
            })
            .reverse(),
          n
            .filter(function (e) {
              return $(e) == null;
            })
            .sort(function (e, t) {
              var n, r;
              return (
                ((n = N(e)) != null ? n : 0) - ((r = N(t)) != null ? r : 0)
              );
            }),
        ),
        o = new Set(r.slice(0, Math.max(0, e.length - c)));
      return e.filter(function (e) {
        return !o.has(e);
      });
    }
    function A(e, t) {
      return (
        e.length === t.length &&
        e.every(function (e, n) {
          return (
            e.label === t[n].label &&
            e.isEnabled === t[n].isEnabled &&
            e.key === t[n].key
          );
        })
      );
    }
    ((l.toCapacityForm = m),
      (l.getCapacityChanges = p),
      (l.isCapacityFormChanged = _),
      (l.toRulesForm = f),
      (l.getRulesChanges = g),
      (l.isLeavingManualApproval = h),
      (l.toHoursForm = y),
      (l.getHoursChanges = C),
      (l.isHoursFormChanged = b),
      (l.toInfoForm = v),
      (l.getInfoChanges = S),
      (l.isInfoFormFull = R),
      (l.isInfoFormChanged = L));
  },
  98,
);
