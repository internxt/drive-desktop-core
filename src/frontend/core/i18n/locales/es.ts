/* eslint-disable sonarjs/no-hardcoded-passwords */
import { Translation } from '../i18n.types';

export const es: Translation = {
  login: {
    signInBrowser: 'Iniciar sesión en el navegador',
    createAccount: 'Crear cuenta',
    welcome: 'Bienvenido a Internxt',
    noAccount: '¿No tienes cuenta?',
  },
  onboarding: {
    slides: {
      welcome: {
        title: 'Internxt Desktop',
        description:
          '¡Bienvenido a Internxt!\n\nHaz copias de seguridad de tus archivos con Drive, protégelos contra malware con Antivirus y optimiza el rendimiento con Cleaner — todo mientras mantienes tu privacidad protegida.',
        'take-tour': 'Hacer recorrido',
      },
      drive: {
        title: 'Drive',
        description:
          'Accede a todos tus archivos desde la carpeta de Internxt Drive en la barra lateral de {{platform_app}}.\n\nElige ahorrar espacio con archivos disponibles solo en línea o mantener los esenciales sin conexión — todo permanece seguro y sincronizado en todos tus dispositivos.',
      },
      antivirus: {
        title: 'Antivirus',
        description:
          'Protege tu dispositivo contra el malware y las amenazas en línea.\n\nInternxt Antivirus te mantiene seguro con análisis en tiempo real y una seguridad que prioriza tu privacidad.',
      },
      backups: {
        title: 'Backup',
        description:
          'Con la función de copia de seguridad mejorada de Internxt, ahora puedes hacer copias seguras de tus carpetas en la nube para liberar espacio localmente.\n\nTambién puedes ajustar la frecuencia de las copias de seguridad según tus necesidades.',
      },
      cleaner: {
        title: 'Cleaner',
        description:
          'Libera espacio localmente y optimiza el rendimiento de tu dispositivo.\n\nNuestro limpiador detecta y elimina archivos innecesarios para que tu dispositivo funcione sin problemas.',
      },
      'onboarding-completed': {
        title: 'Ya está todo listo, ¡disfruta de tu privacidad!',
        'desktop-ready': {
          title: 'Internxt está listo',
          description: 'Accede a tus archivos almacenados desde la barra lateral de tu {{platform_phrase}}.',
        },
      },
    },
    common: {
      'onboarding-progress': '{{current_slide}} de {{total_slides}}',
      continue: 'Continuar',
      'open-drive': 'Abrir Internxt',
      skip: 'Saltar',
      'platform-phrase': {
        windows: 'explorador de archivos',
      },
      new: 'Nuevo',
    },
  },
  widget: {
    header: {
      usage: {
        of: 'de',
        upgrade: 'Comprar espacio',
      },
      dropdown: {
        new: 'Nuevo',
        preferences: 'Preferencias',
        sync: 'Sincronizar',
        issues: 'Lista de errores',
        support: 'Ayuda',
        antivirus: 'Antivirus',
        logout: 'Cerrar sesión',
        referAndEarn: 'Recomienda y gana',
        quit: 'Salir',
        'logout-confirmation': {
          title: '¿Cerrar sesión en este dispositivo?',
          message: 'Internxt no se mostrará sin una cuenta iniciada.',
          confirm: 'Cerrar sesión',
          cancel: 'Cancelar',
        },
        cleaner: 'Cleaner',
        mailBridge: 'Mail Bridge',
      },
    },
    body: {
      activity: {
        operation: {
          DELETE_ERROR: 'Error de eliminación',
          DELETED: 'Movido a la papelera',
          DOWNLOAD_CANCEL: 'Descarga cancelada',
          DOWNLOAD_ERROR: 'Error de descarga',
          DOWNLOADED: 'Descargado',
          DOWNLOADING: 'Descargando',
          MODIFIED: 'Modificado',
          MODIFY_ERROR: 'Error de modificación',
          MOVE_ERROR: 'Error de movimiento',
          MOVED: 'Movido',
          RENAME_ERROR: 'Error de renombrado',
          RENAMED: 'Renombrado',
          UPLOAD_ERROR: 'Error de subida',
          UPLOADED: 'Subido',
          UPLOADING: 'Subiendo',
        },
      },
      upToDate: {
        title: 'Tus archivos están actualizados',
        subtitle: 'La actividad de sincronización se mostrará aquí',
      },
    },
    footer: {
      'action-description': {
        syncing: 'Sincronizando tus archivos',
        updated: 'Sincronizado',
        failed: 'Sincronización fallida',
        'sync-pending': 'Sincronización pendiente',
        'upload-pending_one': '{{count}} archivo sin subir',
        'upload-pending_other': '{{count}} archivos sin subir',
      },
      errors: {
        lock: 'Sincronización bloqueada por otro dispositivo',
        offline: 'No hay conexión a internet',
      },
    },
    'sync-error': {
      title: 'No se puede acceder al contenido',
      message: 'Parece que hay problemas para obtener el contenido de la nube, por favor inténtalo de nuevo',
      button: 'Reintentar',
    },
    banners: {
      'discover-backups': {
        title: ' COPIAS DE SEGURIDAD DE INTERNXT',
        body: 'Mantén una copia de seguridad de tus carpetas y archivos más importantes.',
        action: 'Hacer copia',
      },
    },
  },
  settings: {
    header: {
      section: {
        GENERAL: 'General',
        ACCOUNT: 'Cuenta',
        BACKUPS: 'Backups',
        ANTIVIRUS: 'Antivirus',
        CLEANER: 'Cleaner',
        MAIL_BRIDGE: 'Mail Bridge',
        VPN: 'VPN',
      },
    },
    general: {
      language: {
        label: 'Idioma',
        options: {
          es: 'Español (Español)',
          en: 'English (Inglés)',
          fr: 'Français (Francés)',
          de: 'Deutsch (Alemán)',
        },
      },
      theme: {
        label: 'Apariencia',
        options: {
          system: 'Sistema',
          light: 'Claro',
          dark: 'Oscuro',
        },
      },
      device: {
        section: 'Nombre del dispositivo',
        action: {
          edit: 'Editar',
          cancel: 'Cancelar',
          save: 'Guardar',
        },
      },
      'auto-startup': 'Iniciar Internxt al arrancar el sistema',
      sync: {
        folder: 'Ubicación Drive virtual',
        changeLocation: 'Cambiar ubicación',
      },
      'app-info': {
        'open-logs': 'Abrir registros',
        more: 'Más información sobre Internxt',
      },
    },
    account: {
      logout: 'Cerrar sesión',
      usage: {
        display: 'Usado {{used}} de {{total}}',
        upgrade: 'Comprar espacio',
        change: 'Cambiar',
        plan: 'Plan actual',
        free: 'Gratis',
        loadError: {
          title: 'No se han podido obtener tus datos de uso',
          action: 'Reintentar',
        },
        current: {
          used: 'usado',
          of: 'de',
          'in-use': 'usado',
        },
        full: {
          title: 'Tu almacenamiento está lleno',
          subtitle:
            'No puedes subir, sincronizar ni hacer copias de seguridad de archivos. Amplía ahora tu plan o elimina archivos para ahorrar espacio.',
        },
      },
    },
    backups: {
      title: 'Carpetas de copia de seguridad',
      'add-folders': 'Haz clic en + para hacer una copia de seguridad de tus carpetas',
      'selected-folder_other': '{{count}} carpetas',
      activate: 'Hacer copia de seguridad de tus carpetas',
      'view-backups': 'Explorar backups',
      'selected-folders-title': 'Carpetas seleccionadas',
      'select-folders': 'Cambiar carpetas',
      'last-backup-had-issues': 'La última copia de seguridad tuvo algunos problemas',
      'see-issues': 'Ver problemas',
      'backing-up': 'Haciendo la copia',
      enable: {
        message: 'Guarda una copia de tus archivos más importantes en la nube automáticamente',
        action: 'Haz una copia de seguridad ahora',
      },
      action: {
        start: 'Hacer copia',
        stop: 'Stop backup',
        'last-run': 'Última ejecución',
        download: 'Descargar',
        stopDownload: 'Detener descarga',
        downloading: 'Descargando copia de seguridad',
      },
      frequency: {
        title: 'Frecuencia de subida',
        options: {
          '1h': 'Cada hora',
          '6h': 'Cada 6 horas',
          '12h': 'Cada 12 horas',
          '24h': 'Cada día',
          manually: 'Manual',
        },
        warning:
          "Las carpetas no se respaldarán automáticamente hasta que haga clic en 'Copia de seguridad ahora'. Este modo no se recomienda.",
      },
      folders: {
        'no-folders': 'No hay carpetas seleccionadas',
        'no-folders-to-download': 'No hay carpetas para descargar',
        save: 'Guardar',
        cancel: 'Cancelar',
        error: 'No pudimos encontrar la carpeta seleccionada',
      },
      delete: {
        title: 'Eliminar copia de seguridad',
        explanation: 'Esta copia de seguridad se eliminará de la nube, todas las carpetas y archivos permanecerán en este ordenador',
        action: 'Eliminar copia de seguridad',
        'deletion-modal': {
          title: 'Borrar copia de seguridad?',
          explanation:
            'Esta copia de seguridad se eliminará permanentemente de la nube, todas las carpetas y archivos permanecerán en este ordenador.',
          'explanation-2': 'Esta acción no se puede deshacer.',
          confirm: 'Sí, eliminar',
          cancel: 'Cancelar',
        },
      },
      stop: {
        modal: {
          title: 'Detener copia de seguridad en curso',
          explanation: 'Todavía hay archivos que no se han subido. ¿Detener la copia de seguridad de todos modos?',
          'explanation-2': '',
          confirm: 'Detener',
          cancel: 'Cancelar',
        },
      },
    },
    antivirus: {
      featureLocked: {
        title: 'Función bloqueada',
        subtitle: 'Por favor, actualiza tu plan para usar esta función.',
        action: 'Actualizar',
      },
      errorState: {
        title: 'Algo salió mal al escanear el directorio',
        button: 'Intentar de nuevo',
      },
      scanOptions: {
        stopScan: 'Detener escaneo',
        systemScan: {
          text: 'Escaneo del sistema antivirus',
          action: 'Iniciar escaneo',
        },
        customScan: {
          text: 'Escaneo personalizado del antivirus',
          action: 'Elegir',
          selector: {
            files: 'Archivos',
            folders: 'Carpetas',
          },
        },
        removeMalware: {
          actions: {
            cancel: 'Cancelar',
            remove: 'Eliminar',
          },
          actionRequired: {
            title: 'Acción requerida',
            description:
              'Al eliminar el malware, también se eliminará permanentemente la carpeta de tu almacenamiento para proteger tu dispositivo. Esta acción no se puede deshacer.',
            confirmToContinue: 'Confirma para continuar.',
          },
          securityWarning: {
            title: 'Advertencia de seguridad',
            description: 'El malware sigue presente y tu dispositivo está en riesgo.',
            confirmToCancel: '¿Estás seguro de que deseas cancelar?',
          },
        },
      },
      scanProcess: {
        countingFiles: 'Contando archivos...',
        scanning: 'Escaneando...',
        scannedFiles: 'Archivos escaneados',
        detectedFiles: 'Archivos detectados',
        errorWhileScanning: 'Ocurrió un error al escanear los elementos. Por favor, intenta nuevamente.',
        noFilesFound: {
          title: 'No se encontraron amenazas',
          subtitle: 'No es necesario realizar más acciones',
        },
        malwareFound: {
          title: 'Malware detectado',
          subtitle: 'Por favor, revisa y elimina las amenazas.',
          action: 'Eliminar malware',
        },
        scanAgain: 'Escanear nuevamente',
      },
      filesContainingMalwareModal: {
        title: 'Archivos que contienen malware',
        selectedItems: 'Seleccionados {{selectedFiles}} de {{totalFiles}}',
        selectAll: 'Seleccionar todo',
        actions: {
          cancel: 'Cancelar',
          remove: 'Eliminar',
        },
      },
    },
    cleaner: {
      selectAllCheckbox: 'Seleccionar todo',
      mainView: {
        cleanup: 'Limpiar',
      },
      generateReportView: {
        title: 'Ningún escaneo todavía',
        description: 'Escanee su sistema para encontrar archivos que pueda eliminar de forma segura y liberar espacio.',
        generateReport: 'Ejecutar escaneo',
      },
      loadingView: {
        title: 'Espera un momento',
        description: 'Estamos generando tu informe...',
      },
      sizeIndicatorView: {
        selectCategory: 'Seleccione una categoría para',
        previewContent: 'obtener una vista previa del contenido',
        saveUpTo: 'Ahorra hasta',
        ofYourSpace: 'de tu espacio',
      },
      cleanupConfirmDialogView: {
        title: 'Confirmar borrado',
        description:
          'Esta acción eliminará permanentemente los archivos seleccionados de tu dispositivo. Esta acción no se puede deshacer. Confirme para continuar.',
        cancelButton: 'Cancelar',
        confirmButton: 'Eliminar archivos',
      },
      cleaningView: {
        cleaningProcess: {
          title: 'Limpiando...',
          stopCleanButton: 'Detener limpieza',
          deletedFiles: 'Archivos eliminados',
          freeSpaceGained: 'Espacio libre ganado',
        },
        cleaningFinished: {
          title: 'Tu dispositivo está limpio',
          subtitle: 'No es necesario realizar ninguna otra acción',
          finish: 'Finalizar',
        },
      },
    },
  },
  issues: {
    title: 'Lista de errores',
    tabs: {
      sync: 'Sincronización',
      backups: 'Copias de seguridad',
      general: 'General',
    },
    'no-issues': 'No se han encontrado errores',
    actions: {
      'find-folder': 'Buscar la carpeta',
    },
    errors: {
      CANNOT_REGISTER_VIRTUAL_DRIVE: 'No se puede registrar el drive virtual',
      EMPTY_FILES_EXCEEDED: 'Se ha superado el límite de archivos vacíos',
      EMPTY_FILES_NOT_ALLOWED: 'No se permiten archivos vacíos. Mejora tu plan para obtener más funciones',
      FILE_NOT_READY: 'El archivo lo está usando otro programa',
      FILE_SIZE_TOO_BIG: 'Archivo es demasiado grande',
      FOLDER_ACCESS_DENIED: 'La app no tiene permiso para acceder a esta carpeta',
      INVALID_WINDOWS_NAME: String.raw`Windows no permite nombres que incluyan \ / : * ? " < > | o que terminen en espacio o punto`,
      NETWORK_CONNECTIVITY_ERROR: 'Error de conectividad de red',
      NOT_ENOUGH_SPACE: 'No tienes suficiente espacio para completar la operación',
      PINNED_FILE_NOT_DOWNLOADED:
        'No se pudo terminar de descargar. Vuelve a marcar «Mantener siempre en este dispositivo» para reintentarlo',
      RECOVERY_SYNC_NOT_PRESERVED:
        'La recuperación no pudo mover este elemento fuera de tu carpeta de Drive de forma segura, así que se ha dejado en su sitio. Vuelve a ejecutar la recuperación para reintentarlo',
      SERVER_INTERNAL_ERROR: 'Error interno del servidor',
      UPLOAD_FAILED: 'No se ha podido subir el archivo',
    },
  },
  common: {
    cancel: 'Cancelar',
    close: 'Cerrar',
  },
  mailBridge: {
    lockedView: {
      title: 'Mail Bridge forma parte de Premium',
      description:
        'Bridge descifra tu buzón de Internxt localmente para que puedas leer y enviar correos desde Apple Mail, Outlook o Thunderbird. Tu plan actual aún no lo incluye.',
      features: {
        anyClient: { title: 'Lee en cualquier cliente', description: 'Apple Mail, Outlook, Thunderbird.' },
        localDecryption: { title: 'Descifrado local', description: 'Las claves nunca salen de este dispositivo.' },
        sameAccount: { title: 'La misma cuenta', description: 'Usa el buzón que ya tienes.' },
      },
      upgradePlan: 'Mejorar plan',
      comparePlans: 'Comparar planes',
      signedInAs: 'Has iniciado sesión como {{email}}',
      signedInAsWithPlan: 'Has iniciado sesión como {{email}} · plan {{planName}}',
    },
    turnedOffView: {
      title: 'Mail Bridge esta desactivado',
      description:
        'Activalo e Internxt abrira un puente IMAP/SMTP local para {{email}}, la cuenta con la que ya has iniciado sesion. No hay nada mas que configurar ni otro inicio de sesion.',
      activate: {
        title: 'Activar Mail Bridge',
        description: 'Inicia el puente local y comienza a descifrar tu buzon.',
        action: 'Activar',
      },
      startOnLogin: {
        title: 'Activar Mail Bridge al iniciar Internxt',
        description:
          'Desactivado por defecto: Bridge permanece inactivo hasta que lo actives, por lo que no se ejecuta ningun proceso en segundo plano si no lo deseas.',
      },
      securityNotice: 'Bridge solo escucha en 127.0.0.1: tus claves nunca salen de este dispositivo.',
    },
    startingView: {
      title: 'Iniciando Mail Bridge',
      description: 'Preparando la conexion local cifrada de tu buzon.',
    },
    setupRequiredView: {
      title: 'Crea primero tu direccion de Internxt Mail',
      description:
        'Mail Bridge esta incluido en tu plan, pero esta cuenta aun no tiene un buzon. Elige tu direccion en mail.internxt.com y Bridge se conectara automaticamente. No necesitas iniciar sesion de nuevo.',
      card: {
        title: 'Configura tu buzon',
        description: 'Abre mail.internxt.com en tu navegador con la sesion iniciada como {{email}}.',
        action: 'Crear direccion',
      },
      steps: {
        chooseAddress: 'Elige tu direccion y dominio en la web.',
        returnToBridge: 'Vuelve aqui. Bridge lo detectara automaticamente.',
        activate: 'Activa Mail Bridge y conecta tu cliente de correo.',
      },
      checkMailbox: 'Ya lo he creado',
      notice: 'Todavia no se ha encontrado ningun buzon en esta cuenta.',
    },
    errorView: {
      title: 'Mail Bridge se detuvo inesperadamente',
      description:
        'Tu correo esta seguro. No se perdio nada ni salio ningun mensaje de este dispositivo. Bridge se cerro y tu cliente de correo no puede conectarse hasta que vuelva a estar en funcionamiento.',
      tryAgain: 'Intentar de nuevo',
      viewLogs: 'Ver registros',
      contactSupport: 'Contactar con soporte',
      leaveOff: 'Dejarlo apagado por ahora',
      portInUse: {
        title: 'El puerto {{port}} ya esta en uso por otra aplicacion',
        description: 'Cierra la aplicacion que usa el puerto {{port}} y vuelve a intentarlo.',
      },
      generic: {
        title: 'No se pudo iniciar Mail Bridge',
        description: 'Vuelve a intentarlo o consulta los registros para obtener mas detalles.',
      },
    },
    runningView: {
      title: 'Mail Bridge esta en funcionamiento',
      resync: 'Resincronizar',
      resyncing: 'Sincronizando...',
      resyncRequested: 'Solicitado',
      resyncFailed: 'No se pudo solicitar',
      turnOff: 'Desactivar',
      decrypting: 'Descifrando tu buzon · {{percentage}}% · {{completed}} de {{total}} mensajes',
      upToDate: 'Todo está actualizado · comprobado a las {{time}}',
      waitingForSync: 'Esperando la primera sincronización correcta',
      timeLeft: '~{{minutes}} min restantes',
      clientSetup: {
        title: 'Conecta un cliente de correo',
        description: 'Usa estos ajustes para conectar tu cliente de correo.',
        setupAutomatically: 'Configurar {{client}} automaticamente',
        manualSettings: 'Configuracion manual',
        localOnly: 'SOLO LOCAL',
        showPassword: 'Mostrar contraseña',
        copyAll: 'Copiar todo',
        copyToClipboard: 'Copiar al portapapeles',
        copied: 'Copiado!',
        hostname: 'Nombre de host',
        incoming: 'entrante',
        outgoing: 'saliente',
        port: 'Puerto',
        username: 'Usuario',
        password: 'Contraseña',
        security: 'Seguridad',
        notice: 'Mail Bridge no se iniciara solo. Activa el inicio automatico en ajustes si lo prefieres.',
      },
      settings: {
        title: 'Ajustes de Mail Bridge',
        startOnLoginDescription: 'Déjalo desactivado para que Bridge permanezca inactivo hasta que lo actives tú.',
        description: 'Se aplican a {{email}} en este dispositivo.',
        localPorts: 'Puertos locales',
        localPortsDescription: 'Cambialos solo si otra aplicacion ya los utiliza.',
        imap: 'IMAP',
        smtp: 'SMTP',
        restartNotice: 'Bridge se reinicia y los clientes conectados se reconectan solos.',
        cancel: 'Cancelar',
        save: 'Guardar cambios',
      },
    },
  },
  vpn: {
    lockedView: {
      title: 'La VPN no está incluida en tu plan',
      description:
        'La VPN envía tu tráfico a través de los servidores de Internxt, así las webs ven una dirección IP de Internxt en lugar de la tuya. Tu plan actual todavía no la incluye.',
      features: {
        hideIp: { title: 'Oculta tu IP', description: 'Las webs ven una dirección de Internxt.' },
        chooseCountry: { title: 'Elige un país', description: 'Navega desde otra ubicación.' },
        noExtraApp: { title: 'Sin otra app', description: 'Conéctate desde Internxt Drive.' },
      },
      upgradePlan: 'Mejorar plan',
      comparePlans: 'Comparar planes',
    },
    locationPicker: {
      title: 'Ubicación',
    },
    disconnectedView: {
      title: 'La VPN está desactivada',
      description:
        'Envía el tráfico de tu dispositivo a través de los servidores de Internxt para ocultar tu dirección IP y navegar desde otro país.',
      connect: 'Conectar',
      connecting: 'Conectando…',
    },
    connectedView: {
      title: 'Conectado a {{country}}',
      disconnect: 'Desconectar',
      ipAddress: 'Dirección IP',
      timeConnected: 'Tiempo conectado',
    },
    interruptedView: {
      title: 'La VPN se ha desconectado inesperadamente',
      description: 'Tu conexión ya no está protegida. Vuelve a conectarte.',
      retry: 'Reintentar',
      viewIssues: 'Ver errores',
      contactSupport: 'Contactar con soporte',
    },
  },
  maxFileSizeRejectionModal: {
    single: {
      title: 'Este archivo es demasiado grande para su plan actual',
      description: 'Su plan permite subir archivos de hasta {{limit}}. Actualice su plan para cargar este archivo.',
      description_no_suggested_plan: 'Su plan permite subir archivos de hasta {{limit}}',
      description_unknown_limit:
        'Este archivo supera el tamano de subida permitido para su plan actual. Actualice su plan para subir archivos mas grandes.',
    },
    multiple: {
      title: 'Algunos archivos son demasiado grandes para su plan actual',
      description: 'Su plan permite subir archivos de hasta {{limit}}. Actualice su plan para cargar archivos más grandes.',
      description_no_suggested_plan: 'Su plan permite subir archivos de hasta {{limit}}',
      description_unknown_limit:
        'Algunos archivos superan el tamano de subida permitido para su plan actual. Actualice su plan para subir archivos mas grandes.',
    },
    ctaUpgrade: 'Mejorar plan',
    plan: '{{planName}} -> hasta {{planMaxFileSize}}',
  },
  clientCompatibility: {
    unsupported: {
      title: 'Actualización obligatoria',
      description:
        'Esta versión ya no es compatible. La actualización es obligatoria: la sincronización y otras funciones están detenidas hasta que actualice.',
    },
    deprecated: {
      title: 'Actualización recomendada',
      description: 'Hay una nueva versión disponible. Le recomendamos actualizar lo antes posible para no perderse los últimos cambios.',
      descriptionWithDate:
        'Hay una nueva versión disponible. Esta versión dejará de funcionar el {{date}}, por lo que le recomendamos actualizar lo antes posible.',
    },
    update: 'Actualizar ahora',
  },
};
