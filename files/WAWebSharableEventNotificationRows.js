__d(
  "WAWebSharableEventNotificationRows",
  ["WAWebSharableEventServerRows", "WAWebSharableEventStorageEnums"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t;
      return o("WAWebSharableEventServerRows").toSharableEventMetadata({
        id: e.event_id,
        name: e.event_name,
        description: e.description,
        status: e.event_status,
        created_ts_sec: e.created_ts_sec,
        last_updated_ts_usec: e.event_updated_ts_usec,
        start_ts_sec: e.start_ts_sec,
        end_ts_sec: e.end_ts_sec,
        reminder_ts_sec: e.reminder_ts_sec,
        max_additional_guests: e.max_additional_guests,
        creator_lid: e.creator_lid,
        location: e.location,
        call_link: e.call_link,
        cover_image_handle: (t = e.cover_image) == null ? void 0 : t.handle,
        cover_image:
          e.cover_image == null
            ? null
            : {
                uri: e.cover_image.uri,
                is_preset_image: e.cover_image.is_preset_image,
              },
      });
    }
    function s(e, t) {
      return {
        eventId: e.event_id,
        inviteeLid: t,
        rsvpStatus: o("WAWebSharableEventStorageEnums")
          .SharableEventStoredRsvpStatus.NoResponse,
        isWaUser: !0,
        extraGuestCount: 0,
        createdTsSec: 0,
        lastUpdatedTsUsec: 0,
      };
    }
    ((l.toSharableEventMetadataFromNotification = e),
      (l.toSelfInviteeFromNotification = s));
  },
  98,
);
