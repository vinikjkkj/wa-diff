__d(
  "WAWebSharableEventUpdateRsvpJob",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebSharableEventServerClient",
    "WAWebSharableEventStoreInvitation",
    "WAWebSharableEventUpdateRsvpJobMutation.graphql",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebSharableEventUpdateRsvpJobMutation.graphql"));
    async function d(e, t, n) {
      var a,
        i = await o("WAWebSharableEventServerClient").mutateSharableEventServer(
          c,
          { input: babelHelpers.extends({ event_id: e }, m(t, n)) },
        ),
        l = i.reader,
        d = i.response,
        p =
          d == null || (a = d.event_update_rsvp) == null
            ? void 0
            : a.privacy_aware_invitation;
      if (p == null)
        throw r("err")(
          "[sharable_event] event_update_rsvp returned no invitation",
        );
      var _ = await o(
        "WAWebSharableEventStoreInvitation",
      ).storeSharableEventInvitation(e, l, p);
      if (_ == null) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[sharable_event][respond] sent eventId=",
              " response=",
              " but not stored: a newer invitation is stored",
            ])),
          e,
          t,
        );
        return;
      }
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[sharable_event][respond] sent eventId=",
            " response=",
            "",
          ])),
        e,
        t,
      ),
        o("WAWebBackendApi").frontendFireAndForget(
          "applySharableEventUpdate",
          o(
            "WAWebSharableEventStoreInvitation",
          ).toSharableEventInvitationUpdate(e, _),
        ));
    }
    function m(e, t) {
      return {
        rsvp_status: p(e),
        extra_guest_count: e === "going_with_guest" ? (t != null ? t : 1) : 0,
      };
    }
    function p(e) {
      return e === "going" || e === "going_with_guest"
        ? "GOING"
        : e === "maybe"
          ? "MAYBE"
          : e === "not_going"
            ? "NOT_GOING"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.updateSharableEventRsvp = d), (l.toSharableEventRsvpInput = m));
  },
  98,
);
