__d(
  "WAWebOpenSharableEventFromLinkAction",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebCmd",
    "WAWebDrawerManagerGlobalContext",
    "WAWebJidToWid",
    "WAWebOpenSharableEventDetailsAction",
    "WAWebOpenSharableEventInviteNotSupportedModalAction",
    "WAWebOpenSharableEventPageAction",
    "WAWebSharableEventFailureLogger",
    "WAWebSharableEventGatingUtils",
    "WAWebSharableEventLinkDialogs.react",
    "WAWebSharableEventLinkPreview",
    "WAWebSharableEventLinkPreviewJob",
    "WAWebSharableEventPageSource",
    "WAWebSharableEventServerError",
    "WAWebSharableEventViewerState",
    "WDSDialogBridge",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 300,
      c = 0,
      d = null;
    async function m(e, t) {
      var n;
      if (
        !o(
          "WAWebSharableEventGatingUtils",
        ).isEventsV2OnCompanionEnabledForAction("open-link")
      ) {
        o(
          "WAWebOpenSharableEventInviteNotSupportedModalAction",
        ).openSharableEventInviteNotSupportedModal();
        return;
      }
      var r =
        t != null && !o("WAWebChatGetters").getIsNewsletter(t) ? t : void 0;
      if (p(r)) {
        var a = ++c;
        (n = d) == null || n.close();
        var i = y(a, r);
        d = i;
        var l;
        try {
          l = await o(
            "WAWebSharableEventLinkPreviewJob",
          ).fetchSharableEventLinkPreview(e);
        } catch (t) {
          if ((i.close(), c !== a || !p(r))) return;
          g(e, t, r);
          return;
        }
        (i.close(), !(c !== a || !p(r)) && _(l, e, r));
      }
    }
    function p(e) {
      return (
        e == null || o("WAWebChatCollection").ChatCollection.getActive() === e
      );
    }
    function _(t, n, r) {
      var a = t.event,
        i = t.hasViewerInvitation,
        l =
          a.creatorLid != null &&
          o("WAWebSharableEventViewerState").isSharableEventHostedByViewer(
            o("WAWebJidToWid").lidUserJidToUserLid(a.creatorLid),
          ),
        s = i || l;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[sharable_event][open-link] opening eventId=",
              " invited=",
              "",
            ])),
          a.eventId,
          String(s),
        ),
        r != null)
      ) {
        o("WAWebOpenSharableEventDetailsAction").openSharableEventDetails(
          a.eventId,
          {
            source: o("WAWebSharableEventPageSource").SharableEventPageSource
              .EventLink,
            onDrawerIdAssigned: function (i) {
              (f(i, r, a.eventId),
                s ||
                  o(
                    "WAWebSharableEventLinkPreview",
                  ).showSharableEventLinkPreview(t, n));
            },
          },
        );
        return;
      }
      (s ||
        o("WAWebSharableEventLinkPreview").showSharableEventLinkPreview(t, n),
        o("WAWebOpenSharableEventPageAction").openSharableEventInEventsHome(
          a.eventId,
          {
            source: o("WAWebSharableEventPageSource").SharableEventPageSource
              .EventLink,
          },
        ));
    }
    function f(e, t, n) {
      var r = C(t, function () {
          var t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "right",
          );
          t != null && t.isCurrentDrawer(e) && t.closeDrawer(e);
        }),
        a = o("WAWebSharableEventLinkPreview").retainSharableEventLinkPreview(
          n,
        ),
        i = function () {
          (r(), a());
        };
      o("WAWebDrawerManagerGlobalContext").registerDrawerExit(e, i) || i();
    }
    function g(e, t, n) {
      var r = o("WAWebSharableEventServerError").getSharableEventError(t),
        a = r.kind;
      if (h(a)) {
        (o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[sharable_event][open-link] link unavailable kind=",
              "",
            ])),
          a,
        ),
          o(
            "WAWebSharableEventLinkDialogs.react",
          ).openSharableEventLinkUnavailableDialog());
        return;
      }
      (o("WAWebSharableEventFailureLogger").logSharableEventFailure(
        "open-link",
        t,
      ),
        o(
          "WAWebSharableEventLinkDialogs.react",
        ).openSharableEventLinkFailedDialog(function () {
          m(e, n);
        }));
    }
    function h(e) {
      return (
        e ===
          o("WAWebSharableEventServerError").SharableEventErrorKind
            .Unavailable ||
        e ===
          o("WAWebSharableEventServerError").SharableEventErrorKind
            .Validation ||
        e ===
          o("WAWebSharableEventServerError").SharableEventErrorKind.Unauthorized
      );
    }
    function y(e, t) {
      var n = function () {
          (c === e && c++, a.close());
        },
        r = b(n),
        o = t != null ? C(t, n) : null,
        a = {
          close: function () {
            (o == null || o(), r.close(), d === a && (d = null));
          },
        };
      return a;
    }
    function C(e, t) {
      var n = function (r) {
          var n = r.chat;
          e.id.equals(n.id) || t();
        },
        r = function (r) {
          e.id.equals(r.id) && t();
        };
      return (
        o("WAWebCmd").Cmd.on("open_chat", n),
        o("WAWebCmd").Cmd.on("close_chat", r),
        o("WAWebCmd").Cmd.on("close_active_chat", t),
        function () {
          (o("WAWebCmd").Cmd.off("open_chat", n),
            o("WAWebCmd").Cmd.off("close_chat", r),
            o("WAWebCmd").Cmd.off("close_active_chat", t));
        }
      );
    }
    function b(e) {
      var t = !1,
        n = self.setTimeout(function () {
          ((t = !0),
            o(
              "WAWebSharableEventLinkDialogs.react",
            ).openSharableEventLinkLoadingDialog(function () {
              ((t = !1), o("WDSDialogBridge").closeWDSDialog(), e());
            }));
        }, u);
      return {
        close: function () {
          (self.clearTimeout(n),
            t && ((t = !1), o("WDSDialogBridge").closeWDSDialog()));
        },
      };
    }
    l.openSharableEventFromLink = m;
  },
  98,
);
