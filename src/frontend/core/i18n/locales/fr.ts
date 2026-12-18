/* eslint-disable sonarjs/no-hardcoded-passwords */
import { Translation } from '../i18n.types';

export const fr: Translation = {
  login: {
    signInBrowser: 'Se connecter avec le navigateur',
    createAccount: 'Créer un compte',
    welcome: 'Bienvenue chez Internxt',
    noAccount: "Vous n'avez pas de compte ?",
  },
  onboarding: {
    slides: {
      welcome: {
        title: 'Internxt Desktop',
        description:
          'Bienvenue dans Internxt!\n\nSauvegardez vos fichiers avec Drive, protégez-les contre les logiciels malveillants avec Antivirus et optimisez les performances avec Cleaner — tout en préservant votre vie privée.',
        'take-tour': 'Visite guidée',
      },
      drive: {
        title: 'Drive',
        description:
          'Accédez à tous vos fichiers depuis le dossier Internxt Drive dans la barre latérale de {{platform_app}}.\n\nChoisissez d’économiser de l’espace avec des fichiers disponibles uniquement en ligne, ou gardez l’essentiel accessible hors ligne — tout reste sécurisé et synchronisé sur tous vos appareils.',
      },
      antivirus: {
        title: 'Antivirus',
        description:
          'Protégez votre appareil contre les logiciels malveillants et les menaces en ligne.\n\nInternxt Antivirus vous protège grâce à des analyses en temps réel et une sécurité axée sur la confidentialité.',
      },
      backups: {
        title: 'Backup',
        description:
          'Avec la fonction de sauvegarde améliorée d’Internxt, vous pouvez désormais sauvegarder vos dossiers en toute sécurité sur le cloud afin de libérer de l’espace localement.\n\nVous pouvez également ajuster la fréquence des sauvegardes selon vos besoins.',
      },
      cleaner: {
        title: 'Cleaner',
        description:
          'Libérez de l’espace localement et optimisez les performances de votre appareil.\n\nNotre nettoyeur détecte et supprime les fichiers inutiles afin que votre appareil fonctionne sans encombre.',
      },
      'onboarding-completed': {
        title: 'Vous êtes prêt, profitez de votre vie privée !',
        'desktop-ready': {
          title: 'Internxt est prêt',
          description: 'Accédez à vos fichiers stockés depuis la barre latérale de votre {{platform_phrase}}.',
        },
      },
    },
    common: {
      'onboarding-progress': '{{current_slide}} de {{total_slides}}',
      'open-drive': 'Ouvrir Internxt',
      continue: 'Continuer',
      skip: 'Sauter',
      'platform-phrase': {
        windows: 'navigateur de fichiers',
      },
      new: 'Nouveau',
    },
  },
  widget: {
    header: {
      usage: {
        of: 'de',
        upgrade: 'Acheter maintenant',
      },
      dropdown: {
        new: 'Nouveau',
        preferences: 'Préférences',
        sync: 'Synchroniser',
        issues: "Liste d'erreurs",
        support: 'Aide',
        antivirus: 'Antivirus',
        logout: 'Déconnecter',
        referAndEarn: 'Parrainez et gagnez',
        quit: 'Fermer',
        'logout-confirmation': {
          title: 'Se déconnecter de cet appareil?',
          message: "Internxt ne s'affichera pas sans un compte connecté.",
          confirm: 'Se déconnecter',
          cancel: 'Annuler',
        },
        cleaner: 'Cleaner',
        mailBridge: 'Mail Bridge',
      },
    },
    body: {
      activity: {
        operation: {
          DELETE_ERROR: 'Erreur de suppression',
          DELETED: 'Déplacé vers la corbeille',
          DOWNLOAD_CANCEL: 'Téléchargement annulé',
          DOWNLOAD_ERROR: 'Erreur de téléchargement',
          DOWNLOADED: 'Téléchargé',
          DOWNLOADING: 'Téléchargement en cours',
          MODIFIED: 'Modifié',
          MODIFY_ERROR: 'Erreur de modification',
          MOVE_ERROR: 'Erreur de déplacement',
          MOVED: 'Déplacé',
          RENAME_ERROR: 'Erreur de renommage',
          RENAMED: 'Renommé',
          UPLOAD_ERROR: 'Erreur de téléversement',
          UPLOADED: 'Téléversé',
          UPLOADING: 'Téléversement en cours',
        },
      },
      upToDate: {
        title: 'Vos fichiers sont à jour',
        subtitle: "L'activité de synchronisation s'affichera ici",
      },
    },
    footer: {
      'action-description': {
        syncing: 'Synchronisation de vos fichiers',
        updated: 'Synchronisation complète',
        failed: 'Échec de la synchronisation',
        'sync-pending': 'Synchronisation en attente',
        'upload-pending_one': '{{count}} fichier non téléversé',
        'upload-pending_other': '{{count}} fichiers non téléversés',
      },
      errors: {
        lock: 'Synchronisation bloquée par un autre dispositif',
        offline: 'Non connecté à Internet',
      },
    },
    'sync-error': {
      title: "Impossible d'obtenir le contenu à distance",
      message: 'Nous avons des problèmes pour récupérer votre contenu depuis le nuage, veuillez réessayer ',
      button: 'Essayez à nouveau ',
    },
    banners: {
      'discover-backups': {
        title: 'INTERNXT SAUVEGARDES',
        body: 'Gardez une copie de secours de vos dossiers et fichiers les plus importants.',
        action: 'Sauvegarder',
      },
    },
  },
  settings: {
    header: {
      section: {
        GENERAL: 'Général',
        ACCOUNT: 'Compte',
        BACKUPS: 'Sauvegardes',
        ANTIVIRUS: 'Antivirus',
        CLEANER: 'Cleaner',
        MAIL_BRIDGE: 'Mail Bridge',
        VPN: 'VPN',
      },
    },
    general: {
      language: {
        label: 'Langue',
        options: {
          es: 'Español (Espagnole)',
          en: 'English (Anglaise)',
          fr: 'Français (Français)',
          de: 'Deutsch (Allemand)',
        },
      },
      theme: {
        label: 'Apparence',
        options: {
          system: 'Système',
          light: 'Lumière',
          dark: 'Sombre',
        },
      },
      device: {
        section: 'Nom du dispositif',
        action: {
          edit: 'Editer',
          cancel: 'Annuler',
          save: 'Enregistrer',
        },
      },
      'auto-startup': 'Démarrer Internxt au démarrage du système',
      sync: {
        folder: 'Emplacement Drive virtuel',
        changeLocation: "Changer d'emplacement",
      },
      'app-info': {
        'open-logs': 'Ouvrir les registres',
        more: "Plus d'informations sur Internxt",
      },
    },
    account: {
      logout: 'Déconnecter',
      usage: {
        display: 'Utilisé {{used}} sur {{total}}',
        upgrade: 'Acheter',
        change: 'Changement',
        plan: 'Plan actuel',
        free: 'Gratuit',
        loadError: {
          title: "Impossible d'obtenir les détails de votre utilisation",
          action: 'Réessayer',
        },
        current: {
          used: 'utilisés',
          of: 'de',
          'in-use': 'utilisé',
        },
        full: {
          title: 'Votre espace de stockage est plein',
          subtitle:
            "Vous ne pouvez pas télécharger, synchroniser ou sauvegarder des fichiers. Mettez votre forfait à niveau ou supprimez des fichiers pour économiser de l'espace.",
        },
      },
    },
    backups: {
      title: 'Dossiers de sauvegarde',
      'add-folders': 'Cliquez sur + pour sélectionner les dossiers que vous souhaitez sauvegarder',
      'selected-folder_other': '{{count}} dossiers',
      activate: 'Sauvegarder vos dossiers',
      'view-backups': 'Parcourir les backups',
      'selected-folders-title': 'Dossiers sélectionnés',
      'select-folders': 'Changer les dossiers',
      'last-backup-had-issues': 'La dernière sauvegarde a rencontré quelques problèmes',
      'see-issues': 'Voir des problèmes',
      'backing-up': 'Sauvegarde...',
      enable: {
        message: 'Enregistrez automatiquement une copie de vos fichiers les plus importants dans le cloud',
        action: 'Faites une sauvegarde maintenant',
      },
      action: {
        start: 'Faire une copie ',
        stop: 'Arrêter la sauvegarde',
        'last-run': 'Dernière exécution',
        download: 'Télécharger',
        stopDownload: 'Arrêter le téléchargement',
        downloading: 'Téléchargement de la sauvegarde',
      },
      frequency: {
        title: 'Fréquence de téléchargement',
        options: {
          '1h': 'Toutes les heures',
          '6h': 'Toutes les 6 heures',
          '12h': 'Toutes les 12 heures',
          '24h': 'Tous les jours',
          manually: 'Manuellement',
        },
        warning:
          'Les dossiers ne seront pas automatiquement sauvegardés tant que vous n’aurez pas cliqué sur « Sauvegarder maintenant ». Ce mode n’est pas recommandé.',
      },
      folders: {
        'no-folders': 'Pas encore de sauvegardes',
        'no-folders-to-download': 'Pas de dossiers à télécharger',
        save: 'Sauvegarder',
        cancel: 'Annuler',
        error: 'Nous n’avons pas trouvé le dossier sélectionné',
      },
      delete: {
        title: 'Supprimer la sauvegarde',
        explanation: 'Cette sauvegarde sera supprimée du cloud, tous les dossiers et fichiers resteront sur cet ordinateur',
        action: 'Supprimer la sauvegarde',
        'deletion-modal': {
          title: 'Arrêter la sauvegarde de ',
          explanation:
            'Cette sauvegarde sera supprimée définitivement du cloud, tous les dossiers et fichiers resteront sur cet ordinateur.',
          'explanation-2': 'Cette action est irréversible.',
          confirm: 'Oui, supprimer',
          cancel: 'Annuler',
        },
      },
      stop: {
        modal: {
          title: 'Arrêter la sauvegarde en cours',
          explanation: "Il reste encore des fichiers qui n'ont pas été téléchargés. Arrêter la sauvegarde quand même?",
          'explanation-2': '',
          confirm: 'Arrêter la sauvegarde',
          cancel: 'Annuler',
        },
      },
    },
    antivirus: {
      featureLocked: {
        title: 'Fonction verrouillée',
        subtitle: 'Veuillez mettre à niveau votre plan pour utiliser cette fonctionnalité.',
        action: 'Mettre à niveau',
      },
      errorState: {
        title: "Une erreur s'est produite lors de l'analyse du répertoire",
        button: 'Réessayer',
      },
      scanOptions: {
        stopScan: "Arrêter l'analyse",
        systemScan: {
          text: 'Analyse du système antivirus',
          action: "Démarrer l'analyse",
        },
        customScan: {
          text: "Analyse personnalisée de l'antivirus",
          action: 'Choisir',
          selector: {
            files: 'Fichiers',
            folders: 'Dossiers',
          },
        },
        removeMalware: {
          actions: {
            cancel: 'Annuler',
            remove: 'Supprimer',
          },
          actionRequired: {
            title: 'Action requise',
            description:
              'La suppression du logiciel malveillant supprimera également définitivement le dossier de votre espace de stockage afin de protéger votre appareil. Cette action est irréversible.',
            confirmToContinue: 'Veuillez confirmer pour continuer.',
          },
          securityWarning: {
            title: 'Avertissement de sécurité',
            description: 'Le logiciel malveillant est toujours présent et votre appareil est menacé.',
            confirmToCancel: 'Êtes-vous sûr de vouloir annuler?',
          },
        },
      },
      scanProcess: {
        countingFiles: 'Comptage des fichiers...',
        scanning: 'Analyse en cours...',
        scannedFiles: 'Fichiers analysés',
        detectedFiles: 'Fichiers détectés',
        errorWhileScanning: "Une erreur s'est produite lors de l'analyse des éléments. Veuillez réessayer.",
        noFilesFound: {
          title: 'Aucune menace détectée',
          subtitle: 'Aucune action supplémentaire requise',
        },
        malwareFound: {
          title: 'Malware détecté',
          subtitle: 'Veuillez examiner et supprimer les menaces.',
          action: 'Supprimer le malware',
        },
        scanAgain: 'Analyser à nouveau',
      },
      filesContainingMalwareModal: {
        title: 'Fichiers contenant des malwares',
        selectedItems: 'Sélectionné {{selectedFiles}} sur {{totalFiles}}',
        selectAll: 'Tout sélectionner',
        actions: {
          cancel: 'Annuler',
          remove: 'Supprimer',
        },
      },
    },
    cleaner: {
      selectAllCheckbox: 'Tout sélectionner',
      mainView: {
        cleanup: 'Nettoyer',
      },
      generateReportView: {
        title: 'Pas encore de scans',
        description:
          "Analysez votre système pour trouver les fichiers que vous pouvez supprimer en toute sécurité pour libérer de l'espace.",
        generateReport: "Exécuter l'analyse",
      },
      loadingView: {
        title: 'Attendez un instant.',
        description: 'Nous générons votre rapport...',
      },
      sizeIndicatorView: {
        selectCategory: 'Sélectionnez une catégorie pour',
        previewContent: 'aperçu du contenu',
        saveUpTo: "Économisez jusqu'à",
        ofYourSpace: 'de votre espace',
      },
      cleanupConfirmDialogView: {
        title: 'Confirmer le nettoyage',
        description:
          'Cette action supprimera définitivement les fichiers sélectionnés de votre appareil. Cette action ne peut pas être annulée. Veuillez confirmer pour continuer.',
        cancelButton: 'Annuler',
        confirmButton: 'Supprimer les fichiers ',
      },
      cleaningView: {
        cleaningProcess: {
          title: 'Nettoyage...',
          stopCleanButton: 'Arrêter le nettoyage',
          deletedFiles: 'Fichiers supprimés',
          freeSpaceGained: 'Espace libre gagné',
        },
        cleaningFinished: {
          title: 'Votre appareil est propre',
          subtitle: "Aucune autre action n'est nécessaire",
          finish: 'Terminer',
        },
      },
    },
  },
  issues: {
    title: "Liste d'erreurs",
    tabs: {
      sync: 'Synchronisation',
      backups: 'Sauvegardes',
      general: 'Général',
    },
    'no-issues': 'Aucune erreur trouvée',
    actions: {
      'find-folder': 'Trouver un dossier',
    },
    errors: {
      CANNOT_REGISTER_VIRTUAL_DRIVE: 'Le lecteur virtuel ne peut pas être enregistré',
      EMPTY_FILES_EXCEEDED: 'La limite de fichiers vides est dépassée',
      EMPTY_FILES_NOT_ALLOWED: 'Les fichiers vides ne sont pas autorisés. Mettez à niveau votre plan pour obtenir plus de fonctionnalités',
      FILE_NOT_READY: 'Le fichier est utilisé par un autre programme',
      FILE_SIZE_TOO_BIG: 'Le fichier est trop grand',
      FOLDER_ACCESS_DENIED: "L'app n'a pas le droit d'accéder à cette dossier",
      INVALID_WINDOWS_NAME: String.raw`Windows ne permet pas les noms contenant \ / : * ? " < > | ou se terminant par un espace ou un point`,
      NETWORK_CONNECTIVITY_ERROR: 'Erreur de connectivité réseau',
      NOT_ENOUGH_SPACE: "Vous n'avez pas assez d'espace pour compléter l'opération",
      PINNED_FILE_NOT_DOWNLOADED:
        "Le téléchargement n'a pas pu se terminer. Choisissez à nouveau « Toujours conserver sur cet appareil » pour réessayer",
      RECOVERY_SYNC_NOT_PRESERVED:
        'La récupération n’a pas pu déplacer cet élément hors de votre dossier Drive en toute sécurité, il a donc été laissé en place. Relancez la récupération pour réessayer',
      SERVER_INTERNAL_ERROR: 'Erreur de serveur interne',
      UPLOAD_FAILED: "Le fichier n'a pas pu être téléversé",
    },
  },
  common: {
    cancel: 'Annuler',
    close: 'Fermer',
  },
  mailBridge: {
    lockedView: {
      title: 'Mail Bridge fait partie de Premium',
      description:
        'Bridge déchiffre votre boîte mail Internxt localement afin que vous puissiez lire et envoyer des e-mails depuis Apple Mail, Outlook ou Thunderbird. Votre offre actuelle ne l’inclut pas encore.',
      features: {
        anyClient: { title: 'Lire dans n’importe quel client', description: 'Apple Mail, Outlook, Thunderbird.' },
        localDecryption: { title: 'Déchiffrement local', description: 'Les clés ne quittent jamais cet appareil.' },
        sameAccount: { title: 'Même compte', description: 'Utilise la boîte mail que vous avez déjà.' },
      },
      upgradePlan: 'Mettre à niveau',
      comparePlans: 'Comparer les offres',
      signedInAs: 'Connecté en tant que {{email}}',
      signedInAsWithPlan: 'Connecté en tant que {{email}} · offre {{planName}}',
    },
    turnedOffView: {
      title: 'Mail Bridge est desactive',
      description:
        'Activez-le et Internxt ouvrira un pont IMAP/SMTP local pour {{email}}, le compte auquel vous etes deja connecte. Rien d’autre a configurer, ni de connexion supplementaire.',
      activate: {
        title: 'Activer Mail Bridge',
        description: 'Demarre le pont local et commence a dechiffrer votre boite mail.',
        action: 'Activer',
      },
      startOnLogin: {
        title: 'Activer Mail Bridge au demarrage d’Internxt',
        description:
          'Desactive par defaut : Bridge reste inactif jusqu’a ce que vous l’activiez, aucun processus en arriere-plan ne s’execute donc sans votre accord.',
      },
      securityNotice: 'Bridge ecoute uniquement sur 127.0.0.1 : vos cles ne quittent jamais cet appareil.',
    },
    startingView: {
      title: 'Demarrage de Mail Bridge',
      description: 'Preparation de la connexion locale chiffree a votre boite mail.',
    },
    setupRequiredView: {
      title: 'Creez d’abord votre adresse Internxt Mail',
      description:
        'Mail Bridge est inclus dans votre forfait, mais ce compte n’a pas encore de boite mail. Choisissez votre adresse sur mail.internxt.com et Bridge s’y connectera automatiquement. Aucune connexion supplementaire n’est necessaire.',
      card: {
        title: 'Configurez votre boite mail',
        description: 'Ouvre mail.internxt.com dans votre navigateur avec la session {{email}}.',
        action: 'Creer une adresse',
      },
      steps: {
        chooseAddress: 'Choisissez votre adresse et votre domaine sur le web.',
        returnToBridge: 'Revenez ici. Bridge le detectera automatiquement.',
        activate: 'Activez Mail Bridge et connectez votre client de messagerie.',
      },
      checkMailbox: 'Je l’ai cree',
      notice: 'Aucune boite mail trouvee pour ce compte.',
    },
    errorView: {
      title: 'Mail Bridge s’est arrete de maniere inattendue',
      description:
        'Votre courrier est en securite. Rien n’a ete perdu et aucun message n’a quitte cet appareil. Bridge s’est arrete et votre client de messagerie ne peut pas s’y connecter tant qu’il n’est pas relance.',
      tryAgain: 'Reessayer',
      viewLogs: 'Voir les journaux',
      contactSupport: 'Contacter le support',
      leaveOff: 'Le laisser desactive pour le moment',
      portInUse: {
        title: 'Le port {{port}} est deja utilise par une autre application',
        description: 'Fermez l’application qui utilise le port {{port}}, puis reessayez.',
      },
      generic: {
        title: 'Mail Bridge n’a pas pu demarrer',
        description: 'Reessayez ou consultez les journaux pour plus de details.',
      },
    },
    runningView: {
      title: 'Mail Bridge est actif',
      resync: 'Resynchroniser',
      resyncing: 'Synchronisation...',
      resyncRequested: 'Demande envoyee',
      resyncFailed: 'Demande impossible',
      turnOff: 'Desactiver',
      decrypting: 'Dechiffrement de votre boite mail · {{percentage}}% · {{completed}} sur {{total}} messages',
      upToDate: 'Tout est à jour · vérifié à {{time}}',
      waitingForSync: 'En attente de la première synchronisation réussie',
      timeLeft: '~{{minutes}} min restantes',
      clientSetup: {
        title: 'Connecter un client mail',
        description: 'Utilisez ces reglages pour connecter votre client mail.',
        setupAutomatically: 'Configurer {{client}} automatiquement',
        manualSettings: 'Reglages manuels',
        localOnly: 'LOCAL UNIQUEMENT',
        showPassword: 'Afficher le mot de passe',
        copyAll: 'Tout copier',
        copyToClipboard: 'Copier dans le presse-papiers',
        copied: 'Copié !',
        hostname: 'Nom d’hote',
        incoming: 'entrant',
        outgoing: 'sortant',
        port: 'Port',
        username: 'Nom d’utilisateur',
        password: 'Mot de passe',
        security: 'Securite',
        notice: 'Mail Bridge ne demarrera pas seul. Activez le demarrage automatique dans les reglages si vous le preferez.',
      },
      settings: {
        title: 'Reglages de Mail Bridge',
        startOnLoginDescription: 'Laissez cette option désactivée pour garder Bridge inactif jusqu’à son activation manuelle.',
        description: 'Ils s’appliquent a {{email}} sur cet appareil.',
        localPorts: 'Ports locaux',
        localPortsDescription: 'Modifiez-les seulement si une autre application les utilise deja.',
        imap: 'IMAP',
        smtp: 'SMTP',
        restartNotice: 'Bridge redemarre et les clients connectes se reconnectent seuls.',
        cancel: 'Annuler',
        save: 'Enregistrer les modifications',
      },
    },
  },
  vpn: {
    lockedView: {
      title: 'Le VPN n’est pas inclus dans votre forfait',
      description:
        'Le VPN fait transiter votre trafic par les serveurs d’Internxt : les sites voient une adresse IP Internxt au lieu de la vôtre. Votre forfait actuel ne l’inclut pas encore.',
      features: {
        hideIp: { title: 'Masquez votre IP', description: 'Les sites voient une adresse Internxt.' },
        chooseCountry: { title: 'Choisissez un pays', description: 'Naviguez depuis un autre endroit.' },
        noExtraApp: { title: 'Aucune autre app', description: 'Connectez-vous depuis Internxt Drive.' },
      },
      upgradePlan: 'Améliorer le forfait',
      comparePlans: 'Comparer les forfaits',
    },
    locationPicker: {
      title: 'Emplacement',
    },
    disconnectedView: {
      title: 'Le VPN est désactivé',
      description:
        'Faites transiter le trafic de votre appareil par les serveurs d’Internxt pour masquer votre adresse IP et naviguer depuis un autre pays.',
      connect: 'Se connecter',
      connecting: 'Connexion…',
    },
    connectedView: {
      title: 'Connecté à {{country}}',
      disconnect: 'Se déconnecter',
      ipAddress: 'Adresse IP',
      timeConnected: 'Temps de connexion',
    },
    interruptedView: {
      title: "Le VPN s'est déconnecté de manière inattendue",
      description: "Votre connexion n'est plus protégée. Reconnectez-vous.",
      retry: 'Réessayer',
      viewIssues: 'Voir les erreurs',
      contactSupport: 'Contacter le support',
    },
  },
  maxFileSizeRejectionModal: {
    single: {
      title: 'Ce fichier est trop volumineux pour votre plan actuel',
      description: "Votre plan permet de télécharger des fichiers jusqu'à {{limit}}. Mettez à jour votre plan pour télécharger ce fichier.",
      description_no_suggested_plan: "Votre plan permet de télécharger des fichiers jusqu'à {{limit}}",
      description_unknown_limit:
        'Ce fichier depasse la taille de telechargement autorisee pour votre plan actuel. Mettez a jour votre plan pour telecharger des fichiers plus volumineux.',
    },
    multiple: {
      title: 'Certains fichiers sont trop volumineux pour votre plan actuel',
      description:
        "Votre plan permet de télécharger des fichiers jusqu'à {{limit}}. Mettez à jour votre plan pour télécharger des fichiers plus volumineux.",
      description_no_suggested_plan: "Votre plan permet de télécharger des fichiers jusqu'à {{limit}}",
      description_unknown_limit:
        'Certains fichiers depassent la taille de telechargement autorisee pour votre plan actuel. Mettez a jour votre plan pour telecharger des fichiers plus volumineux.',
    },
    ctaUpgrade: 'Mettre à jour le plan',
    plan: "{{planName}} -> jusqu'à {{planMaxFileSize}}",
  },
  clientCompatibility: {
    unsupported: {
      title: 'Mise à jour obligatoire',
      description:
        "Cette version n'est plus prise en charge. La mise à jour est obligatoire : la synchronisation et les autres fonctionnalités sont arrêtées jusqu'à la mise à jour.",
    },
    deprecated: {
      title: 'Mise à jour recommandée',
      description:
        'Une nouvelle version est disponible. Nous vous recommandons de mettre à jour dès que possible pour ne pas manquer les dernières nouveautés.',
      descriptionWithDate:
        'Une nouvelle version est disponible. Cette version cessera de fonctionner le {{date}}, nous vous recommandons donc de mettre à jour dès que possible.',
    },
    update: 'Mettre à jour',
  },
};
