__d(
  "WAWebSharableEventDraft",
  ["$InternalEnum", "WAWebSharableEventStorageEnums"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
        FifteenMinutes: "fifteen_minutes",
        ThirtyMinutes: "thirty_minutes",
        OneHour: "one_hour",
        OneDay: "one_day",
        Never: "never",
      }),
      s = n("$InternalEnum")({
        NameMissing: "name_missing",
        NameTooLong: "name_too_long",
        DescriptionTooLong: "description_too_long",
        StartInPast: "start_in_past",
        StartTooFarAhead: "start_too_far_ahead",
        EndBeforeStart: "end_before_start",
        CallLinkTooFarAhead: "call_link_too_far_ahead",
      }),
      u = 9,
      c = 100,
      d = 1e3,
      m = 7200,
      p = 1800,
      _ = 60,
      f = 1e3,
      g = 1e6,
      h = 30,
      y = 5 * _,
      C = 5 * 365,
      b = 365,
      v = 1440 * _,
      S = [e.OneDay, e.OneHour, e.ThirtyMinutes, e.FifteenMinutes];
    function R(e) {
      return {
        name: "",
        description: "",
        startTsSec: k(e),
        endTsSec: null,
        location: null,
        callLink: null,
        reminder: null,
        maxAdditionalGuests: 0,
        cover: null,
      };
    }
    function L(e, t) {
      var n = R(e);
      return babelHelpers.extends({}, n, {
        name: t,
        endTsSec: n.startTsSec + p,
        callLink: {
          mediaType: o("WAWebSharableEventStorageEnums")
            .SharableEventCallLinkMediaType.Video,
          requireApproval: !1,
        },
        cover: { kind: "none" },
      });
    }
    function E(t, n) {
      var r,
        o,
        a,
        i = (r = $(t.startTsSec, t.reminderTsSec)) != null ? r : e.Never,
        l = t.callLinkMediaType,
        s = t.coverImageHandle,
        c = t.locationLatitude,
        d = t.locationLongitude,
        m = t.locationName;
      return {
        name: t.name,
        description: (o = t.description) != null ? o : "",
        startTsSec: t.startTsSec,
        endTsSec: t.endTsSec,
        location:
          m == null || m === ""
            ? null
            : {
                name: m,
                address: t.locationAddress,
                latitude: c,
                longitude: d,
              },
        callLink:
          t.callLinkToken == null || t.callLinkToken === "" || l == null
            ? null
            : { mediaType: l, requireApproval: t.callLinkWaitingRoomEnabled },
        reminder: x(i, t.startTsSec, n) ? e.Never : i,
        maxAdditionalGuests: Math.min(Math.max(0, t.maxAdditionalGuests), u),
        cover:
          s == null
            ? { kind: "none" }
            : {
                kind: "preset",
                handle: s,
                url: (a = t.coverImageUrl) != null ? a : "",
              },
      };
    }
    function k(e) {
      var t = new Date(e * f);
      return (
        t.setSeconds(0, 0),
        t.setMinutes(t.getMinutes() < h ? h : 2 * h),
        t.getTime() / f - e <= y && t.setMinutes(t.getMinutes() + h),
        t.getTime() / f
      );
    }
    function I(e, t) {
      var n = e.endTsSec;
      return babelHelpers.extends({}, e, {
        startTsSec: t,
        endTsSec: n == null ? null : n + t - e.startTsSec,
      });
    }
    function T(t) {
      return t.reminder != null
        ? t.reminder
        : t.callLink == null
          ? e.OneDay
          : e.OneHour;
    }
    function D(t, n) {
      var r,
        o,
        a = T(t);
      if (!x(a, t.startTsSec, n)) return a;
      var i = (r = W(a)) != null ? r : 0;
      return (o = S.find(function (e) {
        var r;
        return ((r = W(e)) != null ? r : 0) < i && !x(e, t.startTsSec, n);
      })) != null
        ? o
        : e.Never;
    }
    function x(e, t, n) {
      var r = W(e);
      return r != null && t - r <= n;
    }
    function $(t, n) {
      var r;
      if (n == null) return e.Never;
      var o = t - n;
      return (r = Array.from(e.members()).find(function (e) {
        return W(e) === o;
      })) != null
        ? r
        : null;
    }
    function P(e, t, n) {
      var r = new Set(),
        o = e.name.trim();
      o === ""
        ? r.add(s.NameMissing)
        : O(o) > c &&
          o !== (n == null ? void 0 : n.name.trim()) &&
          r.add(s.NameTooLong);
      var a = e.description.trim();
      O(a) > d &&
        a !== (n == null ? void 0 : n.description.trim()) &&
        r.add(s.DescriptionTooLong);
      var i = F(e, t, n);
      return (
        i != null && r.add(i),
        e.endTsSec != null &&
          e.endTsSec <= e.startTsSec &&
          r.add(s.EndBeforeStart),
        e.callLink != null &&
          e.startTsSec - t > b * v &&
          r.add(s.CallLinkTooFarAhead),
        r
      );
    }
    function N(e, t) {
      var n,
        r,
        o = e.callLink,
        a = e.cover,
        i = e.location,
        l = e.description.trim();
      return {
        name: e.name.trim(),
        description: l === "" ? void 0 : l,
        start_ts_sec: e.startTsSec,
        end_ts_sec: (n = e.endTsSec) != null ? n : void 0,
        reminder_ts_sec: (r = B(e, t)) != null ? r : void 0,
        location: i == null ? void 0 : q(i),
        max_additional_guests: e.maxAdditionalGuests,
        hide_invitee_list: !1,
        call_link_media_type: o == null ? void 0 : j(o.mediaType),
        call_link_waiting_room_enabled: o == null ? void 0 : o.requireApproval,
        cover_image_handle:
          (a == null ? void 0 : a.kind) === "preset" ? a.handle : void 0,
        is_preset_image:
          (a == null ? void 0 : a.kind) === "preset" ? !0 : void 0,
        cover_image_blob:
          (a == null ? void 0 : a.kind) === "photo" ? a.base64Jpeg : void 0,
      };
    }
    function M(e, t, n, r, o) {
      var a = { event_id: e, last_updated_ts_sec: Math.floor(t / g) },
        i = r.name.trim();
      i !== n.name.trim() && (a.name = i);
      var l = r.description.trim();
      l !== n.description.trim() && (a.description = l === "" ? null : l);
      var s = r.startTsSec !== n.startTsSec;
      if (
        (s && (a.start_ts_sec = r.startTsSec),
        r.endTsSec !== n.endTsSec && (a.end_ts_sec = r.endTsSec),
        (s || T(r) !== T(n)) && (a.reminder_ts_sec = B(r, o)),
        !V(r.location, n.location))
      )
        if (r.location == null) a.clear_location = !0;
        else {
          var u = r.location,
            c = u.address,
            d = u.latitude,
            m = u.longitude,
            p = u.name;
          a.location = {
            name: p,
            address: c != null ? c : null,
            web_url: null,
            coordinates:
              d == null || m == null ? null : { latitude: d, longitude: m },
          };
        }
      r.maxAdditionalGuests !== n.maxAdditionalGuests &&
        (a.max_additional_guests = r.maxAdditionalGuests);
      var _ = r.callLink;
      if (!H(_, n.callLink) || (_ != null && s)) {
        var f;
        ((a.start_ts_sec = r.startTsSec),
          (a.call_link_media_type = _ == null ? null : j(_.mediaType)),
          (a.call_link_waiting_room_enabled =
            (f = _ == null ? void 0 : _.requireApproval) != null ? f : !1));
      }
      return z(r.cover) === z(n.cover)
        ? a
        : babelHelpers.extends({}, a, U(r.cover));
    }
    function w(e, t, n) {
      return Object.keys(M("", 0, e, t, n)).length > A;
    }
    var A = 2;
    function F(e, t, n) {
      return e.startTsSec === (n == null ? void 0 : n.startTsSec)
        ? null
        : e.startTsSec < t
          ? s.StartInPast
          : e.startTsSec - t > C * v
            ? s.StartTooFarAhead
            : null;
    }
    function O(e) {
      return new TextEncoder().encode(e).length;
    }
    function B(e, t) {
      var n = W(D(e, t));
      return n == null ? null : e.startTsSec - n;
    }
    function W(t) {
      return t === e.FifteenMinutes
        ? 15 * _
        : t === e.ThirtyMinutes
          ? 30 * _
          : t === e.OneHour
            ? 60 * _
            : t === e.OneDay
              ? v
              : t === e.Never
                ? null
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
    }
    function q(e) {
      var t = e.address,
        n = e.latitude,
        r = e.longitude,
        o = e.name;
      return {
        name: o,
        address: t != null ? t : void 0,
        coordinates:
          n == null || r == null ? void 0 : { latitude: n, longitude: r },
      };
    }
    function U(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "preset" &&
          "handle" in e
        ) {
          var t = e.handle;
          return { cover_image_handle: t, is_preset_image: !0 };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "photo" &&
          "base64Jpeg" in e
        ) {
          var n = e.base64Jpeg;
          return { cover_image_blob: n };
        }
        return { cover_image_handle: null };
      })(e);
    }
    function V(e, t) {
      return (
        (e == null ? void 0 : e.name) === (t == null ? void 0 : t.name) &&
        (e == null ? void 0 : e.address) === (t == null ? void 0 : t.address) &&
        (e == null ? void 0 : e.latitude) ===
          (t == null ? void 0 : t.latitude) &&
        (e == null ? void 0 : e.longitude) ===
          (t == null ? void 0 : t.longitude)
      );
    }
    function H(e, t) {
      return (
        (e == null ? void 0 : e.mediaType) ===
          (t == null ? void 0 : t.mediaType) &&
        (e == null ? void 0 : e.requireApproval) ===
          (t == null ? void 0 : t.requireApproval)
      );
    }
    function G(e, t) {
      return z(e) === z(t);
    }
    function z(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "preset" &&
          "handle" in e
        ) {
          var t = e.handle;
          return "preset:" + t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "photo" &&
          "base64Jpeg" in e
        ) {
          var n = e.base64Jpeg;
          return "photo:" + n;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "none"
        )
          return "none";
        if (e == null) return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function j(e) {
      return e ===
        o("WAWebSharableEventStorageEnums").SharableEventCallLinkMediaType.Voice
        ? "AUDIO"
        : "VIDEO";
    }
    function K(e, t) {
      return e.cover == null && t != null
        ? babelHelpers.extends({}, e, { cover: t })
        : e;
    }
    function Q(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "preset" &&
          "url" in e
        ) {
          var t = e.url;
          return t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "photo" &&
          "previewUrl" in e
        ) {
          var n = e.previewUrl;
          return n;
        }
        if (
          e == null ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "none")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    ((l.SharableEventReminder = e),
      (l.SharableEventDraftError = s),
      (l.SHARABLE_EVENT_MAX_ADDITIONAL_GUESTS = u),
      (l.SHARABLE_EVENT_NAME_MAX_BYTES = c),
      (l.SHARABLE_EVENT_DESCRIPTION_MAX_BYTES = d),
      (l.SHARABLE_EVENT_DEFAULT_DURATION_SEC = m),
      (l.SHARABLE_EVENT_SCHEDULED_CALL_DURATION_SEC = p),
      (l.SHARABLE_EVENT_START_MAX_DAYS_AHEAD = C),
      (l.SHARABLE_EVENT_CALL_LINK_MAX_DAYS_AHEAD = b),
      (l.createSharableEventDraft = R),
      (l.createSharableEventScheduledCallDraft = L),
      (l.draftFromSharableEvent = E),
      (l.getDefaultSharableEventStartTsSec = k),
      (l.moveSharableEventDraftStart = I),
      (l.getSharableEventDraftReminder = T),
      (l.getSharableEventDraftUpcomingReminder = D),
      (l.isSharableEventReminderPast = x),
      (l.getSharableEventStoredReminder = $),
      (l.getSharableEventDraftErrors = P),
      (l.toCreateEventInput = N),
      (l.toUpdateEventInput = M),
      (l.hasSharableEventDraftChanges = w),
      (l.isSameSharableEventDraftLocation = V),
      (l.isSameSharableEventDraftCallLink = H),
      (l.isSameSharableEventDraftCover = G),
      (l.withSharableEventDefaultCover = K),
      (l.getSharableEventDraftCoverUrl = Q));
  },
  98,
);
