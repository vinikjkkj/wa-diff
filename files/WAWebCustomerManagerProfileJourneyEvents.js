__d(
  "WAWebCustomerManagerProfileJourneyEvents",
  [
    "WAWebCustomerManagerProfileWamLogging",
    "WAWebCustomerManagerSMBUserJourneyTypes",
    "WAWebCustomerManagerWamLogging",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      entryPoint: o("WAWebWamEnumEntryPoint").ENTRY_POINT.CHAT_INFO_PAGE,
      stickyEntryPoint: !1,
      surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE.CONTACT_INFO,
    };
    function s(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { field: e },
        userActionTarget: "profile_field_edit_pencil",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function u(e, t) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { dismiss_method: t, field: e },
        userActionTarget: "profile_field_edit",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function c(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { field: e, reason: "invalid_format" },
        userActionTarget: "customer_manager_field_validation_blocked",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VALIDATION,
      });
    }
    function d(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { action: e },
        userActionTarget: "profile_source_dropdown",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function m(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { dismiss_method: e },
        userActionTarget: "note_edit",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function p(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        extraAttributes: { dismiss_method: e },
        userActionTarget: "contact_info_fields_nux",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function _(e) {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction(
        babelHelpers.extends(
          {},
          e != null ? { extraAttributes: { from_view: e } } : {},
          {
            userActionTarget: "edit_lists_pencil",
            userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
              .SMB_USER_ACTION_TYPE_ENUM.CLICK,
          },
        ),
      );
    }
    function f() {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        userActionTarget: "lists_intro_continue",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function g() {
      o("WAWebCustomerManagerProfileWamLogging").logProfileAction({
        userActionTarget: "profile_birthday_calendar",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function h(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: {
          ai_field_count: e,
          filled_field_count: t,
          has_ai_written_fields: e > 0,
        },
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_PROFILE_DRAWER,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    function y() {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_PROFILE_DRAWER,
        userActionTarget: o("WAWebCustomerManagerSMBUserJourneyTypes")
          .UserActionTarget.CLOSE_BUTTON,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function C(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: { change: n, field: e, prior_source: t },
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_PROFILE_DRAWER,
        userActionTarget: "customer_field_" + e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.EDIT,
      });
    }
    function b(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney(
        babelHelpers.extends({}, S(e), {
          extraAttributes: babelHelpers.extends({}, n, {
            change: E(n.change),
            field: R(t),
          }),
          userActionTarget: "customer_manager_field_save_click",
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.CLICK,
        }),
      );
    }
    function v(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney(
        babelHelpers.extends({}, S(e), {
          extraAttributes: babelHelpers.extends({}, n, {
            change: E(n.change),
            field: R(t),
            prior_source: L(n.prior_source),
            write_owner: "customer_profile",
          }),
          userActionTarget: "customer_manager_field_save_result",
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.API,
        }),
      );
    }
    function S(t) {
      return t == null
        ? e
        : {
            surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
              .CUSTOMER_MANAGER_PROFILE_DRAWER,
          };
    }
    function R(e) {
      return (function (e) {
        if (e === "dob") return "birthday";
        if (e === "acquisition_source") return "source";
        {
          var t = e;
          return t;
        }
      })(e);
    }
    function L(e) {
      return e === "ai"
        ? "ai"
        : e === "human"
          ? "manual"
          : e === "unknown"
            ? "unknown"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function E(e) {
      return e === "cleared"
        ? "clear"
        : e === "edited"
          ? "update"
          : e === "filled"
            ? "create"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function k(e) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: e,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_PROFILE_DRAWER,
        userActionTarget: "customer_manager_notes_save_click",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function I(e) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: e,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_PROFILE_DRAWER,
        userActionTarget: "customer_manager_notes_save_result",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.WRITE,
      });
    }
    function T(t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney(
        babelHelpers.extends({}, e, {
          extraAttributes: t,
          userActionTarget: "customer_manager_notes_save_click",
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.CLICK,
        }),
      );
    }
    function D(t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney(
        babelHelpers.extends({}, e, {
          extraAttributes: t,
          userActionTarget: "customer_manager_notes_save_result",
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.WRITE,
        }),
      );
    }
    ((l.clickProfileFieldEdit = s),
      (l.dismissProfileFieldEdit = u),
      (l.profileFieldValidationBlocked = c),
      (l.clickProfileSourceDropdown = d),
      (l.dismissNoteEdit = m),
      (l.dismissContactInfoFieldsNux = p),
      (l.clickEditListsPencil = _),
      (l.clickListsIntroContinueProfile = f),
      (l.clickProfileBirthdayCalendar = g),
      (l.viewProfileDrawer = h),
      (l.dismissProfileDrawer = y),
      (l.editCustomerField = C),
      (l.customerFieldSaveClick = b),
      (l.customerFieldSaveResult = v),
      (l.noteSaveClick = k),
      (l.noteSaveResult = I),
      (l.contactInfoNoteSaveClick = T),
      (l.contactInfoNoteSaveResult = D));
  },
  98,
);
