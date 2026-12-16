__d(
  "WAWebSmbAppointmentServiceEditForm",
  ["WAWebSmbAppointmentServiceForm"],
  function (t, n, r, o, a, i, l) {
    var e = "MANUAL",
      s = 7,
      u = ["phone_number", "name", "email", "address"],
      c = o("WAWebSmbAppointmentServiceForm").MAX_QUESTIONS + u.length;
    function d(t) {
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
    function m(t, n) {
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
    function p(t, n) {
      return t.acceptMode === e && !n.acceptManually;
    }
    function _(e) {
      return babelHelpers.extends(
        {},
        o("WAWebSmbAppointmentServiceForm").createServiceForm(),
        { week: S(e.availability) },
      );
    }
    function f(e, t) {
      return o("WAWebSmbAppointmentServiceForm").isHoursStepValid(t) && g(e, t)
        ? {
            availability: o("WAWebSmbAppointmentServiceForm").toAvailability(
              t.week,
            ),
          }
        : null;
    }
    function g(e, t) {
      return R(t.week) !== R(_(e).week);
    }
    function h(e) {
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
              return e.isEnabled && k(e) == null;
            })
            .map(function (e) {
              return e.label;
            }),
        },
      );
    }
    function y(e, t) {
      var n = v(e, t);
      return n == null || n.length > c ? null : { bookingFormFields: n };
    }
    function C(e, t) {
      var n, r;
      return (
        ((n = (r = v(e, t)) == null ? void 0 : r.length) != null ? n : 0) > c
      );
    }
    function b(e, t) {
      var n = h(e);
      return (
        t.askName !== n.askName ||
        t.askEmail !== n.askEmail ||
        t.askAddress !== n.askAddress ||
        E(t) !== E(n)
      );
    }
    function v(e, t) {
      if (!o("WAWebSmbAppointmentServiceForm").isInfoStepValid(t) || !b(e, t))
        return null;
      var n = e.bookingFormFields,
        r = L(t),
        a = n.map(function (e) {
          var n = k(e);
          if (n != null)
            return babelHelpers.extends({}, e, { isEnabled: I(t, n) });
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
              isEnabled: I(t, e),
              key: e,
            };
          }),
        l = D(n);
      for (var s of r)
        (l++, i.push({ label: s, isEnabled: !0, key: "question_" + l }));
      var c = x([].concat(a, i));
      return $(c, n) ? null : c;
    }
    function S(e) {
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
    function R(e) {
      return o("WAWebSmbAppointmentServiceForm")
        .toAvailability(e)
        .map(function (e) {
          return e.dayOfWeek + ":" + e.startTimeInMin + "-" + e.endTimeInMin;
        })
        .sort()
        .join(",");
    }
    function L(e) {
      return e.questions
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        });
    }
    function E(e) {
      return L(e).sort().join("\n");
    }
    function k(e) {
      return u.find(function (t) {
        return t === e.key;
      });
    }
    function I(e, t) {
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
    function T(e) {
      var t,
        n,
        r =
          (t = /^question_(\d+)$/.exec((n = e.key) != null ? n : "")) == null
            ? void 0
            : t[1];
      return r == null ? null : Number(r);
    }
    function D(e) {
      return Math.max.apply(
        Math,
        [0].concat(
          e.map(function (e) {
            var t;
            return (t = T(e)) != null ? t : 0;
          }),
        ),
      );
    }
    function x(e) {
      var t = D(e),
        n = e.filter(function (e) {
          return !e.isEnabled && (t === 0 || T(e) !== t);
        }),
        r = [].concat(
          n
            .filter(function (e) {
              return k(e) != null;
            })
            .reverse(),
          n
            .filter(function (e) {
              return k(e) == null;
            })
            .sort(function (e, t) {
              var n, r;
              return (
                ((n = T(e)) != null ? n : 0) - ((r = T(t)) != null ? r : 0)
              );
            }),
        ),
        o = new Set(r.slice(0, Math.max(0, e.length - c)));
      return e.filter(function (e) {
        return !o.has(e);
      });
    }
    function $(e, t) {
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
    ((l.toRulesForm = d),
      (l.getRulesChanges = m),
      (l.isLeavingManualApproval = p),
      (l.toHoursForm = _),
      (l.getHoursChanges = f),
      (l.isHoursFormChanged = g),
      (l.toInfoForm = h),
      (l.getInfoChanges = y),
      (l.isInfoFormFull = C),
      (l.isInfoFormChanged = b));
  },
  98,
);
