/* eslint-disable sonarjs/no-hardcoded-passwords */
import { Translation } from '../i18n.types';

export const de: Translation = {
  login: {
    signInBrowser: 'Im Browser anmelden',
    createAccount: 'Konto erstellen',
    welcome: 'Willkommen bei Internxt',
    noAccount: 'Sie haben noch kein Konto?',
  },
  onboarding: {
    slides: {
      welcome: {
        title: 'Internxt Desktop',
        description:
          'Willkommen bei Internxt!\n\nSichern Sie Ihre Dateien mit Drive, schützen Sie sich vor Malware mit Antivirus und optimieren Sie die Leistung mit Cleaner – und das alles bei gewahrtem Datenschutz.',
        'take-tour': 'Tour machen',
      },
      drive: {
        title: 'Drive',
        description:
          'Greifen Sie auf alle Ihre Dateien über den Internxt Drive-Ordner in Ihrer {{platform_app}}-Seitenleiste zu.\n\nWählen Sie, ob Sie Platz sparen möchten mit reinen Online-Dateien, oder halten Sie Wichtiges offline verfügbar – alles bleibt sicher und auf Ihren Geräten synchronisiert.',
      },
      antivirus: {
        title: 'Antivirus',
        description:
          'Schützen Sie Ihr Gerät vor Malware und Online-Bedrohungen.\n\nInternxt Antivirus schützt Sie mit Echtzeit-Scans und Privacy-First-Sicherheit.',
      },
      backups: {
        title: 'Backup',
        description:
          'Mit der verbesserten Backup-Funktion von Internxt können Sie jetzt Ordner sicher in der Cloud sichern, um lokal Platz freizugeben. Sie können auch die Backup-Häufigkeit nach Bedarf anpassen.',
      },
      cleaner: {
        title: 'Cleaner',
        description:
          'Geben Sie lokal Platz frei und optimieren Sie die Leistung Ihres Geräts.\n\nUnser Cleaner findet und entfernt unnötige Dateien, damit Ihr Gerät reibungslos läuft.',
      },
      'onboarding-completed': {
        title: 'Alles bereit, genießen Sie Ihre Privatsphäre!',
        'desktop-ready': {
          title: 'Internxt ist bereit',
          description: 'Greifen Sie auf Ihre gespeicherten Dateien über die Seitenleiste Ihres {{platform_phrase}} zu',
        },
      },
    },
    common: {
      'onboarding-progress': '{{current_slide}} von {{total_slides}}',
      continue: 'Weiter',
      skip: 'Überspringen',
      'open-drive': 'Internxt öffnen',
      'platform-phrase': {
        windows: 'Datei-Explorer',
      },
      new: 'Neu',
    },
  },
  widget: {
    header: {
      usage: {
        of: 'von',
        upgrade: 'Upgrade',
      },
      dropdown: {
        new: 'Neu',
        preferences: 'Einstellungen',
        sync: 'Synchronisierung',
        issues: 'Probleme',
        support: 'Support',
        antivirus: 'Antivirus',
        logout: 'Abmelden',
        referAndEarn: 'Weiterempfehlen & verdienen',
        quit: 'Beenden',
        'logout-confirmation': {
          title: 'Von diesem Gerät abmelden?',
          message: 'Internxt Drive wird ohne angemeldetes Konto nicht angezeigt.',
          confirm: 'Abmelden',
          cancel: 'Abbrechen',
        },
        cleaner: 'Cleaner',
        mailBridge: 'Mail Bridge',
      },
    },
    body: {
      activity: {
        operation: {
          DELETE_ERROR: 'Fehler beim Löschen',
          DELETED: 'In den Papierkorb verschoben',
          DOWNLOAD_CANCEL: 'Download abgebrochen',
          DOWNLOAD_ERROR: 'Download-Fehler',
          DOWNLOADED: 'Heruntergeladen',
          DOWNLOADING: 'Wird heruntergeladen',
          MODIFIED: 'Geändert',
          MODIFY_ERROR: 'Fehler beim Ändern',
          MOVE_ERROR: 'Fehler beim Verschieben',
          MOVED: 'Verschoben',
          RENAME_ERROR: 'Fehler beim Umbenennen',
          RENAMED: 'Umbenannt',
          UPLOAD_ERROR: 'Upload-Fehler',
          UPLOADED: 'Hochgeladen',
          UPLOADING: 'Wird hochgeladen',
        },
      },
      upToDate: {
        title: 'Ihre Dateien sind auf dem neuesten Stand',
        subtitle: 'Synchronisierungsaktivitäten werden hier angezeigt',
      },
    },
    footer: {
      'action-description': {
        syncing: 'Dateien werden synchronisiert',
        updated: 'Vollständig synchronisiert',
        failed: 'Synchronisierung fehlgeschlagen',
        'sync-pending': 'Synchronisierung ausstehend',
        'upload-pending_one': '{{count}} Datei nicht hochgeladen',
        'upload-pending_other': '{{count}} Dateien nicht hochgeladen',
      },
      errors: {
        lock: 'Synchronisierung durch ein anderes Gerät gesperrt',
        offline: 'Keine Verbindung zum Internet',
      },
    },
    'sync-error': {
      title: 'Remote-Inhalt konnte nicht abgerufen werden',
      message: 'Wir haben Probleme beim Abrufen Ihrer Inhalte aus der Cloud. Bitte versuchen Sie es erneut.',
      button: 'Erneut versuchen',
    },
    banners: {
      'discover-backups': {
        title: 'INTERNXT BACKUPS',
        body: 'Behalten Sie eine lebensrettende Kopie Ihrer wichtigsten Ordner und Dateien.',
        action: 'Dieses Gerät sichern',
      },
    },
  },
  settings: {
    header: {
      section: {
        GENERAL: 'Allgemein',
        ACCOUNT: 'Konto',
        BACKUPS: 'Backups',
        ANTIVIRUS: 'Antivirus',
        CLEANER: 'Cleaner',
        MAIL_BRIDGE: 'Mail Bridge',
        VPN: 'VPN',
      },
    },
    general: {
      language: {
        label: 'Sprache',
        options: {
          es: 'Español (Spanisch)',
          en: 'English (Englisch)',
          fr: 'Français (Französisch)',
          de: 'Deutsch (Deutsch)',
        },
      },
      theme: {
        label: 'Erscheinungsbild',
        options: {
          system: 'System',
          light: 'Hell',
          dark: 'Dunkel',
        },
      },
      device: {
        section: 'Gerätename',
        action: {
          edit: 'Bearbeiten',
          cancel: 'Abbrechen',
          save: 'Speichern',
        },
      },
      'auto-startup': 'Internxt beim Systemstart starten',
      sync: {
        folder: 'Speicherort des virtuellen Laufwerks',
        changeLocation: 'Speicherort ändern',
      },
      'app-info': {
        'open-logs': 'Logs öffnen',
        more: 'Erfahren Sie mehr über Internxt',
      },
    },
    account: {
      logout: 'Abmelden',
      usage: {
        display: '{{used}} von {{total}} verwendet',
        upgrade: 'Upgrade',
        change: 'Ändern',
        plan: 'Aktueller Plan',
        free: 'Kostenlos',
        loadError: {
          title: 'Ihre Nutzungsdaten konnten nicht geladen werden',
          action: 'Wiederholen',
        },
        current: {
          used: 'Verwendet',
          of: 'von',
          'in-use': 'in Verwendung',
        },
        full: {
          title: 'Ihr Speicher ist voll',
          subtitle:
            'Sie können keine Dateien hochladen, synchronisieren oder sichern. Erweitern Sie jetzt Ihren Plan oder löschen Sie Dateien, um Platz zu sparen.',
        },
      },
    },
    backups: {
      title: 'Backup-Ordner',
      'selected-folder_other': '{{count}} Ordner',
      'add-folders': 'Klicken Sie auf +, um die Ordner auszuwählen,\n die Sie sichern möchten',
      activate: 'Sichern Sie Ihre Ordner und Dateien',
      'view-backups': 'Backups durchsuchen',
      'selected-folders-title': 'Ausgewählte Ordner',
      'select-folders': 'Ordner ändern',
      'last-backup-had-issues': 'Das letzte Backup hatte einige Probleme',
      'see-issues': 'Probleme ansehen',
      'backing-up': 'Sicherung läuft...',
      enable: {
        message: 'Speichern Sie automatisch eine Kopie Ihrer wichtigsten Dateien in der Cloud',
        action: 'Jetzt sichern',
      },
      action: {
        start: 'Jetzt sichern',
        stop: 'Sicherung stoppen',
        'last-run': 'Zuletzt aktualisiert',
        download: 'Herunterladen',
        stopDownload: 'Download stoppen',
        downloading: 'Backup wird heruntergeladen',
      },
      frequency: {
        title: 'Upload-Häufigkeit',
        options: {
          '1h': 'Jede Stunde',
          '6h': 'Alle 6 Stunden',
          '12h': 'Alle 12 Stunden',
          '24h': 'Jeden Tag',
          manually: 'Manuell sichern',
        },
        warning: 'Ordner werden erst automatisch gesichert, wenn Sie auf „Jetzt sichern“ klicken. Dieser Modus wird nicht empfohlen.',
      },
      folders: {
        'no-folders': 'Keine Ordner vorhanden',
        'no-folders-to-download': 'Keine Ordner zum Download verfügbar',
        save: 'Speichern',
        cancel: 'Abbrechen',
        error: 'Wir konnten Ihre Backups nicht laden',
      },
      delete: {
        title: 'Backup löschen',
        explanation: 'Dieses Backup wird aus der Cloud entfernt, alle Ordner und Dateien bleiben auf diesem Computer erhalten',
        action: 'Backup löschen',
        'deletion-modal': {
          title: 'Backup löschen?',
          explanation: 'Dieses Backup wird dauerhaft aus der Cloud entfernt, alle Ordner und Dateien bleiben auf diesem Computer erhalten.',
          'explanation-2': 'Diese Aktion kann nicht rückgängig gemacht werden.',
          confirm: 'Ja, löschen',
          cancel: 'Abbrechen',
        },
      },
      stop: {
        modal: {
          title: 'Laufende Sicherung stoppen',
          explanation: 'Es gibt noch Dateien, die noch nicht hochgeladen wurden. Sicherung trotzdem stoppen?',
          'explanation-2': '',
          confirm: 'Sicherung stoppen',
          cancel: 'Abbrechen',
        },
      },
    },
    antivirus: {
      featureLocked: {
        title: 'Funktion gesperrt',
        subtitle: 'Bitte aktualisieren Sie Ihren Plan, um diese Funktion zu nutzen.',
        action: 'Upgrade',
      },
      errorState: {
        title: 'Beim Scannen des Verzeichnisses ist etwas schiefgelaufen',
        button: 'Erneut versuchen',
      },
      scanOptions: {
        stopScan: 'Scan stoppen',
        systemScan: {
          text: 'Antivirus-Systemscan',
          action: 'Scan starten',
        },
        customScan: {
          text: 'Benutzerdefinierter Antivirus-Scan',
          action: 'Wählen',
          selector: {
            files: 'Dateien',
            folders: 'Ordner',
          },
        },
        removeMalware: {
          actions: {
            cancel: 'Abbrechen',
            remove: 'Entfernen',
          },
          actionRequired: {
            title: 'Aktion erforderlich',
            description:
              'Durch das Entfernen der Malware wird auch der Ordner dauerhaft aus Ihrem Speicher gelöscht, um Ihr Gerät zu schützen. Diese Aktion kann nicht rückgängig gemacht werden.',
            confirmToContinue: 'Bitte bestätigen, um fortzufahren.',
          },
          securityWarning: {
            title: 'Sicherheitswarnung',
            description: 'Malware ist immer noch vorhanden, und Ihr Gerät ist gefährdet.',
            confirmToCancel: 'Sind Sie sicher, dass Sie abbrechen möchten?',
          },
        },
      },
      scanProcess: {
        countingFiles: 'Dateien werden gezählt...',
        scanning: 'Scannen...',
        scannedFiles: 'Gescannte Dateien',
        detectedFiles: 'Erkannte Dateien',
        errorWhileScanning: 'Beim Scannen der Elemente ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
        noFilesFound: {
          title: 'Keine Bedrohungen gefunden',
          subtitle: 'Keine weiteren Maßnahmen erforderlich',
        },
        malwareFound: {
          title: 'Malware erkannt',
          subtitle: 'Bitte überprüfen und entfernen Sie Bedrohungen.',
          action: 'Malware entfernen',
        },
        scanAgain: 'Erneut scannen',
      },
      filesContainingMalwareModal: {
        title: 'Dateien, die Malware enthalten',
        selectedItems: '{{selectedFiles}} von {{totalFiles}} ausgewählt',
        selectAll: 'Alle auswählen',
        actions: {
          cancel: 'Abbrechen',
          remove: 'Entfernen',
        },
      },
    },
    cleaner: {
      selectAllCheckbox: 'Alle auswählen',
      mainView: {
        cleanup: 'Bereinigen',
      },
      generateReportView: {
        title: 'Noch kein Scan',
        description: 'Scannen Sie Ihr System, um Dateien zu finden, die Sie sicher entfernen können, um Platz freizugeben.',
        generateReport: 'Scan ausführen',
      },
      loadingView: {
        title: 'Bitte warten Sie einen Moment.',
        description: 'Ihr Bericht wird erstellt...',
      },
      sizeIndicatorView: {
        selectCategory: 'Kategorie auswählen, um',
        previewContent: 'Inhalt anzuzeigen',
        saveUpTo: 'Sparen Sie bis zu',
        ofYourSpace: 'Ihres Speicherplatzes',
      },
      cleanupConfirmDialogView: {
        title: 'Bereinigung bestätigen',
        description:
          'Diese Aktion wird die ausgewählten Dateien dauerhaft von Ihrem Gerät löschen. Dies kann nicht rückgängig gemacht werden. Bitte bestätigen, um fortzufahren.',
        cancelButton: 'Abbrechen',
        confirmButton: 'Dateien löschen',
      },
      cleaningView: {
        cleaningProcess: {
          title: 'Bereinigung läuft...',
          stopCleanButton: 'Bereinigung stoppen',
          deletedFiles: 'Gelöschte Dateien',
          freeSpaceGained: 'Gewonnener Speicherplatz',
        },
        cleaningFinished: {
          title: 'Ihr Gerät ist sauber',
          subtitle: 'Keine weiteren Maßnahmen erforderlich',
          finish: 'Fertig',
        },
      },
    },
  },
  issues: {
    title: 'Probleme',
    tabs: {
      sync: 'Synchronisierung',
      backups: 'Backups',
      general: 'Allgemein',
    },
    'no-issues': 'Keine Probleme gefunden',
    actions: {
      'find-folder': 'Ordner finden',
    },
    errors: {
      CANNOT_REGISTER_VIRTUAL_DRIVE: 'Virtuelles Laufwerk kann nicht registriert werden',
      EMPTY_FILES_EXCEEDED: 'Limit für leere Dateien überschritten',
      EMPTY_FILES_NOT_ALLOWED: 'Leere Dateien sind nicht erlaubt. Aktualisieren Sie Ihren Plan, um mehr Funktionen zu erhalten',
      FILE_NOT_READY: 'Die Datei wird von einem anderen Programm verwendet',
      FILE_SIZE_TOO_BIG: 'Datei zu groß',
      FOLDER_ACCESS_DENIED: 'Die App hat keine Berechtigung, auf diesen Ordner zuzugreifen',
      INVALID_WINDOWS_NAME: String.raw`Windows erlaubt keine Namen, die \ / : * ? " < > | enthalten oder mit einem Leerzeichen oder Punkt enden`,
      NETWORK_CONNECTIVITY_ERROR: 'Netzwerkverbindungsfehler.',
      NOT_ENOUGH_SPACE: 'Sie haben nicht genügend Platz, um den Vorgang abzuschließen',
      PINNED_FILE_NOT_DOWNLOADED:
        'Download konnte nicht abgeschlossen werden. Erneut „Immer auf diesem Gerät behalten“ wählen, um es noch einmal zu versuchen',
      RECOVERY_SYNC_NOT_PRESERVED:
        'Die Wiederherstellung konnte dieses Element nicht sicher aus deinem Drive-Ordner verschieben, daher wurde es nicht verändert. Starte die Wiederherstellung erneut, um es nochmals zu versuchen',
      SERVER_INTERNAL_ERROR: 'Interner Serverfehler.',
      UPLOAD_FAILED: 'Die Datei konnte nicht hochgeladen werden',
    },
  },
  common: {
    cancel: 'Abbrechen',
    close: 'Schließen',
  },
  mailBridge: {
    lockedView: {
      title: 'Mail Bridge ist Teil von Premium',
      description:
        'Bridge entschlüsselt Ihr Internxt-Postfach lokal, damit Sie E-Mails mit Apple Mail, Outlook oder Thunderbird lesen und senden können. Ihr aktueller Tarif enthält diese Funktion noch nicht.',
      features: {
        anyClient: { title: 'In jedem Client lesen', description: 'Apple Mail, Outlook, Thunderbird.' },
        localDecryption: { title: 'Lokale Entschlüsselung', description: 'Schlüssel verlassen dieses Gerät nie.' },
        sameAccount: { title: 'Dasselbe Konto', description: 'Verwendet das Postfach, das Sie bereits haben.' },
      },
      upgradePlan: 'Tarif upgraden',
      comparePlans: 'Tarife vergleichen',
      signedInAs: 'Angemeldet als {{email}}',
      signedInAsWithPlan: 'Angemeldet als {{email}} · {{planName}}-Tarif',
    },
    turnedOffView: {
      title: 'Mail Bridge ist ausgeschaltet',
      description:
        'Schalten Sie es ein und Internxt oeffnet eine lokale IMAP/SMTP-Bridge fuer {{email}}, das Konto, bei dem Sie bereits angemeldet sind. Keine weitere Konfiguration und keine zusaetzliche Anmeldung noetig.',
      activate: {
        title: 'Mail Bridge aktivieren',
        description: 'Startet die lokale Bridge und beginnt mit der Entschluesselung Ihres Postfachs.',
        action: 'Aktivieren',
      },
      startOnLogin: {
        title: 'Mail Bridge beim Start von Internxt aktivieren',
        description:
          'Standardmaessig ausgeschaltet: Bridge bleibt inaktiv, bis Sie sie einschalten. Daher laeuft kein Hintergrundprozess, sofern Sie das nicht moechten.',
      },
      securityNotice: 'Bridge lauscht nur auf 127.0.0.1. Ihre Schluessel verlassen dieses Geraet nie.',
    },
    startingView: {
      title: 'Mail Bridge wird gestartet',
      description: 'Ihre lokale verschluesselte Postfachverbindung wird vorbereitet.',
    },
    setupRequiredView: {
      title: 'Erstellen Sie zuerst Ihre Internxt-Mail-Adresse',
      description:
        'Mail Bridge ist in Ihrem Tarif enthalten, aber dieses Konto hat noch kein Postfach. Waehlen Sie Ihre Adresse auf mail.internxt.com und Bridge verbindet sich automatisch damit. Eine weitere Anmeldung ist nicht erforderlich.',
      card: {
        title: 'Richten Sie Ihr Postfach ein',
        description: 'Oeffnet mail.internxt.com in Ihrem Browser mit der Anmeldung als {{email}}.',
        action: 'Adresse erstellen',
      },
      steps: {
        chooseAddress: 'Waehlen Sie Ihre Adresse und Domain im Web.',
        returnToBridge: 'Kehren Sie hierher zurueck. Bridge erkennt sie automatisch.',
        activate: 'Aktivieren Sie Mail Bridge und verbinden Sie Ihr E-Mail-Programm.',
      },
      checkMailbox: 'Ich habe sie erstellt',
      notice: 'Fuer dieses Konto wurde noch kein Postfach gefunden.',
    },
    errorView: {
      title: 'Mail Bridge wurde unerwartet beendet',
      description:
        'Ihre E-Mails sind sicher. Es ist nichts verloren gegangen und keine Nachricht hat dieses Geraet verlassen. Bridge wurde beendet und Ihr E-Mail-Programm kann es erst wieder erreichen, wenn es erneut ausgefuehrt wird.',
      tryAgain: 'Erneut versuchen',
      viewLogs: 'Protokolle anzeigen',
      contactSupport: 'Support kontaktieren',
      leaveOff: 'Vorerst ausgeschaltet lassen',
      portInUse: {
        title: 'Port {{port}} wird bereits von einer anderen App verwendet',
        description: 'Schliessen Sie die App, die Port {{port}} verwendet, und versuchen Sie es erneut.',
      },
      generic: {
        title: 'Mail Bridge konnte nicht gestartet werden',
        description: 'Versuchen Sie es erneut oder sehen Sie in den Protokollen nach.',
      },
    },
    runningView: {
      title: 'Mail Bridge laeuft',
      resync: 'Neu synchronisieren',
      resyncing: 'Synchronisierung...',
      resyncRequested: 'Angefordert',
      resyncFailed: 'Anforderung fehlgeschlagen',
      turnOff: 'Ausschalten',
      decrypting: 'Ihr Postfach wird entschluesselt · {{percentage}}% · {{completed}} von {{total}} Nachrichten',
      upToDate: 'Alles ist aktuell · geprüft um {{time}}',
      waitingForSync: 'Warten auf die erste erfolgreiche Synchronisierung',
      timeLeft: '~{{minutes}} Min. verbleibend',
      clientSetup: {
        title: 'Einen Mail-Client verbinden',
        description: 'Verwenden Sie diese Einstellungen, um Ihren E-Mail-Client zu verbinden.',
        setupAutomatically: '{{client}} automatisch einrichten',
        manualSettings: 'Manuelle Einstellungen',
        localOnly: 'NUR LOKAL',
        showPassword: 'Passwort anzeigen',
        copyAll: 'Alles kopieren',
        copyToClipboard: 'In die Zwischenablage kopieren',
        copied: 'Kopiert!',
        hostname: 'Hostname',
        incoming: 'eingehend',
        outgoing: 'ausgehend',
        port: 'Port',
        username: 'Benutzername',
        password: 'Passwort',
        security: 'Sicherheit',
        notice: 'Mail Bridge startet nicht selbst. Aktivieren Sie Autostart in den Einstellungen, wenn Sie das bevorzugen.',
      },
      settings: {
        title: 'Mail Bridge Einstellungen',
        startOnLoginDescription: 'Lassen Sie die Option deaktiviert, damit Bridge bis zur manuellen Aktivierung inaktiv bleibt.',
        description: 'Diese gelten fuer {{email}} auf diesem Geraet.',
        localPorts: 'Lokale Ports',
        localPortsDescription: 'Aendern Sie diese nur, wenn eine andere App sie bereits verwendet.',
        imap: 'IMAP',
        smtp: 'SMTP',
        restartNotice: 'Bridge startet neu und verbundene Clients verbinden sich selbst erneut.',
        cancel: 'Abbrechen',
        save: 'Aenderungen speichern',
      },
    },
  },
  vpn: {
    lockedView: {
      title: 'Das VPN ist in deinem Tarif nicht enthalten',
      description:
        'Das VPN leitet deinen Datenverkehr über die Server von Internxt, sodass Websites eine Internxt-IP-Adresse statt deiner sehen. Dein aktueller Tarif enthält es noch nicht.',
      features: {
        hideIp: { title: 'Verberge deine IP', description: 'Websites sehen eine Internxt-Adresse.' },
        chooseCountry: { title: 'Wähle ein Land', description: 'Surfe von einem anderen Ort aus.' },
        noExtraApp: { title: 'Keine weitere App', description: 'Verbinde dich über Internxt Drive.' },
      },
      upgradePlan: 'Tarif upgraden',
      comparePlans: 'Tarife vergleichen',
    },
    locationPicker: {
      title: 'Standort',
    },
    disconnectedView: {
      title: 'Das VPN ist deaktiviert',
      description:
        'Leite den Datenverkehr deines Geräts über die Server von Internxt, um deine IP-Adresse zu verbergen und aus einem anderen Land zu surfen.',
      connect: 'Verbinden',
      connecting: 'Wird verbunden…',
    },
    connectedView: {
      title: 'Verbunden mit {{country}}',
      disconnect: 'Trennen',
      ipAddress: 'IP-Adresse',
      timeConnected: 'Verbindungsdauer',
    },
    interruptedView: {
      title: 'Das VPN wurde unerwartet getrennt',
      description: 'Deine Verbindung ist nicht mehr geschützt. Verbinde dich erneut.',
      retry: 'Erneut versuchen',
      viewIssues: 'Fehler anzeigen',
      contactSupport: 'Support kontaktieren',
    },
  },
  maxFileSizeRejectionModal: {
    single: {
      title: 'Diese Datei ist für Ihren aktuellen Plan zu groß',
      description: 'Ihr Plan erlaubt das Hochladen von Dateien bis zu {{limit}}. Upgraden Sie Ihren Plan, um diese Datei hochzuladen.',
      description_no_suggested_plan: 'Ihr Plan erlaubt das Hochladen von Dateien bis zu {{limit}}',
      description_unknown_limit:
        'Diese Datei ueberschreitet die fuer Ihren aktuellen Plan erlaubte Upload-Groesse. Upgraden Sie Ihren Plan, um groessere Dateien hochzuladen.',
    },
    multiple: {
      title: 'Einige Dateien sind für Ihren aktuellen Plan zu groß',
      description: 'Ihr Plan erlaubt das Hochladen von Dateien bis zu {{limit}}. Upgraden Sie Ihren Plan, um größere Dateien hochzuladen.',
      description_no_suggested_plan: 'Ihr Plan erlaubt das Hochladen von Dateien bis zu {{limit}}',
      description_unknown_limit:
        'Einige Dateien ueberschreiten die fuer Ihren aktuellen Plan erlaubte Upload-Groesse. Upgraden Sie Ihren Plan, um groessere Dateien hochzuladen.',
    },
    ctaUpgrade: 'Plan upgraden',
    plan: '{{planName}} -> bis zu {{planMaxFileSize}}',
  },
  clientCompatibility: {
    unsupported: {
      title: 'Update erforderlich',
      description:
        'Diese Version wird nicht mehr unterstützt. Das Update ist verpflichtend: Synchronisierung und andere Funktionen sind bis zum Update angehalten.',
    },
    deprecated: {
      title: 'Update empfohlen',
      description:
        'Eine neue Version ist verfügbar. Wir empfehlen, so bald wie möglich zu aktualisieren, um die neuesten Änderungen nicht zu verpassen.',
      descriptionWithDate:
        'Eine neue Version ist verfügbar. Diese Version funktioniert ab dem {{date}} nicht mehr. Wir empfehlen daher, so bald wie möglich zu aktualisieren.',
    },
    update: 'Jetzt aktualisieren',
  },
};
