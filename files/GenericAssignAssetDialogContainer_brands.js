__d(
  "GenericAssignAssetDialogContainer.brands",
  [
    "fbt",
    "AdsGenericFilter",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterSet",
    "BMListViewInteractionAugLEvent",
    "BusinessManagerAugmentedLogger",
    "BusinessObjectConstantNames",
    "CoreInteractionButtonAugLEvent",
    "CoreViewModalAugLEvent",
    "CoreViewModalEndedAugLEvent",
    "GenericAssignAssetDialogAssetListContainer.brands",
    "GenericAssignAssetDialogConfig",
    "GenericAssignAssetDialogTypeNavV2.brands",
    "GeoFlexbox.react",
    "GeoGlimmer.react",
    "GeoModal.react",
    "PermissionActions.brands",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 650,
      d = 900,
      m = "is_classic_page",
      p = (function (e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (t = e.call.apply(e, [this].concat(a)) || this),
            (t.state = {
              showPermissionSection: o(
                "GenericAssignAssetDialogConfig",
              ).shouldShowPermissionSection(
                t.props.targetType,
                t.props.assetTypeList[0],
              ),
              loggerFocusSession: null,
              selectedAssetType: t.props.assetTypeList[0],
              isClassicPagesSelected: !1,
            }),
            (t.onPageSectionChange = function (e) {
              t.setState({ isClassicPagesSelected: e });
            }),
            (t.onAssetTypeChange = function (e) {
              (e === r("BusinessObjectConstantNames").ASSET_TYPE.PAGE &&
                t.onPageSectionChange(!1),
                t.props.onAssetTypeChange && t.props.onAssetTypeChange(e),
                t.props.loggerOptions &&
                  r("BusinessManagerAugmentedLogger").logDiscreteEvent(
                    r("BMListViewInteractionAugLEvent").create(
                      t.props.loggerOptions.sectionKey + "_list_asset",
                      { target: e },
                    ),
                  ),
                t.setState({
                  showPermissionSection: o(
                    "GenericAssignAssetDialogConfig",
                  ).shouldShowPermissionSection(t.props.targetType, e),
                  selectedAssetType: e,
                }));
            }),
            (t.$3 = function () {
              var e = "focus_cancel";
              (r("BusinessManagerAugmentedLogger").logDiscreteEvent(
                r("CoreInteractionButtonAugLEvent").create(e, {}),
              ),
                t.props.onCancel());
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.componentDidMount = function () {
            var e,
              t,
              n = this.props.defaultSelectedPermissions;
            n &&
              n.forEach(function (e, t) {
                return o("PermissionActions.brands").updatePermissionSelection(
                  t,
                  e,
                );
              });
            var a =
                (e = this.props.loggerOptions) == null ? void 0 : e.sectionKey,
              i =
                (t = this.props.loggerOptions) == null
                  ? void 0
                  : t.ignoreFocusEvents;
            if (a && !i) {
              var l = r("BusinessManagerAugmentedLogger").logSessionEvent(
                r("CoreViewModalAugLEvent").create(a, {}),
              );
              this.setState({ loggerFocusSession: l });
            }
          }),
          (n.componentWillUnmount = function () {
            var e,
              t,
              n = this.state.loggerFocusSession,
              o =
                (e = this.props.loggerOptions) == null ? void 0 : e.sectionKey,
              a =
                (t = this.props.loggerOptions) == null
                  ? void 0
                  : t.ignoreFocusEvents;
            n &&
              o &&
              !a &&
              (r("BusinessManagerAugmentedLogger").logSessionEndedEvent(
                r("CoreViewModalEndedAugLEvent").create(o, {}),
                n,
              ),
              this.setState({ loggerFocusSession: null }));
          }),
          (n.$1 = function (t) {
            return o("GenericAssignAssetDialogConfig").getAssetStore(
              this.props.targetType,
              t,
            );
          }),
          (n.$2 = function (t, n) {
            var e;
            return ((e = this.props.asset) == null ? void 0 : e.assetType) ===
              r("BusinessObjectConstantNames").ASSET_TYPE
                .ADVANCED_ANALYTICS_INSTANCE &&
              [
                r("BusinessObjectConstantNames").ASSET_TYPE.AD_ACCOUNT,
                r("BusinessObjectConstantNames").ASSET_TYPE.APP,
                r("BusinessObjectConstantNames").ASSET_TYPE
                  .OFFLINE_CONVERSION_DATA_SET,
                r("BusinessObjectConstantNames").ASSET_TYPE.PIXEL,
              ].includes(t)
              ? new (r("AdsGenericFilterSet"))([
                  new (r("AdsGenericFilter"))(
                    new (r("AdsGenericFilterField"))(
                      "is_advanced_analytics",
                      r("AdsGenericFilterFieldType").BOOLEAN,
                    ),
                    "EQUAL",
                    !0,
                  ),
                ])
              : t !== r("BusinessObjectConstantNames").ASSET_TYPE.PAGE
                ? null
                : new (r("AdsGenericFilterSet"))([
                    new (r("AdsGenericFilter"))(
                      new (r("AdsGenericFilterField"))(
                        m,
                        r("AdsGenericFilterFieldType").BOOLEAN,
                      ),
                      "EQUAL",
                      n,
                    ),
                  ]);
          }),
          (n.showLeftNav = function () {
            return u.jsx(r("GeoFlexbox.react"), {
              alignItems: "start",
              defaultMinSize: "auto",
              direction: "column",
              justifyContent: "start",
              wrap: "nowrap",
              children: u.jsx(r("GenericAssignAssetDialogTypeNavV2.brands"), {
                assetTypeList: this.props.assetTypeList,
                businessID: this.props.businessID,
                extraInfoForAssetType: this.props.extraInfoForAssetType,
                infoComponent: this.props.infoComponent,
                isClassicPagesSelected: this.state.isClassicPagesSelected,
                onAssetTypeChange: this.onAssetTypeChange,
                onPageSectionChange: this.onPageSectionChange,
                selectedAssetType: this.state.selectedAssetType,
                targetType: this.props.targetType,
                title: this.props.assetTypeSelectSectionTitle,
                tooltip: this.props.tooltip,
              }),
            });
          }),
          (n.showRightDetail = function () {
            return u.jsx(
              r("GenericAssignAssetDialogAssetListContainer.brands"),
              {
                assetListSectionTitle: this.props.assetListSectionTitle,
                assetStore: this.$1(this.state.selectedAssetType),
                assetType: this.state.selectedAssetType,
                classicPagesSelected: this.state.isClassicPagesSelected,
                defaultFilterSet: this.$2(
                  this.state.selectedAssetType,
                  this.state.isClassicPagesSelected,
                ),
                eligibleForInvitedUserFlow:
                  this.props.eligibleForInvitedUserFlow,
                fromID: this.props.businessID,
                fromInviteUserDialog: this.props.fromInviteUserDialog,
                isSparkPermissions: this.props.isSparkPermissions === !0,
                loggerOptions: this.props.loggerOptions
                  ? { sectionKey: this.props.loggerOptions.sectionKey }
                  : void 0,
                targetSharingInfo: this.props.targetSharingInfo,
                targetType: this.props.targetType,
                taskPermissionSectionTitle:
                  this.props.taskPermissionSectionTitle,
                typedExtraData: this.props.typedExtraData,
                userNotEligibleDeveloper: this.props.userNotEligibleDeveloper,
              },
            );
          }),
          (n.render = function () {
            var e = this.props,
              t = e.footer,
              n = e.header,
              o = e.isLoading,
              a;
            return (
              o
                ? (a = u.jsx(r("GeoGlimmer.react"), {
                    height: 50,
                    loggingName: i.id,
                  }))
                : (a = u.jsxs(u.Fragment, {
                    children: [
                      this.props.topSectionComponent
                        ? this.props.topSectionComponent
                        : null,
                      u.jsxs(r("GeoFlexbox.react"), {
                        alignItems: "stretch",
                        defaultMinSize: "auto",
                        direction: "row",
                        justifyContent: "start",
                        wrap: "nowrap",
                        children: [this.showLeftNav(), this.showRightDetail()],
                      }),
                    ],
                  })),
              u.jsx(r("GeoModal.react"), {
                footer: t,
                header: n,
                label: s._(/*BTDS*/ ""),
                onHide: this.$3,
                width: this.state.showPermissionSection ? d : c,
                children: a,
              })
            );
          }),
          t
        );
      })(u.PureComponent);
    l.default = p;
  },
  226,
);
