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
      u = 100,
      c = 1e3,
      d = 7200,
      m = 1800,
      p = 60,
      _ = 1e3,
      f = 1e6,
      g = 30,
      h = 5 * p,
      y = 5 * 365,
      C = 365,
      b = 1440 * p,
      v = [e.OneDay, e.OneHour, e.ThirtyMinutes, e.FifteenMinutes];
    function S(e) {
      return {
        name: "",
        description: "",
        startTsSec: E(e),
        endTsSec: null,
        location: null,
        callLink: null,
        reminder: null,
        allowPlusOne: !1,
        cover: null,
      };
    }
    function R(e, t) {
      var n = S(e);
      return babelHelpers.extends({}, n, {
        name: t,
        endTsSec: n.startTsSec + m,
        callLink: {
          mediaType: o("WAWebSharableEventStorageEnums")
            .SharableEventCallLinkMediaType.Video,
          requireApproval: !1,
        },
        cover: { kind: "none" },
      });
    }
    function L(t, n) {
      var r,
        o,
        a,
        i = (r = x(t.startTsSec, t.reminderTsSec)) != null ? r : e.Never,
        l = t.callLinkMediaType,
        s = t.coverImageHandle,
        u = t.locationLatitude,
        c = t.locationLongitude,
        d = t.locationName;
      return {
        name: t.name,
        description: (o = t.description) != null ? o : "",
        startTsSec: t.startTsSec,
        endTsSec: t.endTsSec,
        location:
          d == null || d === ""
            ? null
            : {
                name: d,
                address: t.locationAddress,
                latitude: u,
                longitude: c,
              },
        callLink:
          t.callLinkToken == null || t.callLinkToken === "" || l == null
            ? null
            : { mediaType: l, requireApproval: t.callLinkWaitingRoomEnabled },
        reminder: D(i, t.startTsSec, n) ? e.Never : i,
        allowPlusOne: t.maxAdditionalGuests > 0,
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
    function E(e) {
      var t = new Date(e * _);
      return (
        t.setSeconds(0, 0),
        t.setMinutes(t.getMinutes() < g ? g : 2 * g),
        t.getTime() / _ - e <= h && t.setMinutes(t.getMinutes() + g),
        t.getTime() / _
      );
    }
    function k(e, t) {
      var n = e.endTsSec;
      return babelHelpers.extends({}, e, {
        startTsSec: t,
        endTsSec: n == null ? null : n + t - e.startTsSec,
      });
    }
    function I(t) {
      return t.reminder != null
        ? t.reminder
        : t.callLink == null
          ? e.OneDay
          : e.OneHour;
    }
    function T(t, n) {
      var r,
        o,
        a = I(t);
      if (!D(a, t.startTsSec, n)) return a;
      var i = (r = B(a)) != null ? r : 0;
      return (o = v.find(function (e) {
        var r;
        return ((r = B(e)) != null ? r : 0) < i && !D(e, t.startTsSec, n);
      })) != null
        ? o
        : e.Never;
    }
    function D(e, t, n) {
      var r = B(e);
      return r != null && t - r <= n;
    }
    function x(t, n) {
      var r;
      if (n == null) return e.Never;
      var o = t - n;
      return (r = Array.from(e.members()).find(function (e) {
        return B(e) === o;
      })) != null
        ? r
        : null;
    }
    function $(e, t, n) {
      var r = new Set(),
        o = e.name.trim();
      o === ""
        ? r.add(s.NameMissing)
        : F(o) > u &&
          o !== (n == null ? void 0 : n.name.trim()) &&
          r.add(s.NameTooLong);
      var a = e.description.trim();
      F(a) > c &&
        a !== (n == null ? void 0 : n.description.trim()) &&
        r.add(s.DescriptionTooLong);
      var i = A(e, t, n);
      return (
        i != null && r.add(i),
        e.endTsSec != null &&
          e.endTsSec <= e.startTsSec &&
          r.add(s.EndBeforeStart),
        e.callLink != null &&
          e.startTsSec - t > C * b &&
          r.add(s.CallLinkTooFarAhead),
        r
      );
    }
    function P(e, t) {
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
        reminder_ts_sec: (r = O(e, t)) != null ? r : void 0,
        location: i == null ? void 0 : W(i),
        max_additional_guests: e.allowPlusOne ? 1 : 0,
        hide_invitee_list: !1,
        call_link_media_type: o == null ? void 0 : z(o.mediaType),
        call_link_waiting_room_enabled: o == null ? void 0 : o.requireApproval,
        cover_image_handle:
          (a == null ? void 0 : a.kind) === "preset" ? a.handle : void 0,
        is_preset_image:
          (a == null ? void 0 : a.kind) === "preset" ? !0 : void 0,
        cover_image_blob:
          (a == null ? void 0 : a.kind) === "photo" ? a.base64Jpeg : void 0,
      };
    }
    function N(e, t, n, r, o) {
      var a = { event_id: e, last_updated_ts_sec: Math.floor(t / f) },
        i = r.name.trim();
      i !== n.name.trim() && (a.name = i);
      var l = r.description.trim();
      l !== n.description.trim() && (a.description = l === "" ? null : l);
      var s = r.startTsSec !== n.startTsSec;
      if (
        (s && (a.start_ts_sec = r.startTsSec),
        r.endTsSec !== n.endTsSec && (a.end_ts_sec = r.endTsSec),
        (s || I(r) !== I(n)) && (a.reminder_ts_sec = O(r, o)),
        !U(r.location, n.location))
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
      r.allowPlusOne !== n.allowPlusOne &&
        (a.max_additional_guests = r.allowPlusOne ? 1 : 0);
      var _ = r.callLink;
      if (!V(_, n.callLink) || (_ != null && s)) {
        var g;
        ((a.start_ts_sec = r.startTsSec),
          (a.call_link_media_type = _ == null ? null : z(_.mediaType)),
          (a.call_link_waiting_room_enabled =
            (g = _ == null ? void 0 : _.requireApproval) != null ? g : !1));
      }
      return G(r.cover) === G(n.cover)
        ? a
        : babelHelpers.extends({}, a, q(r.cover));
    }
    function M(e, t, n) {
      return Object.keys(N("", 0, e, t, n)).length > w;
    }
    var w = 2;
    function A(e, t, n) {
      return e.startTsSec === (n == null ? void 0 : n.startTsSec)
        ? null
        : e.startTsSec < t
          ? s.StartInPast
          : e.startTsSec - t > y * b
            ? s.StartTooFarAhead
            : null;
    }
    function F(e) {
      return new TextEncoder().encode(e).length;
    }
    function O(e, t) {
      var n = B(T(e, t));
      return n == null ? null : e.startTsSec - n;
    }
    function B(t) {
      return t === e.FifteenMinutes
        ? 15 * p
        : t === e.ThirtyMinutes
          ? 30 * p
          : t === e.OneHour
            ? 60 * p
            : t === e.OneDay
              ? b
              : t === e.Never
                ? null
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
    }
    function W(e) {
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
    function q(e) {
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
    function U(e, t) {
      return (
        (e == null ? void 0 : e.name) === (t == null ? void 0 : t.name) &&
        (e == null ? void 0 : e.address) === (t == null ? void 0 : t.address) &&
        (e == null ? void 0 : e.latitude) ===
          (t == null ? void 0 : t.latitude) &&
        (e == null ? void 0 : e.longitude) ===
          (t == null ? void 0 : t.longitude)
      );
    }
    function V(e, t) {
      return (
        (e == null ? void 0 : e.mediaType) ===
          (t == null ? void 0 : t.mediaType) &&
        (e == null ? void 0 : e.requireApproval) ===
          (t == null ? void 0 : t.requireApproval)
      );
    }
    function H(e, t) {
      return G(e) === G(t);
    }
    function G(e) {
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
    function z(e) {
      return e ===
        o("WAWebSharableEventStorageEnums").SharableEventCallLinkMediaType.Voice
        ? "AUDIO"
        : "VIDEO";
    }
    function j(e, t) {
      return e.cover == null && t != null
        ? babelHelpers.extends({}, e, { cover: t })
        : e;
    }
    function K(e) {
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
      (l.SHARABLE_EVENT_NAME_MAX_BYTES = u),
      (l.SHARABLE_EVENT_DESCRIPTION_MAX_BYTES = c),
      (l.SHARABLE_EVENT_DEFAULT_DURATION_SEC = d),
      (l.SHARABLE_EVENT_SCHEDULED_CALL_DURATION_SEC = m),
      (l.SHARABLE_EVENT_START_MAX_DAYS_AHEAD = y),
      (l.SHARABLE_EVENT_CALL_LINK_MAX_DAYS_AHEAD = C),
      (l.createSharableEventDraft = S),
      (l.createSharableEventScheduledCallDraft = R),
      (l.draftFromSharableEvent = L),
      (l.getDefaultSharableEventStartTsSec = E),
      (l.moveSharableEventDraftStart = k),
      (l.getSharableEventDraftReminder = I),
      (l.getSharableEventDraftUpcomingReminder = T),
      (l.isSharableEventReminderPast = D),
      (l.getSharableEventStoredReminder = x),
      (l.getSharableEventDraftErrors = $),
      (l.toCreateEventInput = P),
      (l.toUpdateEventInput = N),
      (l.hasSharableEventDraftChanges = M),
      (l.isSameSharableEventDraftLocation = U),
      (l.isSameSharableEventDraftCallLink = V),
      (l.isSameSharableEventDraftCover = H),
      (l.withSharableEventDefaultCover = j),
      (l.getSharableEventDraftCoverUrl = K));
  },
  98,
);
