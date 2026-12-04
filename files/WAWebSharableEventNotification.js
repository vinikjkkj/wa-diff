__d(
  "WAWebSharableEventNotification",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBaseNotification",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebFbtCommon",
    "WAWebFrontendContactGetters",
    "WAWebLazyLoadedRetriable",
    "WAWebLidMigrationUtils",
    "WAWebNotificationIconUtils",
    "WAWebOpenSharableEventInviteNotSupportedModalAction",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventNotificationConstants",
    "WAWebSharableEventNotificationStrings",
    "WAWebSharableEventPageSource",
    "WAWebUserUtils",
    "WAWebWamEnumNotificationTypeEnum",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = (function (e) {
        function t(t) {
          var n,
            r = t.payload,
            a = t.type;
          return (
            (n = e.call(this) || this),
            (n.payload = r),
            (n.type = a),
            (n.senderWid =
              r.senderWidString != null
                ? o("WAWebWidFactory").createWid(r.senderWidString)
                : null),
            n
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.buildKey = function () {
            return (
              "sharable_event:" +
              o("WAWebSharableEventNotificationConstants").getIdentifierTag(
                this.type,
              ) +
              ":" +
              this.payload.eventId
            );
          }),
          (n.getBannerOptions = function () {
            var e,
              t,
              n = this;
            return {
              wid:
                (e = this.senderWid) != null
                  ? e
                  : o("WAWebUserUtils").getMeLidUserOrThrow(),
              title: this.computeTitle(),
              body:
                (t = o(
                  "WAWebSharableEventNotificationStrings",
                ).formatSharableEventBody(this.computeBody())) != null
                  ? t
                  : "",
              onClick: function () {
                return void m(n.type, n.payload);
              },
              doNotOpenChat: !0,
            };
          }),
          (n.getSenderContact = function () {
            var e,
              t = this.senderWid;
            if (t == null) return null;
            var n = o("WAWebLidMigrationUtils").shouldHaveAccountLid(t)
              ? o("WAWebLidMigrationUtils").toLid(t)
              : null;
            if (n != null) {
              var r = o("WAWebContactCollection").ContactCollection.get(n);
              if (r != null) return r;
            }
            var a = (e = o("WAWebLidMigrationUtils").toPn(t)) != null ? e : t;
            return o("WAWebContactCollection").ContactCollection.get(a);
          }),
          (n.computeTitle = function () {
            var e;
            if (
              this.type ===
                o("WAWebSharableEventNotificationConstants")
                  .SharableEventNotificationType.GuestJoinedWa &&
              this.payload.title === ""
            ) {
              var t;
              return (t = this.getSenderDisplayName()) != null
                ? t
                : r("WAWebFbtCommon")("WhatsApp").toString();
            }
            return this.type ===
              o("WAWebSharableEventNotificationConstants")
                .SharableEventNotificationType.Suspended
              ? s._(/*BTDS*/ "").toString()
              : o("WAWebSharableEventNotificationConstants").isSenderAttributed(
                    this.type,
                  )
                ? (e = this.getSenderDisplayName()) != null
                  ? e
                  : this.payload.title
                : this.payload.title;
          }),
          (n.computeBody = function () {
            var e,
              t = this.payload.body;
            return t.kind !== "guestJoinedWa"
              ? t
              : babelHelpers.extends({}, t, {
                  guestName:
                    (e = this.getSenderDisplayName()) != null ? e : t.guestName,
                });
          }),
          (n.getSenderDisplayName = function () {
            var e = this.getSenderContact(),
              t =
                e != null
                  ? o("WAWebFrontendContactGetters").getFormattedName(e)
                  : null;
            return t != null && t.length > 0 ? t : null;
          }),
          (n.getIcon = async function () {
            var e,
              t = this.senderWid;
            if (
              !o("WAWebSharableEventNotificationConstants").isSenderAttributed(
                this.type,
              ) ||
              t == null
            )
              return o("WAWebNotificationIconUtils").WHATSAPP_DEFAULT_ICON;
            var n = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
              t,
            );
            if (n != null)
              return o("WAWebNotificationIconUtils").getChatNotificationIcon(
                n,
                this.abortController.signal,
                o("WAWebNotificationIconUtils").USER_DEFAULT_ICON,
              );
            var r = this.getSenderContact();
            return o("WAWebNotificationIconUtils").getNotificationIconByWid(
              (e = r == null ? void 0 : r.id) != null ? e : t,
              this.abortController.signal,
              o("WAWebNotificationIconUtils").USER_DEFAULT_ICON,
            );
          }),
          (n.getChatKind = function () {
            return null;
          }),
          (n.getNotificationDeliveryWamEventData = async function () {
            return { uiNotificationType: c(this.type) };
          }),
          t
        );
      })(o("WAWebBaseNotification").WABaseNotification);
    function c(e) {
      return e ===
        o("WAWebSharableEventNotificationConstants")
          .SharableEventNotificationType.Update
        ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
            .EVENT_V2_UPDATE
        : e ===
            o("WAWebSharableEventNotificationConstants")
              .SharableEventNotificationType.Rsvp
          ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
              .EVENT_V2_RSVP
          : e ===
              o("WAWebSharableEventNotificationConstants")
                .SharableEventNotificationType.Delete
            ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
                .EVENT_V2_DELETE
            : e ===
                o("WAWebSharableEventNotificationConstants")
                  .SharableEventNotificationType.Reminder
              ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
                  .EVENT_V2_REMINDER
              : e ===
                  o("WAWebSharableEventNotificationConstants")
                    .SharableEventNotificationType.Suspended
                ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
                    .EVENT_V2_SUSPENDED
                : e ===
                    o("WAWebSharableEventNotificationConstants")
                      .SharableEventNotificationType.GuestJoinedWa
                  ? o("WAWebWamEnumNotificationTypeEnum").NOTIFICATION_TYPE_ENUM
                      .EVENT_V2_GUEST_JOINED
                  : e ===
                        o("WAWebSharableEventNotificationConstants")
                          .SharableEventNotificationType.Invite ||
                      e ===
                        o("WAWebSharableEventNotificationConstants")
                          .SharableEventNotificationType.InviteRemove
                    ? o("WAWebWamEnumNotificationTypeEnum")
                        .NOTIFICATION_TYPE_ENUM.OTHER
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    var d = r("WAWebLazyLoadedRetriable")(async function () {
      return r("JSResourceForInteraction")("WAWebOpenSharableEventPageAction")
        .__setRef("WAWebSharableEventNotification")
        .load();
    }, "WAWebOpenSharableEventPageAction");
    async function m(t, n) {
      if (!o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled()) {
        o(
          "WAWebOpenSharableEventInviteNotSupportedModalAction",
        ).openSharableEventInviteNotSupportedModal();
        return;
      }
      var a;
      try {
        a = await d();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sharable_event][notification] loading the Events tab failed",
              ])),
          )
          .catching(r("getErrorSafe")(t));
        return;
      }
      var i = a,
        l = i.closeSharableEventPage,
        s = i.openSharableEventHome,
        u = i.openSharableEventInEventsHome;
      if (
        t ===
        o("WAWebSharableEventNotificationConstants")
          .SharableEventNotificationType.Delete
      ) {
        (s(), l());
        return;
      }
      u(n.eventId, {
        source: o("WAWebSharableEventPageSource").SharableEventPageSource
          .Notification,
      });
    }
    l.WAWebSharableEventNotification = u;
  },
  226,
);
