__d(
  "WAWebSetSubjectGroupAction",
  [
    "fbt",
    "Promise",
    "WAFilteredCatch",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBoolFunc",
    "WAWebCommunitySubjectChangePopups.react",
    "WAWebFbtCommon",
    "WAWebGetMaybeChatById",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupModifyInfoJob",
    "WAWebGroupSettingsService",
    "WAWebGroupType",
    "WAWebMiscErrors",
    "WAWebStateUtils",
    "WAWebToastManager",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m = d || (d = o("react"));
    function p(e, t, n, r) {
      return (
        t === void 0 && (t = ""),
        n === void 0 &&
          (n = o("WDSDialogBridge").captureWDSDialogRequestCheckpoint()),
        _(
          o("WAWebStateUtils").unproxy(e),
          t,
          void 0,
          n,
          r == null ? void 0 : r.showsProgress,
        )
      );
    }
    function _(t, a, i, l, d) {
      (i === void 0 && (i = o("WAWebActionToast.react").genId()),
        l === void 0 &&
          (l = o("WDSDialogBridge").captureWDSDialogRequestCheckpoint()),
        d === void 0 && (d = !0));
      var p = a.trim();
      if (!p)
        return (c || (c = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      if (
        o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(t.groupMetadata) !==
          o("WAWebGroupType").GroupType.COMMUNITY &&
        p === t.contact.name
      )
        return (c || (c = n("Promise"))).reject(
          new (o("WAWebMiscErrors").ActionError)(),
        );
      var f = (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupSettingsService").GroupSettingsService,
              ).setGroupSubject
            : o("WAWebGroupModifyInfoJob").setGroupSubject
        )(t.id, p),
        g = t.contact.name,
        h;
      o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(t.groupMetadata) ===
      o("WAWebGroupType").GroupType.COMMUNITY
        ? (h = new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ "")))
        : (h = new (o("WAWebActionToast.react").ActionType)(s._(/*BTDS*/ "")));
      var y = s._(/*BTDS*/ ""),
        C = f
          .then(function () {
            if (
              o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
                t.groupMetadata,
              ) === o("WAWebGroupType").GroupType.COMMUNITY
            )
              return new (o("WAWebActionToast.react").ActionType)(
                s._(/*BTDS*/ "", [s._param("community", p)]),
              );
            var e = g.trim() === "";
            return new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ "", [s._param("subject", p)]),
              e
                ? null
                : {
                    actionText: s._(/*BTDS*/ ""),
                    actionHandler: function () {
                      return _(t, g, i);
                    },
                  },
            );
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebBackendErrors").ServerStatusCodeError,
              function (a) {
                if (
                  o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
                    t.groupMetadata,
                  ) === o("WAWebGroupType").GroupType.COMMUNITY
                ) {
                  if (a.status === 530) {
                    if (l()) {
                      o(
                        "WAWebCommunitySubjectChangePopups.react",
                      ).openCommunitySubjectHalfSuccessErrorPopup(t.id);
                      return;
                    }
                    return new (o("WAWebActionToast.react").ActionType)(
                      o(
                        "WAWebCommunitySubjectChangePopups.react",
                      ).getCommunitySubjectHalfSuccessErrorTitle(),
                      {
                        actionText: r("WAWebFbtCommon")("Try again"),
                        actionHandler: function () {
                          var r = o("WAWebGetMaybeChatById").getMaybeChatById(
                            t.id,
                          );
                          return r == null
                            ? (c || (c = n("Promise"))).resolve(!1)
                            : _(r, r.contact.name).catch(function (t) {
                                return (
                                  o("WALogger").WARN(
                                    e ||
                                      (e =
                                        babelHelpers.taggedTemplateLiteralLoose(
                                          [
                                            "community_subject_popup:retry failed",
                                          ],
                                        )),
                                  ),
                                  !1
                                );
                              });
                        },
                      },
                    );
                  } else if (a.status >= 400)
                    return new (o("WAWebActionToast.react").ActionType)(y);
                }
                if (a.status >= 400)
                  return new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ ""),
                  );
              },
            ),
          )
          .catch(function (e) {
            return (
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "models:chat:setSubject dropped",
                  ])),
              ),
              o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
                t.groupMetadata,
              ) === o("WAWebGroupType").GroupType.COMMUNITY
                ? new (o("WAWebActionToast.react").ActionType)(y)
                : new (o("WAWebActionToast.react").ActionType)(
                    s._(/*BTDS*/ ""),
                    {
                      actionText: s._(/*BTDS*/ ""),
                      actionHandler: function () {
                        return _(t, p, i);
                      },
                    },
                  )
            );
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          m.jsx(o("WAWebActionToast.react").ActionToast, {
            id: i,
            initialAction: d ? h : null,
            pendingAction: C,
          }),
        ),
        f
          .then(o("WAWebBoolFunc").returnTrue)
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebBackendErrors").ServerStatusCodeError,
              o("WAWebBoolFunc").returnFalse,
            ),
          )
      );
    }
    l.setGroupSubject = p;
  },
  226,
);
