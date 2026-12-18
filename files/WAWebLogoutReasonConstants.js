__d(
  "WAWebLogoutReasonConstants",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    var e = n("$InternalEnum")({
        UserInitiated: "user_initiated",
        SyncdFailure: "syncd_failure",
        InvalidAdvStatus: "invalid_adv_status",
        CriticalSyncTimeout: "critical_sync_timeout",
        SyncdTimeout: "syncd_timeout",
        HistorySyncTimeout: "history_sync_timeout",
        AccountSyncTimeout: "account_sync_timeout",
        MDOptOut: "md_opt_out",
        UnknownCompanion: "unknown_companion",
        ClientVersionOutdated: "client_version_outdated",
        SyncdErrorDuringBootstrap: "syncd_error_during_bootstrap",
        AccountSyncError: "account_sync_error",
        StorageQuotaExceeded: "storage_quota_exceeded",
        PrimaryIdentityKeyChange: "primary_identity_key_change",
        MissingEncSalt: "missing_enc_salt",
        MissingScreenLockSalt: "missing_screen_lock_salt",
        AccountLocked: "account_locked",
        LidMigrationSplitThreadMismatch: "lid_migration_split_thread_mismatch",
        LidMigrationNoLidAvailable: "lid_migration_no_lid_available",
        LidMigrationPrimaryMappingsObsolete:
          "lid_migration_primary_mappings_obsolete",
        LidMigrationPeerMappingsNotReceived:
          "lid_migration_peer_mapping_not_received",
        LidMigrationPeerMappingsMalformed:
          "lid_migration_peer_mapping_malformed",
        LidMigrationFailedToParseMapping:
          "lid_migration_failed_to_parse_mapping",
        LidMigrationCompanionIncompatibleKillswitch:
          "lid_migration_companion_incompatible_killswitch",
        LidMigrationOneOnOneThreadMigrationInternalError:
          "lid_migration_one_on_one_thread_migration_internal_error",
        LidMigrationUnmigratedPrimary: "lid_migration_unmigrated_primary",
        LidBlocklistPnWhenMigrated: "lid_blocklist_pn_when_migrated",
        WebFailAddChat: "web_fail_add_chat",
        WebFailOfflineResume: "web_fail_offline_resume",
        WebFailStorageInitialization: "web_fail_storage_initialization",
        WebFailEncSalt: "web_fail_enc_salt",
        CacheStorageOpenFailed: "cache_storage_open_failed",
        PairingHostMismatch: "pairing_host_mismatch",
      }),
      l = n("$InternalEnum")({
        TemporaryBan: "temporary_ban",
        PasskeyFriction: "passkey_friction",
        TosNotAccepted: "tos_not_accepted",
        ScreenLockTriesExceeded: "screen_lock_tries_exceeded",
        AppLockLogout: "app_lock_logout",
        LogoutMenu: "logout_menu",
        LogoutSearch: "logout_search",
      }),
      s = {
        CLIENT_FATAL: "0",
        SYNC_FAIL: "1",
        INITIAL_HISTORY_SYNC_TIMEOUT: "2",
        ACCOUNT_LOCKED: "3",
        PAIRING_HOST_MISMATCH: "4",
      };
    ((i.LogoutReason = e), (i.LogoutTrigger = l), (i.LOGOUT_REASON_CODE = s));
  },
  66,
);
