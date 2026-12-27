__d(
  "GenericAssignAssetDialogAssetListContainer.brands",
  [
    "fbt",
    "AppLogger.brands",
    "AssignAssetStrings.brands",
    "BusinessObjectConstantNames",
    "BusinessSettingsVerticalFlexGrowItem.brands.react",
    "BusinessSettingsVerticalFlexLayout.brands.react",
    "CurrentBusinessUser",
    "FluxContainer",
    "GenericAssetsFilterList.react",
    "GenericAssignAssetDialogColumnHeader.brands.react",
    "GenericAssignAssetDialogConfig",
    "GeoBaseText.react",
    "GeoFlexbox.react",
    "GeoScrollableArea.react",
    "NoTaskPermissionSection.brands.react",
    "TasksPermissionsSection.brands.react",
    "URI",
    "XBusinessSettingsControllerRouteBuilder",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = 420,
      m = {
        emptyView: { height: "x71tywe", width: "xh8yej3", $$css: !0 },
        scrollableArea: { maxHeight: "x1jcbksy", $$css: !0 },
      };
    function p(e) {
      var t = e.typedExtraData,
        n = e.useShortWidth;
      return c.createElement(
        "div",
        babelHelpers.extends(
          {},
          {
            0: {},
            2: { className: "x1wf8ed1" },
            1: { className: "x1u2d2a2" },
            3: { className: "x1u2d2a2" },
          }[(!n << 1) | (!!n << 0)],
          { key: e.assetType },
        ),
        c.jsxs(r("BusinessSettingsVerticalFlexLayout.brands.react"), {
          children: [
            c.jsx("div", {
              className: "x1b8hkax x18b5jzi x1lun4ml",
              children: c.jsx(
                r("GenericAssignAssetDialogColumnHeader.brands.react"),
                {
                  title:
                    e.title == null
                      ? o("AssignAssetStrings.brands")
                          .SELECT_ASSET_SECTION_TITLE
                      : e.title,
                },
              ),
            }),
            c.jsx(r("BusinessSettingsVerticalFlexGrowItem.brands.react"), {
              children: c.jsx(r("GenericAssetsFilterList.react"), {
                assetStore: e.assetStore,
                assetType: e.assetType,
                defaultFilterSet: e.defaultFilterSet,
                eligibleForInvitedUserFlow: e.eligibleForInvitedUserFlow,
                fromID: e.fromID,
                fromInviteUserDialog: e.fromInviteUserDialog,
                loggerOptions: e.loggerOptions,
                targetSharingInfo: e.targetSharingInfo,
                targetType: e.targetType,
                typedExtraData: t,
                userNotEligibleDeveloper: e.userNotEligibleDeveloper,
              }),
            }),
          ],
        }),
      );
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(t) {
      var n = o("GenericAssignAssetDialogConfig").getIsEnableSelectRole(
        t.targetType,
        t.assetType,
      );
      if (n) {
        var a,
          i = { typedExtraData: t.typedExtraData };
        t.assetType === r("BusinessObjectConstantNames").ASSET_TYPE.PAGE &&
          (i.typedExtraData = babelHelpers.extends({}, i.typedExtraData, {
            useProfilePlusPerms:
              t.targetType !==
              r("BusinessObjectConstantNames").ASSET_TYPE.BRAND,
            isDelegatePage: !t.classicPagesSelected,
          }));
        var l = new (e || (e = r("URI")))(
            r("XBusinessSettingsControllerRouteBuilder")
              .buildUri({
                tab: "partners",
                business_id:
                  (a = r("CurrentBusinessUser").business_id) != null
                    ? a
                    : void 0,
              })
              .setSubDomain("business"),
          ),
          u = s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              c.jsx("a", {
                href: l.toString(),
                target: "_blank",
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        return c.jsx(
          "div",
          {
            className: "GenericAssignAssetDialogAssetListContainer/root2",
            children: c.jsxs(
              r("BusinessSettingsVerticalFlexLayout.brands.react"),
              {
                children: [
                  c.jsx("div", {
                    className: "x1b8hkax x18b5jzi x1lun4ml",
                    children: c.jsx(
                      r("GenericAssignAssetDialogColumnHeader.brands.react"),
                      {
                        title:
                          t.title == null
                            ? o("AssignAssetStrings.brands")
                                .ASSIGN_PERMISSIONS_SECTION_TITLE
                            : t.title,
                        tooltip: u,
                      },
                    ),
                  }),
                  c.jsx(
                    r("BusinessSettingsVerticalFlexGrowItem.brands.react"),
                    {
                      children: c.jsx(r("GeoScrollableArea.react"), {
                        direction: "vertical",
                        withBottomShadow: !0,
                        xstyle: m.scrollableArea,
                        children: c.jsx(
                          r("TasksPermissionsSection.brands.react"),
                          {
                            assetTypesForTasks: [t.assetType],
                            fromInviteUserDialog: t.fromInviteUserDialog,
                            isInvitedUser: t.isInvitedUser,
                            isSparkPermissions: t.isSparkPermissions,
                            loggerOptions: t.loggerOptions,
                            typedExtraData: i.typedExtraData,
                            userNotEligibleDeveloper:
                              t.userNotEligibleDeveloper,
                          },
                        ),
                      }),
                    },
                  ),
                ],
              },
            ),
          },
          t.assetType,
        );
      }
      var d = o("GenericAssignAssetDialogConfig").getNoUserPermissionMessage(
        t.targetType,
        t.assetType,
      );
      return c.jsx(r("NoTaskPermissionSection.brands.react"), { message: d });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    var f = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.state = { isEmpty: !0, isLoading: !0 }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        (babelHelpers.inheritsLoose(t, e),
          (t.getStores = function (t) {
            return [t.assetStore];
          }),
          (t.calculateState = function (t, n) {
            var e = n.assetStore.getFirstX(n.fromID, null, null, 1);
            return { isEmpty: e ? e.size === 0 : !0, isLoading: e == null };
          }));
        var n = t.prototype;
        return (
          (n.$1 = function () {
            return o(
              "GenericAssignAssetDialogConfig",
            ).shouldShowPermissionSection(
              this.props.targetType,
              this.props.assetType,
            );
          }),
          (n.onAssetTypeChange = function (t) {
            r("AppLogger.brands").logForAnalytics(
              r("AppLogger.brands").CATEGORY.ADD_NEW_EMPLOYEE_V2,
              "assign_assets_type_nav_click",
              { assetType: t },
            );
          }),
          (n.renderEmptyView = function () {
            return c.jsxs(r("GeoFlexbox.react"), {
              alignItems: "center",
              direction: "column",
              justifyContent: "center",
              xstyle: m.emptyView,
              children: [
                c.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "value",
                  weight: "bold",
                  children: s._(/*BTDS*/ "", [
                    s._param(
                      "asset type name",
                      o("GenericAssignAssetDialogConfig").getDisplayAssetType(
                        this.props.assetType,
                      ),
                    ),
                  ]),
                }),
                c.jsx(r("GeoBaseText.react"), {
                  color: "placeholder",
                  size: "value",
                  weight: "bold",
                  children: s._(/*BTDS*/ ""),
                }),
              ],
            });
          }),
          (n.render = function () {
            var e,
              t = this.state,
              n = t.isEmpty,
              o = t.isLoading;
            if (n && !o) return this.renderEmptyView();
            var a = c.jsx(p, {
                assetStore: this.props.assetStore,
                assetType: this.props.assetType,
                classicPagesSelected: this.props.classicPagesSelected,
                defaultFilterSet: this.props.defaultFilterSet,
                eligibleForInvitedUserFlow:
                  this.props.eligibleForInvitedUserFlow,
                fromID: this.props.fromID,
                fromInviteUserDialog: this.props.fromInviteUserDialog,
                isSparkPermissions: this.props.isSparkPermissions,
                loggerOptions: this.props.loggerOptions,
                targetSharingInfo: this.props.targetSharingInfo,
                targetType: this.props.targetType,
                title: this.props.assetListSectionTitle,
                typedExtraData: this.props.typedExtraData,
                useShortWidth: this.$1(),
                userNotEligibleDeveloper: this.props.userNotEligibleDeveloper,
              }),
              i = c.jsx(_, {
                assetType: this.props.assetType,
                classicPagesSelected:
                  (e = this.props.classicPagesSelected) != null ? e : !1,
                eligibleForInvitedUserFlow:
                  this.props.eligibleForInvitedUserFlow,
                fromInviteUserDialog: this.props.fromInviteUserDialog,
                isSparkPermissions: this.props.isSparkPermissions,
                loggerOptions: this.props.loggerOptions,
                targetType: this.props.targetType,
                title: this.props.taskPermissionSectionTitle,
                typedExtraData: this.props.typedExtraData,
                userNotEligibleDeveloper: this.props.userNotEligibleDeveloper,
              });
            return c.jsxs(r("GeoFlexbox.react"), {
              defaultMinSize: "auto",
              children: [a, i],
            });
          }),
          t
        );
      })(c.Component),
      g = r("FluxContainer").create(f, { withProps: !0 });
    l.default = g;
  },
  226,
);
