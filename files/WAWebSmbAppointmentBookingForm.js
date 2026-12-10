__d(
  "WAWebSmbAppointmentBookingForm",
  ["WAWebSmbAppointmentCalendarDates", "WAWebWidToJid"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3;
    function s() {
      return {
        customer: null,
        serviceId: null,
        day: null,
        slot: null,
        note: "",
      };
    }
    function u(e, t) {
      return e.serviceId === t
        ? e
        : babelHelpers.extends({}, e, { serviceId: t, slot: null });
    }
    function c(e, t) {
      var n =
        e.slot != null &&
        o("WAWebSmbAppointmentCalendarDates").isSameSmbAppointmentDay(
          new Date(e.slot.startTimeSec * 1e3),
          t,
        );
      return babelHelpers.extends({}, e, { day: t, slot: n ? e.slot : null });
    }
    function d(e, t) {
      return t.some(function (t) {
        return t.id === e.serviceId;
      });
    }
    function m(e) {
      return e.slot != null;
    }
    function p(t) {
      return t.note.length <= e;
    }
    function _(e, t) {
      var n = e.customer,
        r = e.slot;
      if (n == null || r == null || e.serviceId !== t.id || !p(e)) return null;
      var a = e.note.trim();
      return {
        serviceId: t.id,
        customerLid: o("WAWebWidToJid").userLidtoLidUserJid(n.lid),
        startTimeSec: r.startTimeSec,
        endTimeSec: r.endTimeSec,
        timezoneId: t.timezoneId,
        businessNote: a === "" ? null : a,
      };
    }
    ((l.MAX_NOTE_LENGTH = e),
      (l.createBookingForm = s),
      (l.chooseService = u),
      (l.chooseDay = c),
      (l.isServiceStepValid = d),
      (l.isTimeStepValid = m),
      (l.isNoteValid = p),
      (l.toBookingDraft = _));
  },
  98,
);
