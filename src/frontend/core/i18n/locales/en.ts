/* eslint-disable sonarjs/no-hardcoded-passwords */
export const en = {
  login: {
    signInBrowser: 'Log in with browser',
    createAccount: 'Create account',
    welcome: 'Welcome to Internxt',
    noAccount: "Don't have an account?",
  },
  onboarding: {
    slides: {
      welcome: {
        title: 'Internxt Desktop',
        description:
          'Welcome to Internxt!\n\nBack up your files with Drive, secure against malware with Antivirus, and optimize performance with Cleaner — all while keeping your privacy protected.',
        'take-tour': 'Take a tour',
      },
      drive: {
        title: 'Drive',
        description:
          'Access all your files from the Internxt Drive folder in your {{platform_app}} sidebar.\n\nChoose to save space with online-only files, or keep essentials available offline — everything stays secure and in sync across your devices.',
      },
      antivirus: {
        title: 'Antivirus',
        description:
          'Protect your device from malware and online threats.\n\nInternxt Antivirus keeps you safe with real-time scans and privacy-first security.',
      },
      backups: {
        title: 'Backup',
        description:
          "With Internxt's upgraded backup feature, you can now safely backup folders on the cloud in order to free up space locally. You can also adjust the backup frequency as you need.",
      },
      cleaner: {
        title: 'Cleaner',
        description:
          'Free up space locally and optimize your device’s performance.\n\nOur cleaner finds and removes unnecessary files, so your device runs smoothly.',
      },
      'onboarding-completed': {
        title: "You're all set, enjoy your privacy!",
        'desktop-ready': {
          title: 'Internxt is ready',
          description: 'Access your stored files from your {{platform_phrase}}’s sidebar',
        },
      },
    },
    common: {
      'onboarding-progress': '{{current_slide}} of {{total_slides}}',
      continue: 'Continue',
      skip: 'Skip',
      'open-drive': 'Open Internxt',
      'platform-phrase': {
        windows: 'file explorer',
      },
      new: 'New',
    },
  },
  widget: {
    header: {
      usage: {
        of: 'of',
        upgrade: 'Upgrade',
      },
      dropdown: {
        new: 'New',
        preferences: 'Preferences',
        sync: 'Sync',
        issues: 'Issues',
        support: 'Support',
        antivirus: 'Antivirus',
        logout: 'Log out',
        referAndEarn: 'Refer and Earn',
        quit: 'Quit',
        'logout-confirmation': {
          title: 'Log out from this device?',
          message: 'Internxt Drive will not show up without an account logged in.',
          confirm: 'Log out',
          cancel: 'Cancel',
        },
        cleaner: 'Cleaner',
        mailBridge: 'Mail Bridge',
      },
    },
    body: {
      activity: {
        operation: {
          DELETE_ERROR: 'Delete error',
          DELETED: 'Moved to trash',
          DOWNLOAD_CANCEL: 'Downloaded Cancel',
          DOWNLOAD_ERROR: 'Download error',
          DOWNLOADED: 'Downloaded',
          DOWNLOADING: 'Downloading',
          MODIFIED: 'Modified',
          MODIFY_ERROR: 'Modify error',
          MOVE_ERROR: 'Move error',
          MOVED: 'Moved',
          RENAME_ERROR: 'Rename error',
          RENAMED: 'Renamed',
          UPLOAD_ERROR: 'Upload error',
          UPLOADED: 'Uploaded',
          UPLOADING: 'Uploading',
        },
      },
      upToDate: {
        title: 'Your files are up to date',
        subtitle: 'Sync activity will show up here',
      },
    },
    footer: {
      'action-description': {
        syncing: 'Syncing your files',
        updated: 'Fully synced',
        failed: 'Sync failed',
        'sync-pending': 'Sync pending',
        'upload-pending_one': '{{count}} file not uploaded',
        'upload-pending_other': '{{count}} files not uploaded',
      },
      errors: {
        lock: 'Sync locked by other device',
        offline: 'Not connected to the internet',
      },
    },
    'sync-error': {
      title: "Can't get remote content",
      message: 'We are having issues retrieving your content from the cloud, please try again',
      button: 'Try again',
    },
    banners: {
      'discover-backups': {
        title: 'INTERNXT BACKUPS',
        body: 'Keep a lifesaver copy of your most important folders and files.',
        action: 'Backup this device',
      },
    },
  },
  settings: {
    header: {
      section: {
        GENERAL: 'general',
        ACCOUNT: 'account',
        BACKUPS: 'backups',
        ANTIVIRUS: 'Antivirus',
        CLEANER: 'Cleaner',
        MAIL_BRIDGE: 'Mail Bridge',
        VPN: 'VPN',
      },
    },
    general: {
      language: {
        label: 'Language',
        options: {
          es: 'Español (Spanish)',
          en: 'English (English)',
          fr: 'Français (French)',
          de: 'Deutsch (German)',
        },
      },
      theme: {
        label: 'Appearance',
        options: {
          system: 'System',
          light: 'Light',
          dark: 'Dark',
        },
      },

      device: {
        section: 'Device name',
        action: {
          edit: 'Edit',
          cancel: 'Cancel',
          save: 'Save',
        },
      },
      'auto-startup': 'Start Internxt on system startup',
      sync: {
        folder: 'Virtual Drive location',
        changeLocation: 'Change location',
      },
      'app-info': {
        'open-logs': 'Open logs',
        more: 'Learn more about Internxt',
      },
    },
    account: {
      logout: 'Log out',
      usage: {
        display: 'Used {{used}} of {{total}}',
        upgrade: 'Upgrade',
        change: 'Change',
        plan: 'Current plan',
        free: 'Free',
        loadError: {
          title: "Couldn't fetch your usage details",
          action: 'Retry',
        },
        current: {
          used: 'Used',
          of: 'of',
          'in-use': 'in use',
        },
        full: {
          title: 'Your storage is full',
          subtitle: "You can't upload, sync, or backup files. Upgrade now your plan or remove files to save up space.",
        },
      },
    },
    backups: {
      title: 'Backup folders',
      'selected-folder_other': '{{count}} folders',
      'add-folders': 'Click + to select the folders\n you want to back up',
      activate: 'Back up your folders and files',
      'view-backups': 'Browse Backups',
      'selected-folders-title': 'Selected folders',
      'select-folders': 'Change folders',
      'last-backup-had-issues': 'Last backup had some issues',
      'see-issues': 'See issues',
      'backing-up': 'Backing up...',
      enable: {
        message: 'Save a copy of your most important files on the cloud automatically',
        action: 'Backup now',
      },
      action: {
        start: 'Backup now',
        stop: 'Stop backup',
        'last-run': 'Last updated',
        download: 'Download',
        stopDownload: 'Stop download',
        downloading: 'Downloading backup',
      },
      frequency: {
        title: 'Upload frequency',
        options: {
          '1h': 'Every hour',
          '6h': 'Every 6 hours',
          '12h': 'Every 12 hours',
          '24h': 'Every day',
          manually: 'Backup manually',
        },
        warning: "Folders won't automatically backup until you click 'Backup now'. This mode is not recommended.",
      },
      folders: {
        'no-folders': 'No folders available',
        'no-folders-to-download': 'No folders available for download',
        save: 'Save',
        cancel: 'Cancel',
        error: 'We could not load your backups',
      },
      delete: {
        title: 'Delete backup',
        explanation: 'This backup will be removed from the cloud, all folders and files will remain in this computer',
        action: 'Delete backup',
        'deletion-modal': {
          title: 'Delete backup?',
          explanation: 'This backup will be removed from the cloud permanently, all folders and files will remain in this computer.',
          'explanation-2': 'This action cannot be undone.',
          confirm: 'Yes, delete',
          cancel: 'Cancel',
        },
      },
      stop: {
        modal: {
          title: 'Stop ongoing backup',
          explanation: 'There are still files that have not yet been uploaded. Stop backup anyway?',
          'explanation-2': '',
          confirm: 'Stop backup',
          cancel: 'Cancel',
        },
      },
    },
    antivirus: {
      featureLocked: {
        title: 'Feature locked',
        subtitle: 'Please upgrade your plan to use this feature.',
        action: 'Upgrade',
      },
      errorState: {
        title: 'Something went wrong while scanning the directory',
        button: 'Try again',
      },
      scanOptions: {
        stopScan: 'Stop scan',
        systemScan: {
          text: 'Antivirus system scan',
          action: 'Start scan',
        },
        customScan: {
          text: 'Antivirus custom scan',
          action: 'Choose',
          selector: {
            files: 'Files',
            folders: 'Folders',
          },
        },
        removeMalware: {
          actions: {
            cancel: 'Cancel',
            remove: 'Remove',
          },
          actionRequired: {
            title: 'Action required',
            description:
              'Removing the malware will also permanently delete the folder from your storage to protect your device. This action cannot be undone.',
            confirmToContinue: 'Please confirm to continue.',
          },
          securityWarning: {
            title: 'Security warning',
            description: 'Malware is still present, and your device is at risk.',
            confirmToCancel: 'Are you sure you want to cancel?',
          },
        },
      },
      scanProcess: {
        countingFiles: 'Counting files...',
        scanning: 'Scanning...',
        scannedFiles: 'Scanned files',
        detectedFiles: 'Detected files',
        errorWhileScanning: 'An error occurred while scanning the items. Please try again.',
        noFilesFound: {
          title: 'No threats were found',
          subtitle: 'No further actions are necessary',
        },
        malwareFound: {
          title: 'Malware detected',
          subtitle: 'Please review and remove threats.',
          action: 'Remove malware',
        },
        scanAgain: 'Scan again',
      },
      filesContainingMalwareModal: {
        title: 'Files containing malware',
        selectedItems: 'Selected {{selectedFiles}} out of {{totalFiles}}',
        selectAll: 'Select all',
        actions: {
          cancel: 'Cancel',
          remove: 'Remove',
        },
      },
    },
    cleaner: {
      selectAllCheckbox: 'Select all',
      mainView: {
        cleanup: 'Clean Up',
      },
      generateReportView: {
        title: 'No scan yet',
        description: 'Scan your system to find files you can safely remove and free up space.',
        generateReport: 'Run scan',
      },
      loadingView: {
        title: 'Please wait a moment.',
        description: 'We are generating your report...',
      },
      sizeIndicatorView: {
        selectCategory: 'Select a category to',
        previewContent: 'preview content',
        saveUpTo: 'Save up to',
        ofYourSpace: 'of your space',
      },
      cleanupConfirmDialogView: {
        title: 'Confirm cleanup',
        description:
          'This action will permanently delete the selected files from your device. This cannot be undone. Please, confirm to continue.',
        cancelButton: 'Cancel',
        confirmButton: 'Delete files',
      },
      cleaningView: {
        cleaningProcess: {
          title: 'Cleaning...',
          stopCleanButton: 'Stop clean',
          deletedFiles: 'Deleted files',
          freeSpaceGained: 'Free space gained',
        },
        cleaningFinished: {
          title: 'Your device is clean',
          subtitle: 'No further actions are necessary',
          finish: 'Finish',
        },
      },
    },
  },
  issues: {
    title: 'Issues',
    tabs: {
      sync: 'Sync',
      backups: 'Backups',
      general: 'General',
    },
    'no-issues': 'No issues found',
    actions: {
      'find-folder': 'Find folder',
    },
    errors: {
      CANNOT_REGISTER_VIRTUAL_DRIVE: 'Cannot register virtual drive',
      EMPTY_FILES_EXCEEDED: 'Empty file limit exceeded',
      EMPTY_FILES_NOT_ALLOWED: 'Empty files are not allowed. Upgrade your plan to get more features',
      FILE_NOT_READY: 'File is in use by another program',
      FILE_SIZE_TOO_BIG: 'File size too big',
      FOLDER_ACCESS_DENIED: 'The app does not have permission to access this folder',
      INVALID_WINDOWS_NAME: String.raw`Windows does not allow names that include \ / : * ? " < > | or end with a space or a dot`,
      NETWORK_CONNECTIVITY_ERROR: 'Network connectivity error.',
      NOT_ENOUGH_SPACE: 'You have not enough space to complete the operation',
      PINNED_FILE_NOT_DOWNLOADED: 'Could not finish downloading. Mark as "Always keep on this device" again to retry',
      RECOVERY_SYNC_NOT_PRESERVED:
        'Recovery sync could not safely move this item out of your Drive folder, so it was left in place. Run recovery sync again to retry',
      SERVER_INTERNAL_ERROR: 'Server internal error.',
      UPLOAD_FAILED: 'File could not be uploaded',
    },
  },
  common: {
    cancel: 'Cancel',
    close: 'Close',
  },
  mailBridge: {
    lockedView: {
      title: 'Mail Bridge is part of Premium',
      description:
        'Bridge decrypts your Internxt mailbox locally so you can read and send mail from Apple Mail, Outlook or Thunderbird. Your current plan does not include it yet.',
      features: {
        anyClient: { title: 'Read in any client', description: 'Apple Mail, Outlook, Thunderbird.' },
        localDecryption: { title: 'Local decryption', description: 'Keys never leave this device.' },
        sameAccount: { title: 'Same account', description: 'Uses the mailbox you already have.' },
      },
      upgradePlan: 'Upgrade plan',
      comparePlans: 'Compare plans',
      signedInAs: 'Signed in as {{email}}',
      signedInAsWithPlan: 'Signed in as {{email}} · {{planName}} plan',
    },
    turnedOffView: {
      title: 'Mail Bridge is off',
      description:
        'Turn it on and Internxt opens a local IMAP/SMTP bridge for {{email}}, the account you’re already signed in with. Nothing else to configure and no extra login.',
      activate: {
        title: 'Activate Mail Bridge',
        description: 'Starts the local bridge and begins decrypting your mailbox.',
        action: 'Activate',
      },
      startOnLogin: {
        title: 'Activate Mail Bridge when Internxt starts',
        description: 'Off by default. Bridge stays idle until you turn it on, so no background process runs unless you want one.',
      },
      securityNotice: 'Bridge only ever listens on 127.0.0.1. Your keys never leave this device.',
    },
    startingView: {
      title: 'Starting Mail Bridge',
      description: 'Preparing your local encrypted mailbox connection.',
    },
    setupRequiredView: {
      title: 'Create your Internxt Mail address first',
      description:
        'Mail Bridge is included in your plan, but this account does not have a mailbox yet. Pick your address at mail.internxt.com and Bridge will connect to it automatically. No extra login is needed.',
      card: {
        title: 'Set up your mailbox',
        description: 'Opens mail.internxt.com in your browser, signed in as {{email}}.',
        action: 'Create address',
      },
      steps: {
        chooseAddress: 'Choose your address and domain on the web.',
        returnToBridge: 'Come back here. Bridge picks it up on its own.',
        activate: 'Activate Mail Bridge and connect your mail client.',
      },
      checkMailbox: "I've created it",
      notice: 'Still no mailbox found on this account.',
    },
    errorView: {
      title: 'Mail Bridge stopped unexpectedly',
      description:
        'Your mail is safe. Nothing was lost and no message left this device. Bridge shut down and your mail client cannot reach it until it is running again.',
      tryAgain: 'Try again',
      viewLogs: 'View logs',
      contactSupport: 'Contact support',
      leaveOff: 'Leave it off for now',
      portInUse: {
        title: 'Port {{port}} is already in use by another app',
        description: 'Close the app using port {{port}}, then try again.',
      },
      generic: {
        title: 'Mail Bridge could not start',
        description: 'Try again or view the logs for more details.',
      },
    },
    runningView: {
      title: 'Mail Bridge is running',
      resync: 'Resync',
      resyncing: 'Syncing...',
      resyncRequested: 'Requested',
      resyncFailed: 'Could not request',
      turnOff: 'Turn off',
      decrypting: 'Decrypting your mailbox · {{percentage}}% · {{completed}} of {{total}} messages',
      timeLeft: '~{{minutes}} min left',
      upToDate: 'Everything is up to date · checked at {{time}}',
      waitingForSync: 'Waiting for the first successful sync',
      clientSetup: {
        title: 'Connect a mail client',
        description: 'Use these settings to connect your mail client.',
        setupAutomatically: 'Set up {{client}} automatically',
        manualSettings: 'Manual settings',
        localOnly: 'LOCAL ONLY',
        showPassword: 'Show password',
        copyAll: 'Copy all',
        copyToClipboard: 'Copy to clipboard',
        copied: 'Copied!',
        hostname: 'Hostname',
        incoming: 'incoming',
        outgoing: 'outgoing',
        port: 'Port',
        username: 'Username',
        password: 'Password',
        security: 'Security',
        notice: 'Mail Bridge will not start on its own. Turn on autostart in settings if you would rather it did.',
      },
      settings: {
        title: 'Mail Bridge settings',
        description: 'These apply to {{email}} on this device.',
        startOnLoginDescription: 'Leave it off to keep Bridge idle until you turn it on yourself.',
        localPorts: 'Local ports',
        localPortsDescription: 'Change these only if another app already uses them.',
        imap: 'IMAP',
        smtp: 'SMTP',
        restartNotice: 'Bridge restarts and connected clients reconnect on their own.',
        cancel: 'Cancel',
        save: 'Save changes',
      },
    },
  },
  vpn: {
    lockedView: {
      title: 'The VPN is not included in your plan',
      description:
        'The VPN sends your traffic through Internxt servers, so websites see an Internxt IP address instead of yours. Your current plan does not include it yet.',
      features: {
        hideIp: { title: 'Hide your IP', description: 'Websites see an Internxt address.' },
        chooseCountry: { title: 'Choose a country', description: 'Browse from another location.' },
        noExtraApp: { title: 'No extra app', description: 'Connect from Internxt Drive.' },
      },
      upgradePlan: 'Upgrade plan',
      comparePlans: 'Compare plans',
    },
    locationPicker: {
      title: 'Location',
    },
    disconnectedView: {
      title: 'The VPN is off',
      description: 'Send your device’s traffic through Internxt servers to hide your IP address and browse from another country.',
      connect: 'Connect',
      connecting: 'Connecting…',
    },
    connectedView: {
      title: 'Connected to {{country}}',
      disconnect: 'Disconnect',
      ipAddress: 'IP address',
      timeConnected: 'Time connected',
    },
    interruptedView: {
      title: 'The VPN disconnected unexpectedly',
      description: 'Your connection is no longer protected. Connect again.',
      retry: 'Try again',
      viewIssues: 'View issues',
      contactSupport: 'Contact support',
    },
  },
  maxFileSizeRejectionModal: {
    single: {
      title: 'This file is too large for your current plan',
      description: 'Your plan allows uploading files up to {{limit}}. Upgrade your plan to upload this file.',
      description_no_suggested_plan: 'Your plan allows uploading files up to {{limit}}',
      description_unknown_limit:
        'This file exceeds the upload size allowed for your current plan. Upgrade your plan to upload larger files.',
    },
    multiple: {
      title: 'Some files are too large for your current plan',
      description: 'Your plan allows uploading files up to {{limit}}. Upgrade your plan to upload larger files.',
      description_no_suggested_plan: 'Your plan allows uploading files up to {{limit}}',
      description_unknown_limit:
        'Some files exceed the upload size allowed for your current plan. Upgrade your plan to upload larger files.',
    },
    ctaUpgrade: 'Upgrade plan',
    plan: '{{planName}} -> up to {{planMaxFileSize}}',
  },
  clientCompatibility: {
    unsupported: {
      title: 'Update required',
      description: 'This version is no longer supported. Updating is mandatory: sync and other features are stopped until you update.',
    },
    deprecated: {
      title: 'Update recommended',
      description: "A new version is available. We recommend updating as soon as possible so you don't miss out on the latest changes.",
      descriptionWithDate:
        'A new version is available. This version will stop working on {{date}}, so we recommend updating as soon as possible.',
    },
    update: 'Update now',
  },
};
