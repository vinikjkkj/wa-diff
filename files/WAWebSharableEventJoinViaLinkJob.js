__d(
  "WAWebSharableEventJoinViaLinkJob",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebDBSharableEventMetadata",
    "WAWebSharableEventJoinViaLinkJobMutation.graphql",
    "WAWebSharableEventServerClient",
    "WAWebSharableEventServerRows",
    "WAWebSharableEventStoreInvitation",
    "WAWebSharableEventUpdateRsvpJob",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebSharableEventJoinViaLinkJobMutation.graphql"));
    async function c(e, t, n) {
      var a = await o(
          "WAWebSharableEventServerClient",
        ).mutateSharableEventServer(u, {
          input: babelHelpers.extends(
            { link_token: e },
            o("WAWebSharableEventUpdateRsvpJob").toSharableEventRsvpInput(t, n),
          ),
        }),
        i = a.reader,
        l = a.response,
        c = l == null ? void 0 : l.xwa_event_join_via_link,
        d = c == null ? void 0 : c.privacy_aware_event,
        m =
          d == null
            ? null
            : o("WAWebSharableEventServerRows").readSharableEventMetadata(i, d);
      if (m == null)
        throw r("err")(
          "[sharable_event] xwa_event_join_via_link returned no event",
        );
      var p = m.eventId,
        _ = await o(
          "WAWebDBSharableEventMetadata",
        ).upsertSharableEventMetadataIfNewer([m], { insertMissing: !0 }),
        f = _[0],
        g = c == null ? void 0 : c.privacy_aware_invitation,
        h =
          g == null
            ? null
            : await o(
                "WAWebSharableEventStoreInvitation",
              ).storeSharableEventInvitation(p, i, g);
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[sharable_event][join-via-link] joined eventId=",
              " response=",
              "",
            ])),
          p,
          t,
        ),
        h != null
          ? o("WAWebBackendApi").frontendFireAndForget(
              "applySharableEventUpdate",
              o(
                "WAWebSharableEventStoreInvitation",
              ).toSharableEventInvitationUpdate(p, h),
            )
          : f != null &&
            o("WAWebBackendApi").frontendFireAndForget(
              "applySharableEventUpdate",
              { events: [f.row] },
            ),
        p
      );
    }
    l.joinSharableEventViaLink = c;
  },
  98,
);
