__d(
  "WAWebSettings",
  [
    "fbt",
    "$InternalEnum",
    "WAWebABProps",
    "WAWebBizToolsGatingUtils",
    "WAWebCTWAGatingUtils",
    "WAWebWorkFeature",
    "err",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = n("$InternalEnum").Mirrored([
      "Settings",
      "BusinessTools",
      "Wallpaper",
      "RequestAccountInfoSettings",
      "Blocked",
      "Profile",
      "Notifications",
      "TwoFactorUpdateEmail",
      "TwoFactorUpdatePin",
      "TwoFactorRegistration",
      "TwoFactorDisable",
      "MediaAutoDownload",
      "MediaQuality",
      "Security",
      "PrivacyVisibilityEdit",
      "PrivacySettings",
      "DefaultEphemerality",
      "UserEphemerality",
      "DesktopSettings",
      "Help",
      "Bugnub",
      "DownloadLogs",
      "Developer",
      "DeveloperABProps",
      "DeveloperGroupABProps",
      "DeveloperInfraSettings",
      "DeveloperWWWSettings",
      "ScreenLock",
      "DataSharing",
      "DeleteAccount",
    ]);
    function u(t) {
      switch (t) {
        case e.BusinessTools:
          return o("WAWebBizToolsGatingUtils").isBizToolsDrawerEnabled();
        case e.DataSharing:
          return (
            o("WAWebCTWAGatingUtils").smbDataSharingConsentEnabled() === !0
          );
        case e.PrivacySettings:
          return !0;
        case e.Security:
          return !0;
        case e.Wallpaper:
          return !0;
        case e.MediaAutoDownload:
          return !0;
        case e.RequestAccountInfoSettings:
          return !0;
        case e.DesktopSettings:
          return !1;
        case e.Help:
          return !0;
        case e.DeleteAccount:
          return c();
        case e.Bugnub:
          return r("gkx")("9092");
        case e.DownloadLogs:
          return (
            r("gkx")("9092") ||
            o("WAWebABProps").getABPropConfigValue("enable_web_log_download")
          );
        case e.Developer:
        case e.DeveloperABProps:
        case e.DeveloperGroupABProps:
        case e.DeveloperInfraSettings:
        case e.DeveloperWWWSettings:
          return r("gkx")("16539");
        case e.Notifications:
          return !0;
        default:
          return !1;
      }
    }
    function c() {
      return !o("WAWebWorkFeature").isWork();
    }
    function d(t) {
      switch (t) {
        case e.DataSharing: {
          var n = s._(/*BTDS*/ "");
          return n;
        }
        case e.BusinessTools:
          return s._(/*BTDS*/ "");
        case e.Wallpaper:
          return s._(/*BTDS*/ "");
        case e.RequestAccountInfoSettings:
          return s._(/*BTDS*/ "");
        case e.Notifications:
          return s._(/*BTDS*/ "");
        case e.MediaAutoDownload:
          return s._(/*BTDS*/ "");
        case e.MediaQuality:
          return s._(/*BTDS*/ "");
        case e.Security:
          return s._(/*BTDS*/ "");
        case e.PrivacySettings:
          return s._(/*BTDS*/ "");
        case e.DesktopSettings:
          return s._(/*BTDS*/ "");
        case e.Help:
          return s._(/*BTDS*/ "");
        case e.Bugnub:
          return "Report a bug (internal)";
        case e.DownloadLogs:
          return "Download logs";
        case e.Developer:
          return "Developer";
        case e.DeveloperABProps:
          return "AB Props";
        case e.DeveloperGroupABProps:
          return "Group AB Props";
        case e.DeveloperInfraSettings:
          return "Infra Settings";
        case e.DeveloperWWWSettings:
          return "Canonical";
        case e.DeleteAccount:
          return "Delete Account";
        default:
          throw r("err")("Unsupported setting.");
      }
    }
    ((l.SettingsSteps = e),
      (l.isSettingAvailable = u),
      (l.isDeleteAccountAvailable = c),
      (l.getLabel = d));
  },
  226,
);
