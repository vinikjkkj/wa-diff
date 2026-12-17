__d(
  "WAWebOpenHarmfulFileWarning",
  [
    "WALogger",
    "WAResolvable",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebDangerousFileOpenStatsV2WamEvent",
    "WAWebHarmfulFileWarningGate",
    "WAWebHarmfulFileWarningModal.react",
    "WAWebModalManager",
    "WAWebWamEnumHarmfulFileWarningClickthroughAction",
    "WAWebWamEnumHarmfulFileWarningSenderRelationship",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = null;
    async function d(t, n) {
      var a = o("WAWebABProps").getABPropConfigValue(
          "harmful_file_dialog_logging",
        )
          ? m(t)
          : null,
        i = function (n) {
          a != null &&
            a
              .then(function (e) {
                return new (o(
                  "WAWebDangerousFileOpenStatsV2WamEvent",
                ).DangerousFileOpenStatsV2WamEvent)({
                  harmfulFileWarningClickthroughAction: n,
                  harmfulFileWarningSenderRelationship: e,
                }).commit();
              })
              .catch(function (t) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "harmful-file warning clickthrough event not logged",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("harmful-file-warning-clickthrough-log-failed");
              });
        },
        l = new (o("WAResolvable").Resolvable)(),
        s = !1,
        d = function () {
          return l.resolve(!1);
        },
        p = function (t) {
          t === "modal" && l.resolve(!1);
        };
      (o("WAWebModalManager").ModalManager.on("close_modal", d),
        o("WAWebModalManager").ModalManager.on("slot_unmounted", p),
        (c = l),
        o("WAWebModalManager").ModalManager.setForceRequestFocusMedia(
          !1,
          "media",
        ));
      try {
        (o("WAWebModalManager").ModalManager.open(
          u.jsx(r("WAWebHarmfulFileWarningModal.react"), {
            confirmText: n,
            learnMoreUrl: o(
              "WAWebHarmfulFileWarningGate",
            ).getHarmfulFileLearnMoreUrl(),
            onCancel: function () {
              ((s = !0),
                i(
                  o("WAWebWamEnumHarmfulFileWarningClickthroughAction")
                    .HARMFUL_FILE_WARNING_CLICKTHROUGH_ACTION.CANCEL,
                ),
                o("WAWebModalManager").closeModalManager());
            },
            onLearnMore: function () {
              return i(
                o("WAWebWamEnumHarmfulFileWarningClickthroughAction")
                  .HARMFUL_FILE_WARNING_CLICKTHROUGH_ACTION.LEARN_MORE,
              );
            },
            onUnmount: d,
            onOpen: function () {
              ((s = !0),
                i(
                  o("WAWebWamEnumHarmfulFileWarningClickthroughAction")
                    .HARMFUL_FILE_WARNING_CLICKTHROUGH_ACTION.OPEN,
                ),
                l.resolve(!0),
                o("WAWebModalManager").closeModalManager());
            },
          }),
        ),
          i(
            o("WAWebWamEnumHarmfulFileWarningClickthroughAction")
              .HARMFUL_FILE_WARNING_CLICKTHROUGH_ACTION.DIALOG_OPEN,
          ));
        var _ = await l.promise;
        return (
          !_ &&
            !s &&
            i(
              o("WAWebWamEnumHarmfulFileWarningClickthroughAction")
                .HARMFUL_FILE_WARNING_CLICKTHROUGH_ACTION.DIALOG_DISMISSED,
            ),
          _
        );
      } finally {
        (o("WAWebModalManager").ModalManager.off("close_modal", d),
          o("WAWebModalManager").ModalManager.off("slot_unmounted", p),
          c === l &&
            ((c = null),
            o("WAWebModalManager").ModalManager.setForceRequestFocusMedia(
              null,
              "media",
            )));
      }
    }
    async function m(e) {
      try {
        if (
          e != null &&
          (await o("WAWebApiContact").isAddressBookContact(
            o("WAWebWidToJid").widToUserJid(
              o("WAWebWidFactory").asUserWidOrThrow(e),
            ),
          ))
        )
          return o("WAWebWamEnumHarmfulFileWarningSenderRelationship")
            .HARMFUL_FILE_WARNING_SENDER_RELATIONSHIP.CONTACT;
      } catch (e) {}
      return o("WAWebWamEnumHarmfulFileWarningSenderRelationship")
        .HARMFUL_FILE_WARNING_SENDER_RELATIONSHIP.NON_CONTACT;
    }
    l.openHarmfulFileWarning = d;
  },
  98,
);
