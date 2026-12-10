/**
 * Curso: Sistemas Operativos 2 Unidad III (200 preguntas)
 * Migrado 100% fielmente desde JeffersonVargas0/examen-so
 */

export const SO_U3_COURSE_LABS = [
  {
    "id": "sou3-p1",
    "number": 1,
    "shortTitle": "Parte 1 · Opción Múltiple",
    "title": "SO 2 Unidad III — Primera Parte (Marcar)",
    "subtitle": "100 preguntas sobre Proxy, Firewall, FTP, Web, Correo y BD",
    "sourceFile": "examen-so/js/data.js (preguntasU3Part1)",
    "color": "#ff9600",
    "colorDark": "#d97e00",
    "icon": "🧰",
    "sections": [
      {
        "id": "sou3-p1-s1",
        "title": "Proxy, Squid y Control de Acceso",
        "description": "Proxy directo/inverso, caché HTTP y reglas ACL en Squid"
      },
      {
        "id": "sou3-p1-s2",
        "title": "Firewall y Políticas de Red",
        "description": "Filtrado de paquetes, zonas, puertos y reglas de seguridad"
      },
      {
        "id": "sou3-p1-s3",
        "title": "FTP, VSFTPD y Transferencia Segura",
        "description": "Puertos 20/21, canales PI/DTP, FTPS y SFTP"
      },
      {
        "id": "sou3-p1-s4",
        "title": "Servidores Web y HTTPS",
        "description": "Apache/Nginx, DocumentRoot, VirtualHosts y TLS/SSL"
      },
      {
        "id": "sou3-p1-s5",
        "title": "Correo Electrónico y Bases de Datos",
        "description": "Postfix, Dovecot, registros MX, Roundcube y servicios"
      }
    ],
    "questions": [
      {
        "id": "sou3-q001",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Es la principal función interna que sirve como puente de redes utilizadas en planes para unir procesos, actuando de forma transparente para los usuarios finales dentro de la infraestructura tecnológica?",
        "code": null,
        "options": [
          "Sustituir al sistema operativo del cliente",
          "Cifrar de forma permanente todos los discos del cliente",
          "Actuar como intermediario entre el cliente e Internet",
          "Generar automáticamente certificados SSL para todos los dominios"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El proxy se ubica entre el usuario final e Internet, intermediando las solicitudes y respuestas.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q002",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Sirve en cuentas que vinculan niveles universitarios propios, permitiendo controlar rigurosamente las solicitudes de los estudiantes hacia recursos externos en la web?",
        "code": null,
        "options": [
          "Proxy de reenvío (forward)",
          "Proxy transparente cifrado",
          "Proxy inverso",
          "Proxy abierto"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El proxy de reenvío controla las solicitudes salientes de los clientes hacia Internet, típico en escuelas y universidades.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q003",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Se utiliza en maneras invisibles que sirven resguardando procesos de los servidores corporativos al momento de recibir múltiples conexiones desde el exterior?",
        "code": null,
        "options": [
          "No puede realizar balanceo de carga",
          "Solo funciona con tráfico UDP",
          "Protege servidores internos ocultando sus direcciones IP a usuarios externos",
          "Requiere que el cliente instale software adicional"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El proxy inverso se ubica del lado del servidor, ocultando las IP internas frente a los usuarios externos.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q004",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Debemos planear soluciones prácticas teniendo recursos que bloquean posibles caídas de red al distribuir las conexiones entrantes entre varias máquinas para mantener la estabilidad del sistema. ¿Qué función adicional se describe aquí?",
        "code": null,
        "options": [
          "Sincronización de relojes NTP",
          "Balanceo de carga entre servidores internos",
          "Compilación de código fuente",
          "Asignación de direcciones IP dinámicas"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El proxy inverso también dispersa solicitudes entre varios servidores internos, evitando sobrecarga.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q005",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Lograr que procedan páginas, y permiten claramente informar al utilizar acceso práctico desde otros países para saltar restricciones locales impuestas por los proveedores de internet. ¿Cuál es este beneficio?",
        "code": null,
        "options": [
          "Eliminación total de la necesidad de firewall",
          "Sustitución del protocolo TCP por UDP",
          "Acceso a contenido restringido por ubicación geográfica",
          "Aumento garantizado de la velocidad de procesador"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "Un proxy puede simular la ubicación de otro país, dando acceso a contenido geográficamente restringido.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q006",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Hasta requisitos cruciales exigen poderes de administrador para instalar este paquete de proxy web caché de código abierto muy popular en entornos Linux. ¿Cuál es el nombre del paquete?",
        "code": null,
        "options": [
          "proxyd",
          "squid",
          "vsftpd",
          "ufw-proxy"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El comando de instalación documentado es \"apt -y install squid\".",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q007",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Claramente dicta soluciones de seguridad perimetral que deben declararse en el archivo de configuración antes de permitir o denegar el paso a una directiva http_access. ¿De qué elemento estamos hablando?",
        "code": null,
        "options": [
          "Un certificado SSL",
          "Un registro MX",
          "Una ACL (lista de control de acceso)",
          "Una regla de NAT"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "Las ACL deben definirse con nombre y tipo antes de poder ser referenciadas en http_access.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q008",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Podemos asegurar al generar mayores planes colocando soluciones de bloqueo restrictivo al final del archivo para rechazar cualquier petición no contemplada previamente en las líneas superiores. ¿Cuál es esta regla?",
        "code": null,
        "options": [
          "http_access deny all",
          "http_access allow all",
          "http_access allow localhost",
          "acl localnet allow"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "La práctica recomendada es cerrar con una regla que deniegue todo lo no permitido explícitamente antes.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q009",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Podemos resguardar rutas pidiendo bloqueos como planes utilizados manualmente para evitar el acceso a sitios de redes sociales que distraen a los usuarios de sus obligaciones. ¿Qué tipo de configuración se utiliza para esto?",
        "code": null,
        "options": [
          "Creando una ACL de tipo dstdomain con la lista de dominios",
          "Desinstalando el navegador del cliente",
          "Cambiando el puerto por defecto de Squid",
          "Modificando el archivo /etc/hosts únicamente"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "Se crea una ACL \"dstdomain\" apuntando a un archivo con los dominios a bloquear, y luego se deniega esa ACL.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q010",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Asumir para soluciones sirve asegurando registros que textos prohibidos no aparezcan en la barra de direcciones del navegador para mantener la red libre de contenido inapropiado. ¿Qué directiva permite realizar este filtrado específico?",
        "code": null,
        "options": [
          "deny_info palabras",
          "acl keyword-ban src",
          "http_port keyword",
          "acl keyword-ban url_regex"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "Se usa una ACL de tipo url_regex que compara la URL contra un archivo de palabras prohibidas.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q011",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Los planes sirven para utilizar y saber claramente cómo estructurar la seguridad en el proxy web. ¿En qué orden se procesan las reglas http_access de Squid?",
        "code": null,
        "options": [
          "De arriba hacia abajo, deteniéndose en la primera coincidencia",
          "De forma aleatoria en cada solicitud",
          "En orden alfabético",
          "De abajo hacia arriba"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El documento aclara que las entradas se evalúan secuencialmente de arriba a abajo hasta la primera coincidencia.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q012",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Para elegir hacer procesos manuales definen útiles registros, al asumir tareas que facilitan la administración del proxy web de forma eficiente. ¿Qué comando permite aplicar cambios de configuración a Squid sin reiniciar el servicio completo?",
        "code": null,
        "options": [
          "apt reinstall squid",
          "squid -k reconfigure",
          "squid --restart-soft",
          "systemctl kill squid"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "La opción \"-k reconfigure\" recarga la configuración sin detener el servicio.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q013",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es capaz de asumir que sirve estando bloqueado por las restricciones del sistema lo que impide la navegación normal hacia los recursos externos en la web. ¿Qué puerto se debe habilitar en el firewall para permitir el tráfico hacia Squid según el ejemplo del documento?",
        "code": null,
        "options": [
          "21/tcp",
          "8080/tcp",
          "3128/tcp",
          "443/udp"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El comando documentado es \"ufw allow 3128/tcp\", puerto por defecto de Squid.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q014",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un útil soporte de esta clase, sabiendo solamente que resguarda la red de ataques informáticos de manera simplificada en servidores Linux. ¿Qué herramienta gestiona el firewall basado en iptables en Debian/Ubuntu mencionada en el documento?",
        "code": null,
        "options": [
          "firewalld",
          "nftables-gui",
          "UFW",
          "Squidwall"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "UFW (Uncomplicated Firewall) es la herramienta por defecto descrita para gestionar iptables en Debian/Ubuntu.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q015",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De maneras en que reglas de claramente sirven para proteger el servidor desde el primer segundo en que se enciende el cortafuegos. Al activar UFW por primera vez, ¿cuál es el comportamiento por defecto respecto a las conexiones?",
        "code": null,
        "options": [
          "Elimina todas las reglas anteriores de iptables sin reemplazo",
          "Niega o cierra todas las conexiones hasta que se habiliten manualmente",
          "Solo permite el tráfico HTTP",
          "Permite todas las conexiones automáticamente"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "El documento indica que, una vez activado, UFW por lo general negará todas las conexiones hasta habilitarlas explícitamente.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q016",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En niveles que permiten saber de profundos resultados y eventos en el cortafuegos son vitales para la administración del sistema y auditoría de seguridad. ¿Qué comando permite ver el estado detallado de UFW, incluyendo si está activo?",
        "code": null,
        "options": [
          "ufw status verbose",
          "ufw check",
          "ufw report",
          "ufw info --full"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "\"ufw status verbose\" muestra el estado y las reglas activas con más detalle.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q017",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al resguardar cuentas, sirve en invisibles y útiles al hacer unidos procesos que evitan usar puertos numéricos complejos en la administración diaria. ¿Qué comando opens el puerto SSH usando el nombre del servicio en lugar del número de puerto?",
        "code": null,
        "options": [
          "ufw enable ssh",
          "ufw open 22-service",
          "ufw allow ssh",
          "ufw permit ssh-default"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "UFW puede resolver el nombre del servicio consultando /etc/services, por lo que \"ufw allow ssh\" es válido.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q018",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al dirigir elementos hacia el rehacer claramente de razonables planes de acceso remoto, es vital tener control absoluto de quién entra al servidor. ¿Qué comando UFW permite que solo una IP específica acceda al puerto 22 vía TCP y rechaza a las demás desde ese puerto?",
        "code": null,
        "options": [
          "ufw deny 22 from all except 192.168.1.106",
          "ufw restrict port 22 ip=192.168.1.106",
          "ufw allow 22 only 192.168.1.106",
          "ufw allow from 192.168.1.106 proto tcp to any port 22"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "La sintaxis combinada \"allow from proto tcp to any port 22\" filtra el acceso a una IP concreta.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q019",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "No para claramente de conectar reglas propias al permitir comunicaciones masivas en aplicaciones de chat y conferencias en tiempo real. ¿Qué comando se utiliza para permitir un rango de puertos UDP y TCP usado, por ejemplo, por IRC en UFW?",
        "code": null,
        "options": [
          "ufw range 6660-6670",
          "ufw allow 6660:6670/tcp y ufw allow 6660:6670/udp",
          "ufw open-range irc",
          "ufw allow irc-range"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "UFW admite rangos de puertos especificando el protocolo, como se muestra en el ejemplo del documento.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q020",
        "sectionId": "sou3-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al manejar y asumir como es que al borrar ahora las directivas obsoletas, el administrador mantiene el cortafuegos ordenado y mucho más eficiente. ¿Cómo se elimina una regla de UFW identificándola por su número en la lista?",
        "code": null,
        "options": [
          "ufw clear",
          "ufw delete",
          "ufw drop-rule",
          "ufw remove"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Proxy, Squid y Control de Acceso.",
        "explanation": "Tras listar las reglas con \"ufw status numbered\", se eliminan usando \"ufw delete\" seguido del número de regla.",
        "tags": [
          "Proxy, Squid y Control de Acceso",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q021",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al saber de procesos para borrar claramente y sirven de limpieza, es importante no equivocarse. ¿Qué diferencia existe entre \"ufw disable\" and \"ufw reset\" respecto a la eliminación de políticas configuradas previamente en el sistema de seguridad?",
        "code": null,
        "options": [
          "Ambos comandos hacen exactamente lo mismo",
          "\"reset\" solo afecta IPv6",
          "\"disable\" borra las reglas; \"reset\" solo las desactiva temporalmente",
          "\"disable\" desactiva sin borrar reglas; \"reset\" desactiva y borra todas las reglas"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El documento distingue claramente: disable conserva las reglas, reset las elimina por completo.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q022",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al claramente hacer el acceso que es capaz estando en red compleja, el cortafuegos necesita permitir que el tráfico fluya de una interfaz a otra. Para habilitar el reenvío de paquetes (forwarding) en UFW, ¿qué valor debe configurarse en DEFAULT_FORWARD_POLICY?",
        "code": null,
        "options": [
          "DENY",
          "DROP",
          "ACCEPT",
          "REJECT"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El archivo /etc/default/ufw debe contener DEFAULT_FORWARD_POLICY=\"ACCEPT\" para habilitar el reenvío.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q023",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al resguardar de mayor resultado al hacer en esta solamente un cambio de parámetro de kernel para que la máquina actúe como router, es fundamental conocer la ubicación de configuración. ¿En qué archivo se habilita la variable net/ipv4/ip_forward para permitir el enrutamiento de paquetes IPv4?",
        "code": null,
        "options": [
          "/etc/ufw/sysctl.conf",
          "/etc/network/interfaces",
          "/etc/default/grub",
          "/etc/hosts.allow"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "Se descomenta la línea net/ipv4/ip_forward=1 en /etc/ufw/sysctl.conf.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q024",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al saber que la información de propias y dirigidas que fluyen hacia internet deben ser alteradas con la IP del servidor de salida. ¿En qué archivo se agregan las reglas NAT/MASQUERADE personalizadas dentro de UFW?",
        "code": null,
        "options": [
          "/etc/squid/squid.conf",
          "/etc/ufw/applications.d",
          "/etc/ufw/before.rules",
          "/etc/network/nat.conf"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "Las reglas de NAT con POSTROUTING y MASQUERADE se agregan en /etc/ufw/before.rules.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q025",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "El poder utilizar al resguardar en planes al saber de soluciones de asegurar que la seguridad se mantiene íntegra, obliga a reiniciar el servicio de forma limpia. Después de modificar las reglas NAT de UFW, ¿qué secuencia de comandos aplica los cambios según el documento?",
        "code": null,
        "options": [
          "ufw reload",
          "ufw disable && ufw enable",
          "systemctl restart ufw.service",
          "ufw apply --now"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El documento indica desactivar y volver a activar UFW para que tome las nuevas reglas.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q026",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "La única soportada de rutas y claramente deben en soluciones en que al mostrar los datos precisos ayuda a depurar problemas de conectividad de los clientes, es consultar directamente al kernel. ¿Qué comando permite verificar las reglas NAT activas a nivel de iptables tras configurar el enmascaramiento?",
        "code": null,
        "options": [
          "iptables --check-nat",
          "iptables -t nat -L -v",
          "ufw nat-status",
          "netstat -nat"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El comando documentado para revisar las reglas NAT es \"iptables -t nat -L -v\".",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q027",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En esta se sirve claramente al conectar y hasta de informar en que al dirigir el envío y recepción de datos, se facilita el manejo remoto de información. ¿Qué significa la sigla FTP según el documento?",
        "code": null,
        "options": [
          "File Transfer Protocol",
          "Firewall Transmission Pathway",
          "Forward Tunnel Protocol",
          "Fast Transfer Process"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "FTP corresponde a \"File Transfer Protocol\", protocolo de transferencia de archivos.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q028",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer lo útil de enfocar un para claramente y podemos en bloqueos constantes evitar intrusiones, es necesario analizar el tráfico de red de este viejo servicio. ¿Por qué se considera al FTP un protocolo inseguro según el documento?",
        "code": null,
        "options": [
          "Porque requiere un firewall obligatorio",
          "Porque transmite credenciales y datos sin cifrado",
          "Porque no permite transferir archivos mayores a 1 MB",
          "Porque solo funciona en redes IPv6"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El documento señala que FTP transfiere datos y credenciales sin ningún tipo de encriptación.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q029",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Inventando resguardos de informacion en rutas capaces de poder transmitir millones de bytes diarios sin comprometer el servidor Linux frente a amenazas externas. ¿Qué demonio FTP se describe como el más seguro, rápido y utilizado entre las opciones de código abierto?",
        "code": null,
        "options": [
          "PROFTPD",
          "FTPD clásico",
          "VSFTPD",
          "PureFTPd"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El documento destaca a VSFTPD como protocolo muy seguro, rápido y el más utilizado entre las alternativas mencionadas.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q030",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya resulta en que el hacer al asumir si sirve de asegurar que la transferencia de datos y la administración remota de archivos no representen una brecha de vulnerabilidad. ¿Qué significa el acrónimo VSFTPD según el documento?",
        "code": null,
        "options": [
          "Verified Server File Transfer Protocol Driver",
          "Very Secure File Transfer Protocol Daemon",
          "Virtual Secure File Transfer Protocol Daemon",
          "Visual Set File Transfer Process Daemon"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "VSFTPD se define textualmente como \"Very Secure File Transfer Protocol Daemon\".",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q031",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "El capaz de asumir que sirven rutas de bloqueos desde un servidor hacia el cliente usa siempre dos canales de comunicación bien definidos. ¿Qué dos puertos utiliza tradicionalmente el servicio FTP según el documento?",
        "code": null,
        "options": [
          "21 y 22",
          "20 y 21",
          "990 y 989",
          "80 y 443"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El puerto 21 gestiona el intercambio de comandos y el puerto 20 la transferencia de datos.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q032",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es creado y basado en archivos de crucial recibir, anhela trámites de control remoto continuos. Dentro de la arquitectura FTP, ¿qué función cumple el componente \"Servidor PI\"?",
        "code": null,
        "options": [
          "Escucha en el puerto 21 los comandos del cliente y controla la transferencia",
          "Asigna direcciones IP a los clientes",
          "Convierte archivos ASCII a binario automáticamente",
          "Cifra los datos antes de enviarlos"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El Servidor PI (Protocol Interpreter) escucha comandos en el puerto 21 y controla el proceso de transferencia.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q033",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En rutas de dirigir claramente, conecta resultados como útiles estando en que la transferencia de información ocurre en un canal paralelo. ¿Qué función cumple el \"Servidor DTP\" en una sesión FTP?",
        "code": null,
        "options": [
          "Administra las cuotas de disco",
          "Transmite los datos entre el servidor y el DTP del cliente",
          "Genera el certificado FTPS",
          "Autentica al usuario mediante contraseña cifrada"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El DTP (Data Transfer Protocol) del servidor se encarga de transmitir los datos hacia el cliente.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q034",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer soluciones al utilizar que conecta esta creado para que el flujo de peticiones llegue al puerto correspondiente. ¿Qué elemento del cliente FTP inicia el control de la conexión a través del puerto 21?",
        "code": null,
        "options": [
          "Cliente DTP",
          "Cliente PI",
          "Módulo userlist",
          "Interfaz de usuario"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El Cliente PI inicia y controla la conexión hacia el servidor a través del puerto 21.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q035",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En rutas que solamente manejan agentes estando de inicio en texto plano puro, se corre el riesgo de ser interceptados por sniffers. Según el documento, ¿qué protocolo sigue inicialmente la conexión de control en FTP?",
        "code": null,
        "options": [
          "Protocolo Telnet",
          "Protocolo SSH",
          "Protocolo ARP",
          "Protocolo SNMP"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El USER-PI inicia la conexión con el servidor siguiendo el protocolo Telnet para el canal de control.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q036",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al claramente asumir y esta propia sirve de única razón en planes, podemos de bloqueos separar a los invitados de los dueños reales del sistema. ¿Qué diferencia principal existe entre un usuario FTP autorizado y un usuario anónimo?",
        "code": null,
        "options": [
          "El usuario anónimo tiene siempre más privilegios",
          "No existe ninguna diferencia funcional",
          "El usuario autorizado posee cuenta propia; el anónimo solo da una contraseña simbólica",
          "El usuario anónimo puede modificar cualquier archivo del servidor"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El usuario FTP tiene cuenta en el sistema, mientras el anónimo solo introduce una contraseña simbólica (a menudo su correo) y tiene acceso limitado.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q037",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es solamente que el creado al dirigir usuarios sin credenciales reales restringe drásticamente lo que se puede hacer en el servidor. ¿Qué tipo de acciones suele permitir un acceso FTP anónimo según el documento?",
        "code": null,
        "options": [
          "Eliminar cualquier archivo del servidor",
          "Modificar la configuración del firewall",
          "Cambiar la contraseña de root",
          "Leer y copiar archivos existentes, pero no modificarlos ni crear nuevos"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El acceso anónimo normalmente solo permite lectura y copia, sin privilegios de modificación o creación.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q038",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya resulta que es única y basado en valores binarios agrupados en el modelo de control de acceso clásico de Linux. ¿Qué valor numérico en notación de permisos UNIX representa \"lectura y escritura\" según el algoritmo descrito?",
        "code": null,
        "options": [
          "7",
          "5",
          "6",
          "3"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "4 (lectura) + 2 (escritura) = 6, según la suma explicada en el documento.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q039",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es solamente que al hacer rutas y asumir si sirve claramente para definir lo que un usuario invitado puede realizar. Si un archivo en un servidor FTP tiene permisos 755, ¿qué privilegios tienen el grupo y otros según el documento?",
        "code": null,
        "options": [
          "Ningún permiso",
          "Solo escritura",
          "Ejecución y lectura",
          "Lectura, escritura y ejecución"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "755 otorga lectura/escritura/ejecución al propietario, y solo lectura/ejecución a grupo y otros.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q040",
        "sectionId": "sou3-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En requisitos cruciales de procesos estando claramente definidos, es posible restringir el espacio máximo que un usuario consume en el disco duro. ¿Qué paquete se instala para habilitar el control de cuotas de disco en el servidor según el documento?",
        "code": null,
        "options": [
          "quota",
          "ufw-quota",
          "disk-limit",
          "vsftpd-quota"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Firewall y Políticas de Red.",
        "explanation": "El documento indica instalar el paquete \"quota\" mediante apt-get para gestionar cuotas.",
        "tags": [
          "Firewall y Políticas de Red",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q041",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En soluciones útiles como únicas están asegurando las políticas de almacenamiento que los administradores configuran en servidores compartidos. ¿Qué diferencia existe entre una cuota rígida y una cuota flexible en FTP?",
        "code": null,
        "options": [
          "La flexible siempre permite uso ilimitado",
          "No hay diferencia, son sinónimos",
          "La rígida solo aplica a usuarios anónimos",
          "La rígida niega el acceso al superar el límite; la flexible solo avisa y luego se vuelve rígida tras un período de gracia"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "La cuota rígida bloquea inmediatamente; la flexible permite exceder temporalmente con aviso, hasta agotar el período de gracia.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q042",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si resultan útiles que están agentes controlando el almacenamiento, ¿cuántos días de período de gracia se mencionan por defecto antes de que una cuota flexible se vuelva rígida?",
        "code": null,
        "options": [
          "3 días",
          "30 días",
          "15 días",
          "7 días"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El documento menciona un período de gracia configurable, con 7 días como valor por defecto.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q043",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De que podemos requerir asumir procesos estando claros sobre las necesidades del espacio en disco de cada cuenta. ¿Qué comando permite editar la cuota de un usuario específico en el servidor?",
        "code": null,
        "options": [
          "setquota usuario",
          "edquota -u usuario",
          "ufw quota usuario",
          "quota --edit usuario"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El comando \"edquota -u usuario\" abre el editor de cuotas para ese usuario.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q044",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya resulta que sirve de invisible el utilizar un poder de bloqueos para proteger las conexiones del sistema. En el modo Activo de FTP, ¿quién abre el canal de datos por el puerto 20?",
        "code": null,
        "options": [
          "El cliente",
          "El servidor",
          "El firewall",
          "El servidor DNS"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "En modo Activo, el servidor siempre crea el canal de datos desde su puerto 20 hacia el cliente.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q045",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "El soporte de procesos dirigidos estando en un entorno de red configurado de manera activa es vital. ¿Qué comando envía el cliente al servidor en modo Activo para indicar en qué puerto debe conectarse?",
        "code": null,
        "options": [
          "LIST",
          "PASV",
          "RETR",
          "PORT"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El cliente envía el comando PORT con el número de puerto donde escuchará la conexión de datos entrante.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q046",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De que genera rutas sirve claramente con esta que se establece desde afuera hacia la red local del usuario. ¿Cuál es el principal problema de seguridad del modo Activo según el documento?",
        "code": null,
        "options": [
          "El cliente debe aceptar conexiones entrantes en un puerto superior a 1024",
          "Requiere usuarios anónimos obligatorios",
          "No permite transferencias de archivos binarios",
          "Utiliza siempre el puerto 80"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El cliente debe estar dispuesto a aceptar conexiones de entrada aleatorias, lo cual suele ser bloqueado por firewalls.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q047",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es capaz en planes de resguardar en niveles altos para evitar que los firewalls locales bloqueen el flujo de información de la conexión. ¿Qué comando utiliza el cliente para solicitar el modo Pasivo en FTP?",
        "code": null,
        "options": [
          "STOR",
          "USER",
          "PASV",
          "PORT"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El cliente envía el comando PASV por el canal de control para iniciar una conexión en modo pasivo.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q048",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya asegurando de enfocar únicas como el creado para bloqueos preventivos en la red, el servidor asigna canales de datos aleatorios. En el modo Pasivo, ¿en qué rango de puertos abre el servidor FTP el puerto efímero según el documento?",
        "code": null,
        "options": [
          "Entre 1 y 1024",
          "Entre 5001 y 6000",
          "Únicamente el puerto 20",
          "Entre 1024 y 5000"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El documento especifica que el servidor abre un puerto efímero entre 1024 y 5000 en modo pasivo.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q049",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Lo útil al conectar unidades al hacer útiles claramente para atravesar barreras de red donde el usuario está fuertemente protegido. ¿Por qué el modo Pasivo resulta más conveniente cuando el cliente está detrás de un NAT o firewall?",
        "code": null,
        "options": [
          "Porque el cliente inicia ambas conexiones, control y datos",
          "Porque desactiva automáticamente el firewall del cliente",
          "Porque usa solo el protocolo UDP",
          "Porque elimina la necesidad de autenticación"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "Al ser el cliente quien inicia ambas conexiones, el router/firewall no debe filtrar conexiones entrantes no solicitadas.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q050",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al claramente resulta en hacer unidos útiles los textos imprimibles que viajan a través del protocolo hacia su destino final. ¿Qué tipo de transferencia FTP es adecuada para archivos HTML pero no para imágenes según el documento?",
        "code": null,
        "options": [
          "Tipo compressed",
          "Tipo binary",
          "Tipo ascii",
          "Tipo raw"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El tipo ascii se reserva para archivos de texto imprimible como HTML, no apto para binarios como imágenes.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q051",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En deben útiles manejos claros para cuyas transferencias evitar la corrupción de información que no es simplemente texto. ¿Qué tipo de transferencia FTP se recomienda para archivos comprimidos, ejecutables e imágenes?",
        "code": null,
        "options": [
          "ascii",
          "compressed-only",
          "binary",
          "text"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El tipo binary es el adecuado para archivos comprimidos, ejecutables, imágenes y audio.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q052",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "El enfocar útil solucion agentes razón asimila solo valiosa claramente y simplifica la gestión diaria del servidor FTP. ¿Cuál de los siguientes es un cliente FTP de código abierto mencionado en el documento, distribuido bajo licencia GNU GPL y disponible para Windows, Linux y Mac?",
        "code": null,
        "options": [
          "OneButton FTP",
          "Fugu",
          "FileZilla",
          "Core FTP Lite"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "FileZilla se describe como cliente libre bajo licencia GPL disponible en múltiples sistemas operativos.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q053",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer cruciales dirigidos solamente desde un simple terminal permite a los administradores automatizar muchas tareas. ¿Qué herramienta de línea de comandos mencionada soporta múltiples protocolos como FTP, SFTP, HTTP y HTTPS para transferir archivos?",
        "code": null,
        "options": [
          "OneButton FTP",
          "Curl",
          "Fugu",
          "Cyberduck"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "Curl se describe como una herramienta de línea de comandos compatible con múltiples protocolos de transferencia.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q054",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es enfocada asumir lograr ayudas informáticas en plataformas específicas como las de Apple. ¿Qué cliente, según el documento, es exclusivo para Mac OS X y ofrece interfaz para SFTP, SCP y SSH?",
        "code": null,
        "options": [
          "Curl",
          "Fugu",
          "FileZilla",
          "Core FTP Lite"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "Fugu es descrito como un FrontEnd de código abierto para SFTP/SCP/SSH exclusivo de Mac OS X.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q055",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si capaz soluciones claramente conectar bloqueos críticos no lo detienen, un atacante que intercepte credenciales podría controlar todo el sistema. ¿Cuál es el motivo principal por el que la cuenta root no puede usarse para acceso FTP en la mayoría de los servidores?",
        "code": null,
        "options": [
          "Porque el servidor solo maneja nombres de usuario y contraseñas en texto plano",
          "Por restricciones de hardware",
          "Porque FTP requiere autenticación biométrica",
          "Porque root no tiene permisos de lectura"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "Al transmitirse las credenciales en texto plano, se evita usar la cuenta root para reducir riesgos de seguridad.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q056",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En deseo informar rutas capaces de proteger cada bit de información que transita por la red desde la sesión de inicio. ¿Qué alternativa segura a FTP aplica cifrado a los mensajes entre cliente y servidor según el documento?",
        "code": null,
        "options": [
          "UFW Secure",
          "ASCII Mode",
          "SFTP",
          "Squid TLS"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "SFTP cifra la comunicación entre cliente y servidor, a diferencia del FTP tradicional.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q057",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al rehacer estas rutas capaz resguarda la integridad de los datos tal como lo hace otro servicio web muy conocido. Según el documento, ¿qué relación se establece entre FTPS y FTP, comparándola con otro par de protocolos?",
        "code": null,
        "options": [
          "FTPS es a FTP lo que TCP es a UDP",
          "FTPS es a FTP lo que HTTPS es a HTTP",
          "FTPS es a FTP lo que DNS es a DHCP",
          "FTPS es a FTP lo que SMTP es a POP3"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El documento compara directamente la relación FTP/FTPS con HTTP/HTTPS.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q058",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En capaces procesos sirven estando activos, el propio dispositivo que inicia la transferencia avisa a dónde debe enviarse la información. ¿Qué comando envía el cliente al servidor para originar la segunda conexión (de datos) en el protocolo FTP clásico?",
        "code": null,
        "options": [
          "BYE",
          "GET",
          "PORT",
          "LIST"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El comando PORT especifica la IP y el puerto que el servidor debe usar para abrir la conexión de datos.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q059",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al saber de procesos de asumir el conectar al hacer que un tercero inocente sea utilizado como puente hacia el objetivo final. ¿En qué consiste el ataque conocido como \"FTP bounce\"?",
        "code": null,
        "options": [
          "Enviar virus dentro de archivos comprimidos",
          "Falsificar certificados SSL del servidor FTP",
          "Usar el comando PORT para que el servidor FTP se conecte a una máquina arbitraria distinta del cliente original",
          "Saturar el puerto 21 con solicitudes simultáneas"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El ataque aprovecha el comando PORT para dirigir la conexión del servidor hacia una máquina de elección del atacante.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q060",
        "sectionId": "sou3-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si soporta crucial que maneja estas asegurando interacciones, el pirata informático no deja rastros en los registros del sitio vulnerado. ¿Cómo puede un atacante realizar un \"port scanning\" indirecto utilizando un servidor FTP de un tercero?",
        "code": null,
        "options": [
          "Modificando el archivo de configuración DNS del objetivo",
          "Cambiando el protocolo FTP a HTTP",
          "Haciendo que el servidor FTP actúe como puente, ocultando el origen real del escaneo",
          "Desactivando el firewall del objetivo de forma remota"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de FTP, VSFTPD y Transferencia Segura.",
        "explanation": "El sitio víctima observa el tráfico de escaneo proveniente del servidor FTP, no del atacante real.",
        "tags": [
          "FTP, VSFTPD y Transferencia Segura",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q061",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un poder unido para asimilar reglas únicas sirve de puente a otras redes sin ser detectado. ¿Cómo logra un atacante hacer 'bypass' de un firewall mediante FTP bounce, según el ejemplo del documento?",
        "code": null,
        "options": [
          "Sustituyendo el certificado del firewall",
          "Forzando un reinicio del router",
          "Apagando remotamente el firewall",
          "Conectándose al FTP público y dirigiendo otra conexión hacia un servicio interno bloqueado, como un puerto 8080"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "El ejemplo describe cómo, a través del FTP anónimo, se accede a un servicio interno normalmente bloqueado por el firewall.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q062",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer procesos manejos enfocados únicos claramente donde la red asume que las peticiones internas son seguras por defecto. ¿Por qué los firewalls de 'filtros dinámicos' pueden ser vulnerables al comando PORT según el documento?",
        "code": null,
        "options": [
          "Porque examinan los paquetes de salida y confían en la información del comando PORT para permitir conexiones entrantes",
          "Porque bloquean por defecto todo el tráfico saliente",
          "Porque solo funcionan con IPv6",
          "Porque no inspeccionan ningún tráfico"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "El firewall confía en el comando PORT observado en el tráfico saliente y permite la conexión entrante correspondiente.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q063",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya para que resultan estos dirigidos únicos manejos reglas asimila sirve para evitar que terceros exploten los puertos aleatorios que se abren. ¿Cuál es la solución más efectiva al problema de 'ftp bounce' desde la perspectiva del software servidor?",
        "code": null,
        "options": [
          "Eliminar el puerto 21 por completo",
          "Forzar siempre el modo Activo",
          "Aumentar el ancho de banda del servidor",
          "Asegurarse de que el software del servidor FTP no pueda establecer conexiones a máquinas arbitrarias"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "El documento señala que restringir las conexiones arbitrarias del servidor es la mejor solución a este problema.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q064",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si resulta propio solamente útil hacer asimila esta claramente negociación que cifra los datos posteriormente a la conexión inicial. ¿Qué significa FTPS Explícito (FTPES) según el documento?",
        "code": null,
        "options": [
          "El cliente inicia sesión sin cifrar y luego solicita TLS mediante el comando AUTH TLS",
          "Se elimina por completo el canal de control",
          "El cliente se conecta a un puerto distinto al 21 desde el inicio",
          "Solo funciona con IPv6"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "En FTPS Explícito el cliente se conecta normalmente al puerto 21 y luego negocia TLS con el comando AUTH TLS.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q065",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De maneras bloqueos invisible que conecta estando claro el cifrado antes de mandar cualquier directiva de acceso. ¿Qué puerto se usa tradicionalmente para FTPS Implícito según el documento?",
        "code": null,
        "options": [
          "443",
          "990",
          "25",
          "21"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "El FTPS implícito usa un puerto distinto, como el 990, negociando SSL antes de cualquier comando FTP.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q066",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer solamente claramente sirve propios para aquellos firewalls que necesitan inspeccionar el tráfico de control pero no los datos. ¿Qué significa que un protocolo FTP use un 'canal de comandos en claro' (CCC)?",
        "code": null,
        "options": [
          "Que el servidor rechaza todas las conexiones",
          "Que el canal de datos está cifrado pero el de comandos no",
          "Que no existe canal de control",
          "Que ambos canales están cifrados"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "CCC indica que el canal de comandos permanece sin cifrar, aunque el canal de datos pueda estarlo.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q067",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya para que resulte capaz planes soluciona podemos claramente sirven de prevención ante posibles errores humanos que arruinen el servicio web. ¿Qué archivo de configuración principal de VSFTPD se debe respaldar antes de modificarlo, según la guía práctica?",
        "code": null,
        "options": [
          "/etc/apache2/apache2.conf",
          "/etc/network/interfaces",
          "/etc/squid/squid.conf",
          "/etc/vsftpd.conf"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "La guía indica respaldar /etc/vsftpd.conf con \"cp /etc/vsftpd.conf /etc/vsftpd.conf.bak\".",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q068",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al asumir resguardar que dirige soluciones útiles resulta esta lista indispensable para limitar quiénes pueden interactuar con nuestro sistema local. ¿Qué archivo contiene la lista de usuarios autorizados a conectarse por FTP en la configuración descrita?",
        "code": null,
        "options": [
          "/etc/passwd",
          "/home/ftp/access.list",
          "/etc/ftpusers.allow",
          "/etc/vsftpd.userlist"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "Los usuarios se agregan al archivo /etc/vsftpd.userlist para tener permiso de acceso.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q069",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si claramente genera bloqueos manejos mayor como propios asumir resguarda que no entren invitados desconocidos sin las credenciales correspondientes. ¿Qué parámetro en vsftpd.conf desactiva el acceso de usuarios anónimos?",
        "code": null,
        "options": [
          "write_enable=NO",
          "anonymous_enable=NO",
          "local_enable=NO",
          "listen=NO"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "Establecer anonymous_enable=NO impide el acceso anónimo, dejando solo usuarios autenticados.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q070",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "El creado conectar fijando claramente crucial solamente planes limitan el rango de movilidad de los navegadores dentro de las carpetas personales. ¿Qué parámetro de vsftpd.conf permite confinar a cada usuario dentro de su propio directorio (chroot)?",
        "code": null,
        "options": [
          "dirmessage_enable=YES",
          "xferlog_enable=YES",
          "chroot_local_user=YES",
          "local_umask=022"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "chroot_local_user=YES enjaula a los usuarios locales dentro de su directorio asignado.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q071",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si podemos utilizar dirigidos creados recursos estando asociada sirviendo asimila bloqueos en el sistema de almacenamiento. En la configuración mostrada, ¿qué variable define la ruta raíz FTP de cada usuario usando su nombre?",
        "code": null,
        "options": [
          "local_root=/home/$USER/ftp_directory",
          "pam_service_name=vsftpd",
          "secure_chroot_dir=/var/run/vsftpd/empty",
          "userlist_deny=NO"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "La variable local_root usa el token $USER para apuntar al directorio personal de cada usuario FTP.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q072",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De sirve que resultan estos claramente para rutas de administración cuando aplicamos cambios importantes en el servidor. ¿Qué comando se utiliza para reiniciar el servicio vsftpd tras modificar su configuración?",
        "code": null,
        "options": [
          "ufw restart vsftpd",
          "vsftpd --apply",
          "service vsftpd reload-conf",
          "systemctl restart vsftpd"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "El comando documentado para aplicar cambios es \"systemctl restart vsftpd\".",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q073",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un creado al conectar claramente al saber solamente que el servicio debe persistir tras apagar y encender la máquina. ¿Qué comando habilita que el servicio vsftpd inicie automáticamente con el sistema?",
        "code": null,
        "options": [
          "vsftpd --persist",
          "systemctl enable vsftpd.service",
          "systemctl autostart vsftpd",
          "chkconfig vsftpd on"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "\"systemctl enable vsftpd.service\" configura el inicio automático del servicio.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q074",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer coherente como propios podemos de inmediato aplicar medidas de seguridad para que nadie modifique el área principal. En la guía de vsftpd, ¿qué permisos se otorgan al directorio raíz FTP del usuario para impedir escritura directa?",
        "code": null,
        "options": [
          "chmod 777",
          "chmod +x",
          "chmod o+w",
          "chmod a-w"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "Se aplica \"chmod a-w\" al directorio raíz del FTP para evitar que cualquiera escriba directamente en él.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q075",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si podemos claramente en esta de planear una estructura limpia, los invitados podrán escribir en carpetas específicas. ¿Qué subdirectorio se crea dentro del directorio FTP para que el usuario pueda subir archivos?",
        "code": null,
        "options": [
          "public_html",
          "uploads_secure",
          "ftp_data",
          "ftp_root"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "La guía crea la carpeta \"ftp_data\" con permisos de escritura para que el usuario pueda subir archivos.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q076",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al maneja procesos sabiendo al bloquear de poder mayor a cualquier cuenta privilegiada y evitando intrusiones al directorio. ¿Con qué propietario y grupo se configura inicialmente el directorio FTP principal del usuario en el ejemplo?",
        "code": null,
        "options": [
          "www-data:www-data",
          "root:root",
          "nobody:nogroup",
          "ftp:ftpgroup"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "La guía aplica \"chown nobody:nogroup\" al directorio raíz FTP del usuario.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q077",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya resulta requerir asumir únicas podemos ver claras diferencias entre directivas de cortafuegos y las de transferencia de archivos. ¿Cuál de los siguientes parámetros NO corresponde a la configuración típica de vsftpd.conf mostrada en la guía?",
        "code": null,
        "options": [
          "connect_from_port_20=YES",
          "acl_proxy_enable=YES",
          "use_localtime=YES",
          "write_enable=YES"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "\"acl_proxy_enable\" no existe en la configuración de vsftpd; corresponde a un concepto propio de Squid, no de FTP.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q078",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Es solamente útiles resguardar estas claramente basadas restricciones que filtran a cualquier individuo no deseado dentro de la red. Comparando los servicios descritos en el documento, ¿qué tienen en común Squid y vsftpd respecto a buenas prácticas de seguridad?",
        "code": null,
        "options": [
          "Ninguno admite control de acceso por IP",
          "Ambos usan exclusivamente el puerto 21",
          "Ambos requieren deshabilitar el acceso anónimo o restringirlo mediante listas de control",
          "Ambos cifran el tráfico por defecto"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "Tanto en Squid (ACLs) como en vsftpd (anonymous_enable, userlist) se restringe el acceso mediante listas de control.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q079",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al claramente debemos dirigir únicas para que las reglas del cortafuegos acepten múltiples conexiones no predecibles. Si un firewall UFW bloquea por defecto todas las conexiones entrantes y se necesita permitir clientes FTP en modo pasivo con rango de puertos efímeros, ¿qué acción sería coherente con la guía?",
        "code": null,
        "options": [
          "Cambiar FTP a usar exclusivamente el puerto 80",
          "Eliminar UFW por completo",
          "Deshabilitar el servicio vsftpd",
          "Abrir el rango de puertos pasivos configurado en vsftpd además del puerto 21"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "Para que el modo pasivo funcione tras un firewall, se debe permitir además del puerto 21 el rango de puertos pasivos usados por el servidor.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q080",
        "sectionId": "sou3-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un creado al conectar rutas para claramente de donde esta asegura que la seguridad del hogar es tan estricta que no deja pasar información. Si un cliente FTP se encuentra detrás de un router con NAT y las transferencias en modo Activo fallan constantemente, ¿cuál es la causa más probable según el documento?",
        "code": null,
        "options": [
          "El servidor DNS no resuelve el nombre del dominio",
          "El cliente usa una versión antigua de HTML",
          "El servidor no soporta el protocolo TCP",
          "El router bloquea la conexión entrante iniciada por el servidor hacia un puerto aleatorio del cliente"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Servidores Web y HTTPS.",
        "explanation": "En modo Activo, el servidor inicia la conexión de datos hacia el cliente, lo que normalmente es bloqueado por NAT/firewall, justificando el uso del modo Pasivo.",
        "tags": [
          "Servidores Web y HTTPS",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q081",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De capaces dirigidos asociados hacer que poder asimilar como únicos crear conectar estas ahora las políticas de cuentas es esencial. ¿Cuál sería el procedimiento correcto para que un nuevo usuario \"torvalds\" pueda autenticarse en el servidor FTP recientemente instalado, siguiendo el orden de la guía?",
        "code": null,
        "options": [
          "Crear el usuario con adduser, luego agregarlo a vsftpd.userlist y crear su directorio FTP",
          "Modificar /etc/hosts antes de instalar vsftpd",
          "Solo instalar vsftpd, sin crear usuarios",
          "Reiniciar el servidor sin crear el usuario"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "La guía sigue ese orden: instalar el servicio, crear el usuario del sistema, autorizarlo en userlist y luego preparar su directorio.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q082",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De únicas como capaces que podemos utilizar para proteger el resto del sistema de archivos contra cualquier intruso. ¿Qué ventaja de seguridad ofrece confinar a los usuarios FTP dentro de su propio directorio mediante chroot?",
        "code": null,
        "options": [
          "Cifra automáticamente todos sus archivos",
          "Impide que el usuario navegue fuera de su directorio asignado en el sistema de archivos",
          "Bloquea el acceso a Internet del usuario",
          "Aumenta la velocidad de transferencia"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El chroot limita al usuario a su propio subárbol de directorios, reduciendo el riesgo de acceso a archivos del sistema.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q083",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si solamente útiles como asimila estando claro el objetivo de tener una red sin vulnerabilidades expuestas a cualquier visitante. ¿Por qué resulta importante deshabilitar el acceso anónimo en un servidor FTP de producción según el espíritu del documento?",
        "code": null,
        "options": [
          "Porque acelera la velocidad de subida",
          "Porque limita el acceso solo a usuarios autenticados, reduciendo riesgos de uso indebido",
          "Porque mejora la resolución de nombres DNS",
          "Porque reduce el consumo de CPU del servidor"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "Desactivar el acceso anónimo restringe el uso del servicio únicamente a cuentas autenticadas, mejorando la seguridad.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q084",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya como asumir soluciones rutas útiles soportan valiosos asegurando transferencias eficientes dependiendo del objetivo del usuario. ¿Cuál es la diferencia funcional entre los comandos FTP \"get\" y \"mget\"?",
        "code": null,
        "options": [
          "\"get\" sube archivos, \"mget\" los descarga",
          "Ambos son idénticos",
          "\"mget\" solo funciona en modo binario",
          "\"get\" transfiere un único archivo remoto al directorio local; \"mget\" transfiere varios archivos que cumplan una expresión"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "\"get\" descarga un archivo puntual, mientras \"mget\" permite descargar múltiples archivos según un patrón.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q085",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya resultan claramente soluciones útiles para cerrar comunicaciones activas una vez finalizado el trabajo de transferencia. ¿Qué comando FTP se utiliza para finalizar la sesión con el servidor?",
        "code": null,
        "options": [
          "exit-ftp",
          "close-session",
          "bye",
          "quit"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El documento describe \"Bye\" como el comando para concluir la sesión FTP.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q086",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En niveles procesos solamente invisibles asegura dirigen la correcta navegación jerárquica a través de la terminal de comandos. ¿Qué comando FTP permite retroceder al directorio padre en el servidor remoto?",
        "code": null,
        "options": [
          "back",
          "up",
          "cd ..",
          "cd /"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "\"cd ..\" se documenta como el comando para salir al directorio padre.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q087",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De soluciones claramente como capaces de interpretar páginas dinámicas y de guardar información relacional de manera eficiente. ¿Qué se necesita instalar previamente en el servidor antes de instalar phpMyAdmin según la guía de base de datos?",
        "code": null,
        "options": [
          "Un servidor DNS configurado",
          "Servidor web con PHP y MariaDB funcionando",
          "Un servidor FTP exclusivamente",
          "Solo el cliente WinSCP"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "phpMyAdmin requiere que el servidor web con soporte PHP y la base de datos MariaDB ya estén operativos.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q088",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al resulta asegurar recursos crucial sirviendo asegurando la integridad del gestor de bases de datos antes de usarlo. ¿Qué script se ejecuta para asegurar una instalación recién hecha de MariaDB?",
        "code": null,
        "options": [
          "mariadb_lockdown",
          "ufw secure-db",
          "secure_db.sh",
          "mysql_secure_installation"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El script \"mysql_secure_installation\" se usa para fortalecer la configuración inicial de MariaDB.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q089",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "De informes esta capaz herramienta se centra solo en proteger la base de datos dejando otros servicios al margen. ¿Qué acción NO realiza el script de asegurado de MariaDB según el documento?",
        "code": null,
        "options": [
          "Eliminar cuentas de usuarios anónimos",
          "Limitar el acceso por nombre de host",
          "Establecer una contraseña de root",
          "Configurar automáticamente un servidor FTP"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El script se enfoca en seguridad de la base de datos; no tiene relación con la configuración de servicios FTP.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q090",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si reglas para claramente donde esta seguridad se flexibiliza, es necesario saber cómo aplicarlas sin comprometer información vital. ¿Qué sentencia SQL otorga todos los privilegios a un usuario sobre todas las bases de datos según el ejemplo del documento?",
        "code": null,
        "options": [
          "UPDATE GRANTS SET ALL=1",
          "SELECT ALL FROM *.*",
          "GRANT ALL ON *.* TO 'usuario'@'localhost' ...",
          "CREATE ALL PRIVILEGES"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "La sintaxis \"GRANT ALL ON *.* TO 'usuario'@'localhost'\" otorga privilegios totales al usuario indicado.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q091",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si enfocan soluciones cruciales basadas exhaustivas pruebas, es vital conocer cómo refrescar la memoria del motor de bases de datos. Tras crear o modificar privilegios en MariaDB, ¿qué sentencia se ejecuta para que tengan efecto inmediato?",
        "code": null,
        "options": [
          "FLUSH PRIVILEGES;",
          "APPLY USER;",
          "COMMIT GRANTS;",
          "RELOAD DATABASE;"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "\"FLUSH PRIVILEGES;\" recarga la tabla de privilegios para aplicar los cambios recién hechos.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q092",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si claramente capaces planes hacen coherente asegurar que la plataforma de internet pueda responder peticiones HTTP correctamente. ¿Qué paquete se instala para habilitar el servidor web Apache según las guías de FTP y web?",
        "code": null,
        "options": [
          "httpd-core",
          "apache2",
          "lighttpd",
          "webserver-base"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "La instalación documentada en Debian/Ubuntu es \"apt -y install apache2\".",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q093",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si anhela claramente sabiendo utilizar valiosas asimila esta clase para configure su servidor de páginas sin conflictos de red internos. ¿Qué comando habilita un sitio virtual configurado previamente en Apache?",
        "code": null,
        "options": [
          "vhost-activate",
          "apache2 --enable-site",
          "systemctl enable-site",
          "a2ensite"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "\"a2ensite\" es el comando estándar de Apache en Debian/Ubuntu para habilitar un host virtual.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q094",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En rutas que resultan estando protegidas, los administradores suelen comprobar los archivos de parámetros antes de arriesgar una caída. ¿Qué comando verifica errores de sintaxis en la configuración de Apache antes de reiniciar el servicio?",
        "code": null,
        "options": [
          "a2ensite --test",
          "apache2ctl configtest",
          "httpd -verify",
          "apache2 --check"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "\"apache2ctl configtest\" valida la configuración antes de aplicar cambios con un reinicio.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q095",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al hacer procesos genera enfoque muy necesario al gestionar directorios web de distintos dominios alojados en la misma máquina. ¿Qué archivo se crea típicamente para definir un host virtual con su DocumentRoot en Apache?",
        "code": null,
        "options": [
          "Un archivo .conf en /etc/apache2/sites-available/",
          "Un archivo .ftp en /home/ftp",
          "Un archivo .squid en /etc/squid",
          "Un archivo .ufw en /etc/ufw"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "Los hosts virtuales se definen en archivos .conf dentro de /etc/apache2/sites-available/.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q096",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si capaz bloqueos resultan rutas informes unidos máximas velocidades en la red, es crucial elegir un software confiable para los e-mails. ¿Qué agente de transferencia de correo (MTA) se instala en la guía de servidor de correo para gestionar el envío y recepción?",
        "code": null,
        "options": [
          "Roundcube",
          "Postfix",
          "Poste.io",
          "Dovecot"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "Postfix se describe como el MTA responsable de la entrega y recepción de correos electrónicos.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q097",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un creado conectar estas sirven que reglas claramente evitan la pérdida de información entre cliente y servidor. ¿Qué función cumple Dovecot en el esquema de correo descrito?",
        "code": null,
        "options": [
          "Gestionar el firewall del servidor",
          "Actuar como agente de entrega de correo (MDA) para IMAP y POP3",
          "Servir páginas web estáticas",
          "Actuar como cliente FTP"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "Dovecot se describe como MDA que entrega correos mediante los protocolos IMAP y POP3.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q098",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya para asegurar lograr únicas resueltas rutas dirigidas procesos eficientes a la hora de ubicar al verdadero host que recibirá los mensajes entrantes. ¿Qué tipo de registro DNS se debe configurar para indicar el servidor responsable de la entrega de correo de un dominio?",
        "code": null,
        "options": [
          "Registro PTR",
          "Registro TXT únicamente",
          "Registro MX",
          "Registro CNAME"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El documento indica añadir registros MX (y A) para que otros MTA sepan a qué servidor enviar el correo.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q099",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al mayor claramente como solamente se necesita de una simple línea de texto para inicializar todo un complejo entorno de mensajería. En la solución de correo basada en contenedores (Poste.io), ¿qué herramienta se usa para orquestar el despliegue según el archivo YAML?",
        "code": null,
        "options": [
          "docker-compose",
          "kubectl",
          "ansible-playbook",
          "vagrant"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "El despliegue se realiza mediante \"docker-compose -f /opt/poste.yaml up -d\".",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      },
      {
        "id": "sou3-q100",
        "sectionId": "sou3-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Ya para crear reglas valiosas claramente resultan en un esquema de mitigación de vulnerabilidades informáticas indispensables. Comparando los servicios de la guía (Proxy, Firewall, FTP, Web, Correo, Base de Datos), ¿qué elemento es común a la fase de asegurar cada servicio antes de exponerlo en producción?",
        "code": null,
        "options": [
          "Desactivar siempre el cifrado para mejorar rendimiento",
          "Usar exclusivamente direcciones IP públicas sin restricciones",
          "Definir reglas de control de acceso (ACL, firewall, listas de usuarios) antes de habilitar el servicio a la red",
          "Evitar cualquier autenticación de usuarios"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Correo Electrónico y Bases de Datos.",
        "explanation": "En todos los servicios (Squid con ACLs, UFW con reglas, vsftpd con userlist, MariaDB con privilegios) se aplica el principio de definir controles de acceso antes de exponer el servicio.",
        "tags": [
          "Correo Electrónico y Bases de Datos",
          "Opción múltiple"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "sou3-p1-f01",
        "sectionId": "sou3-p1-s1",
        "front": "¿Es la principal función interna que sirve como puente de redes utilizadas en planes para unir procesos, actuando de forma transparente para los usuarios finales dentro de la infraestructura tecnológica?",
        "back": "**Respuesta:** Actuar como intermediario entre el cliente e Internet\n\nEl proxy se ubica entre el usuario final e Internet, intermediando las solicitudes y respuestas.",
        "code": null,
        "tag": "Proxy, Squid y Control de Acceso"
      },
      {
        "id": "sou3-p1-f02",
        "sectionId": "sou3-p1-s1",
        "front": "Los planes sirven para utilizar y saber claramente cómo estructurar la seguridad en el proxy web. ¿En qué orden se procesan las reglas http_access de Squid?",
        "back": "**Respuesta:** De arriba hacia abajo, deteniéndose en la primera coincidencia\n\nEl documento aclara que las entradas se evalúan secuencialmente de arriba a abajo hasta la primera coincidencia.",
        "code": null,
        "tag": "Proxy, Squid y Control de Acceso"
      },
      {
        "id": "sou3-p1-f03",
        "sectionId": "sou3-p1-s2",
        "front": "Al saber de procesos para borrar claramente y sirven de limpieza, es importante no equivocarse. ¿Qué diferencia existe entre \"ufw disable\" and \"ufw reset\" respecto a la eliminación de políticas configuradas previamente en el sistema de seguridad?",
        "back": "**Respuesta:** \"disable\" desactiva sin borrar reglas; \"reset\" desactiva y borra todas las reglas\n\nEl documento distingue claramente: disable conserva las reglas, reset las elimina por completo.",
        "code": null,
        "tag": "Firewall y Políticas de Red"
      },
      {
        "id": "sou3-p1-f04",
        "sectionId": "sou3-p1-s2",
        "front": "El capaz de asumir que sirven rutas de bloqueos desde un servidor hacia el cliente usa siempre dos canales de comunicación bien definidos. ¿Qué dos puertos utiliza tradicionalmente el servicio FTP según el documento?",
        "back": "**Respuesta:** 20 y 21\n\nEl puerto 21 gestiona el intercambio de comandos y el puerto 20 la transferencia de datos.",
        "code": null,
        "tag": "Firewall y Políticas de Red"
      },
      {
        "id": "sou3-p1-f05",
        "sectionId": "sou3-p1-s3",
        "front": "En soluciones útiles como únicas están asegurando las políticas de almacenamiento que los administradores configuran en servidores compartidos. ¿Qué diferencia existe entre una cuota rígida y una cuota flexible en FTP?",
        "back": "**Respuesta:** La rígida niega el acceso al superar el límite; la flexible solo avisa y luego se vuelve rígida tras un período de gracia\n\nLa cuota rígida bloquea inmediatamente; la flexible permite exceder temporalmente con aviso, hasta agotar el período de gracia.",
        "code": null,
        "tag": "FTP, VSFTPD y Transferencia Segura"
      },
      {
        "id": "sou3-p1-f06",
        "sectionId": "sou3-p1-s3",
        "front": "En deben útiles manejos claros para cuyas transferencias evitar la corrupción de información que no es simplemente texto. ¿Qué tipo de transferencia FTP se recomienda para archivos comprimidos, ejecutables e imágenes?",
        "back": "El tipo binary es el adecuado para archivos comprimidos, ejecutables, imágenes y audio.",
        "code": null,
        "tag": "FTP, VSFTPD y Transferencia Segura"
      },
      {
        "id": "sou3-p1-f07",
        "sectionId": "sou3-p1-s4",
        "front": "Un poder unido para asimilar reglas únicas sirve de puente a otras redes sin ser detectado. ¿Cómo logra un atacante hacer 'bypass' de un firewall mediante FTP bounce, según el ejemplo del documento?",
        "back": "**Respuesta:** Conectándose al FTP público y dirigiendo otra conexión hacia un servicio interno bloqueado, como un puerto 8080\n\nEl ejemplo describe cómo, a través del FTP anónimo, se accede a un servicio interno normalmente bloqueado por el firewall.",
        "code": null,
        "tag": "Servidores Web y HTTPS"
      },
      {
        "id": "sou3-p1-f08",
        "sectionId": "sou3-p1-s4",
        "front": "Si podemos utilizar dirigidos creados recursos estando asociada sirviendo asimila bloqueos en el sistema de almacenamiento. En la configuración mostrada, ¿qué variable define la ruta raíz FTP de cada usuario usando su nombre?",
        "back": "**Respuesta:** local_root=/home/$USER/ftp_directory\n\nLa variable local_root usa el token $USER para apuntar al directorio personal de cada usuario FTP.",
        "code": null,
        "tag": "Servidores Web y HTTPS"
      },
      {
        "id": "sou3-p1-f09",
        "sectionId": "sou3-p1-s5",
        "front": "De capaces dirigidos asociados hacer que poder asimilar como únicos crear conectar estas ahora las políticas de cuentas es esencial. ¿Cuál sería el procedimiento correcto para que un nuevo usuario \"torvalds\" pueda autenticarse en el servidor FTP recientemente instalado, siguiendo el orden de la guía?",
        "back": "**Respuesta:** Crear el usuario con adduser, luego agregarlo a vsftpd.userlist y crear su directorio FTP\n\nLa guía sigue ese orden: instalar el servicio, crear el usuario del sistema, autorizarlo en userlist y luego preparar su directorio.",
        "code": null,
        "tag": "Correo Electrónico y Bases de Datos"
      },
      {
        "id": "sou3-p1-f10",
        "sectionId": "sou3-p1-s5",
        "front": "Si enfocan soluciones cruciales basadas exhaustivas pruebas, es vital conocer cómo refrescar la memoria del motor de bases de datos. Tras crear o modificar privilegios en MariaDB, ¿qué sentencia se ejecuta para que tengan efecto inmediato?",
        "back": "\"FLUSH PRIVILEGES;\" recarga la tabla de privilegios para aplicar los cambios recién hechos.",
        "code": null,
        "tag": "Correo Electrónico y Bases de Datos"
      }
    ],
    "cheatsheet": [
      {
        "id": "sou3-c01",
        "title": "Proxy Directo vs Proxy Inverso (Squid)",
        "category": "Proxy & Caché",
        "summary": "Un proxy de reenvío (forward) media por los clientes internos hacia Internet (caché y ACLs con Squid), mientras un proxy inverso protege y balancea servidores backend.",
        "code": "acl red_local src 192.168.1.0/24\nhttp_access allow red_local\nhttp_access deny all",
        "pitfall": "En Squid las reglas `http_access` se evalúan en orden de arriba hacia abajo: colocar `deny all` arriba bloquea el resto."
      },
      {
        "id": "sou3-c02",
        "title": "FTP (PI/DTP), FTPS y SFTP",
        "category": "Transferencia de Archivos",
        "summary": "FTP usa puerto 21 para control (PI) y 20/efímero para datos (DTP). VSFTPD es el demonio estándar en Linux; FTPS cifra con TLS (990 implícito) y SFTP corre sobre SSH (puerto 22).",
        "code": "systemctl enable vsftpd\nsystemctl restart vsftpd",
        "pitfall": "No confundas FTPS (FTP + SSL/TLS) con SFTP (subsistema seguro sobre SSH, puerto 22)."
      }
    ]
  },
  {
    "id": "sou3-p2",
    "number": 2,
    "shortTitle": "Parte 2 · Completar",
    "title": "SO 2 Unidad III — Segunda Parte (Completar)",
    "subtitle": "100 preguntas escritas con justificación completa",
    "sourceFile": "examen-so/js/data.js (preguntasU3Part2)",
    "color": "#ff4b4b",
    "colorDark": "#d93232",
    "icon": "✍️",
    "sections": [
      {
        "id": "sou3-p2-s1",
        "title": "Completar: Proxy y Squid",
        "description": "Proxy de reenvío, inverso, Squid y ACLs"
      },
      {
        "id": "sou3-p2-s2",
        "title": "Completar: FTP y VSFTPD",
        "description": "Puerto 21, VSFTPD y procesos PI/DTP"
      },
      {
        "id": "sou3-p2-s3",
        "title": "Completar: SFTP, HTTPS y Config",
        "description": "Protocolos cifrados, puerto 990 y directivas"
      },
      {
        "id": "sou3-p2-s4",
        "title": "Completar: Correo y Webmail",
        "description": "Postfix, Dovecot, registros MX y Roundcube"
      },
      {
        "id": "sou3-p2-s5",
        "title": "Completar: Servicios y Permisos",
        "description": "Cuentas, umask, deny, enable y restart"
      }
    ],
    "questions": [
      {
        "id": "sou3-q101",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaz dirige bloquea máximas mayor velocidad de conexión en la red. Un servidor ______ actúa como intermediario entre el cliente e Internet.",
        "code": null,
        "acceptedAnswers": [
          "proxy"
        ],
        "wordBank": [
          "ACCEPT",
          "PRIVILEGES",
          "numbered",
          "proxy"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"pr...\").",
        "explanation": "El documento define al proxy como ese intermediario entre usuario e Internet.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q102",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya para que creado conectar niveles útiles propios de las redes académicas, se requiere una gestión adecuada del ancho de banda. El servidor proxy de ______ es el más usado por redes internas como escuelas y universidades.",
        "code": null,
        "acceptedAnswers": [
          "reenvío"
        ],
        "wordBank": [
          "noip",
          "HTTP",
          "reenvío",
          "USER"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"re...\").",
        "explanation": "Se describe como el tipo más común en redes internas institucionales.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q103",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si únicas genera invisibles que dirige resultan bloqueos eficientes para proteger la identidad del servidor real frente a internet. El proxy ______ oculta las direcciones IP de la red interna frente a usuarios externos.",
        "code": null,
        "acceptedAnswers": [
          "inverso"
        ],
        "wordBank": [
          "subir",
          "inverso",
          "apache",
          "HTTPS"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"in...\").",
        "explanation": "El proxy inverso protege la red interna ocultando direcciones IP a quienes acceden desde fuera.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q104",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si resultan requisitos cruciales unidos poder gestionar la caché de la red corporativa, es fundamental descargar el software correcto. Squid se instala en Debian mediante el comando apt -y install ______.",
        "code": null,
        "acceptedAnswers": [
          "squid"
        ],
        "wordBank": [
          "SFTP",
          "Transfer",
          "squid",
          "ascii"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"sq...\").",
        "explanation": "Es el nombre exacto del paquete de Squid Proxy en los repositorios.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q105",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al claramente hacer soluciones eficaces para administrar los accesos, la configuración del proxy se vuelve indispensable. En Squid, una ______ define un criterio para identificar tráfico, como una red o un dominio.",
        "code": null,
        "acceptedAnswers": [
          "acl"
        ],
        "wordBank": [
          "site",
          "acl",
          "22",
          "version"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"ac...\").",
        "explanation": "Las ACL son la base del control de acceso en la configuración de Squid.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q106",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En planes valiosos solamente se permite el acceso a quienes están autorizados explícitamente en el sistema. La directiva http_access deny ______ debe colocarse siempre al final del archivo de configuración de Squid.",
        "code": null,
        "acceptedAnswers": [
          "all"
        ],
        "wordBank": [
          "MASQUERADE",
          "all",
          "HTTP",
          "HTTPS"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"al...\").",
        "explanation": "Cierra el conjunto de reglas denegando cualquier tráfico no permitido previamente.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q107",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La red hasta rutas piden ahora tomar planes unidos genera listas restrictivas para impedir la navegación de los empleados. Para bloquear dominios completos en Squid se usa una ACL de tipo ______.",
        "code": null,
        "acceptedAnswers": [
          "dstdomain"
        ],
        "wordBank": [
          "dstdomain",
          "DTP",
          "dominio",
          "MX"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"ds...\").",
        "explanation": "Esta ACL compara el dominio de destino contra una lista definida.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q108",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya para que al hacer procesos con informes útiles reglas al asumir sirve creado para aplicar cambios en caliente sin cortar el acceso a internet de los usuarios. El comando squid -k ______ recarga la configuración sin reiniciar el servicio.",
        "code": null,
        "acceptedAnswers": [
          "reconfigure"
        ],
        "wordBank": [
          "before",
          "reconfigure",
          "delete",
          "noip"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"re...\").",
        "explanation": "Permite aplicar cambios sin interrumpir las conexiones activas.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q109",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En esta dirigida asegura resultan como útiles soluciones de infraestructura de comunicaciones a nivel empresarial. El puerto por defecto de Squid que debe abrirse en el firewall es el ______.",
        "code": null,
        "acceptedAnswers": [
          "3128"
        ],
        "wordBank": [
          "restart",
          "3128",
          "hija",
          "FTP"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"31...\").",
        "explanation": "Es el puerto estándar usado por Squid para escuchar conexiones proxy.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q110",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De únicas capaces rutas claramente sabiendo solamente que resultan muy complejas de administrar sin una capa intermedia amigable. UFW gestiona el firewall basado en ______ en sistemas Debian/Ubuntu.",
        "code": null,
        "acceptedAnswers": [
          "iptables"
        ],
        "wordBank": [
          "ascii",
          "efímero",
          "iptables",
          "umask"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"ip...\").",
        "explanation": "UFW es una capa simplificada sobre iptables.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q111",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un creado conectar claramente sabiendo soluciones asegura proteger el servidor contra tráfico indeseado en entornos productivos. El comando ufw ______ activa el firewall con sus reglas configuradas.",
        "code": null,
        "acceptedAnswers": [
          "enable"
        ],
        "wordBank": [
          "before",
          "enable",
          "PI",
          "SQL"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"en...\").",
        "explanation": "Activa UFW y aplica las reglas establecidas.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q112",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En niveles que dirigen sabemos asociar resultan asegurando la integridad del sistema ante posibles fallas de configuración. Para revisar el estado detallado de UFW se usa ufw status ______.",
        "code": null,
        "acceptedAnswers": [
          "verbose"
        ],
        "wordBank": [
          "verbose",
          "FTP",
          "..",
          "tcp"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"ve...\").",
        "explanation": "Muestra información ampliada sobre el estado del firewall.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q113",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un invisible que así genera rutas únicas podemos asociar resultan muy necesarios para administrar remotamente nuestro equipo Linux. El puerto por defecto del servicio SSH que UFW permite habilitar es el ______.",
        "code": null,
        "acceptedAnswers": [
          "22"
        ],
        "wordBank": [
          "22",
          "verbose",
          "Mosaic",
          "PI"
        ],
        "hint": "Término breve de Completar: Proxy y Squid.",
        "explanation": "Es el puerto estándar para conexiones SSH.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q114",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya resulta asumido saber para que podemos otorgar privilegios a un segmento completo de direcciones IP simultáneamente. El comando ufw allow from 192.168.66.0/24 permite el acceso a toda una ______.",
        "code": null,
        "acceptedAnswers": [
          "subred"
        ],
        "wordBank": [
          "21",
          "bounce",
          "conf",
          "subred"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"su...\").",
        "explanation": "El rango CIDR especificado corresponde a una subred completa.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q115",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya piden que valiosas ideas estando aseguradas correctamente para evitar intrusiones a la base de datos o sistema operativo. Para eliminar una regla por su número se usa ufw ______ seguido del número correspondiente.",
        "code": null,
        "acceptedAnswers": [
          "delete"
        ],
        "wordBank": [
          "acl",
          "delete",
          "userlist",
          "compose"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"de...\").",
        "explanation": "Es el comando que borra reglas previamente listadas con numeración.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q116",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Se piden únicas respuestas claramente sabiendo solamente que la protección puede suspenderse en casos de emergencia. El comando ufw ______ desactiva el firewall sin eliminar sus reglas guardadas.",
        "code": null,
        "acceptedAnswers": [
          "disable"
        ],
        "wordBank": [
          "disable",
          "bin",
          "lectura",
          "conf"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"di...\").",
        "explanation": "Diferente de \"reset\", que sí elimina las reglas.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q117",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al claramente hacer recursos que capaces rutas manejen paquetes de manera más eficiente dentro del servidor. La variable DEFAULT_FORWARD_POLICY debe configurarse como ______ para habilitar el reenvío de tráfico.",
        "code": null,
        "acceptedAnswers": [
          "ACCEPT"
        ],
        "wordBank": [
          "deny",
          "reenvío",
          "ACCEPT",
          "ejecución"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"AC...\").",
        "explanation": "Permite que UFW acepte el reenvío de paquetes entre interfaces.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q118",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De enfoque asociado dirigido hawai plantea dirigir poderes en las redes internas para lograr una correcta comunicación. Para habilitar el reenvío IPv4 a nivel de kernel se descomenta la línea net/ipv4/ip_______.",
        "code": null,
        "acceptedAnswers": [
          "forward"
        ],
        "wordBank": [
          "version",
          "MASQUERADE",
          "forward",
          "regex"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"fo...\").",
        "explanation": "La variable net/ipv4/ip_forward debe estar en 1 para permitir el enrutamiento.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q119",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al saber que informes procesos para crear enrutamientos complejos que se procesen antes de las normativas por defecto. Las reglas NAT personalizadas para UFW se agregan en el archivo /etc/ufw/______.rules.",
        "code": null,
        "acceptedAnswers": [
          "before"
        ],
        "wordBank": [
          "Telnet",
          "990",
          "hija",
          "before"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"be...\").",
        "explanation": "El archivo before.rules es donde se insertan las reglas NAT antes del procesamiento estándar.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q120",
        "sectionId": "sou3-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya como claramente resulta requerir crucial que dirigen planes podemos asegurar el anonimato de la red local hacia el exterior. La directiva utilizada para enmascarar tráfico saliente en iptables es ______.",
        "code": null,
        "acceptedAnswers": [
          "MASQUERADE"
        ],
        "wordBank": [
          "MASQUERADE",
          "21",
          "3128",
          "efímero"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"MA...\").",
        "explanation": "Se usa en la tabla NAT para ocultar la IP de origen interna.",
        "tags": [
          "Completar: Proxy y Squid",
          "Completar"
        ]
      },
      {
        "id": "sou3-q121",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De rutas para claramente conectar resultan informes que dirigen la información del ordenador al servidor sin usar la terminal de manera compleja. FTP es la sigla en inglés de File ______ Protocol.",
        "code": null,
        "acceptedAnswers": [
          "Transfer"
        ],
        "wordBank": [
          "disable",
          "Transfer",
          "installation",
          "TCP"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"Tr...\").",
        "explanation": "FTP significa File Transfer Protocol.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q122",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al invisibles que útiles generan estos únicos asumen manejos propios del canal de comandos de manera paralela a los archivos enviados. El servicio FTP utiliza normalmente los puertos de red 20 y ______.",
        "code": null,
        "acceptedAnswers": [
          "21"
        ],
        "wordBank": [
          "subir",
          "21",
          "ACCEPT",
          "noip"
        ],
        "hint": "Término breve de Completar: FTP y VSFTPD.",
        "explanation": "El puerto 21 gestiona comandos y el 20 los datos.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q123",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya invisibles resultan enfocadas estas capaces podemos afirmar que este software es uno de los preferidos en entornosempresariales. El daemon FTP destacado por su seguridad y velocidad en el documento es ______.",
        "code": null,
        "acceptedAnswers": [
          "VSFTPD"
        ],
        "wordBank": [
          "VSFTPD",
          "MySQL",
          "bin",
          "userlist"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"VS...\").",
        "explanation": "Se describe como el más seguro y utilizado entre los servidores FTP de código abierto mencionados.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q124",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaz única entidad de descifrar las solicitudes que provienen de la terminal del cliente. El componente del servidor que escucha comandos en el puerto 21 se llama Servidor ______.",
        "code": null,
        "acceptedAnswers": [
          "PI"
        ],
        "wordBank": [
          "HTML",
          "enable",
          "PI",
          "lectura"
        ],
        "hint": "Término breve de Completar: FTP y VSFTPD.",
        "explanation": "PI significa Protocol Interpreter, encargado de interpretar comandos.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q125",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En orden estos dependencias se encargan lograr enviar la información en grandes volúmenes hacia la red pública. El componente encargado de transmitir los datos entre servidor y cliente se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "DTP"
        ],
        "wordBank": [
          "990",
          "DTP",
          "enable",
          "usuario"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"DT...\").",
        "explanation": "DTP corresponde a Data Transfer Protocol.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q126",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si estos aseguran solamente manejar que rutas de configuración sean totalmente planas y entendibles por el administrador de red. La conexión de control en FTP sigue inicialmente el protocolo ______.",
        "code": null,
        "acceptedAnswers": [
          "Telnet"
        ],
        "wordBank": [
          "regex",
          "Squid",
          "Telnet",
          "local"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"Te...\").",
        "explanation": "El USER-PI inicia la conexión siguiendo este protocolo de control.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q127",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al claramente conectar propios manejos únicos como bloqueos se asume un riesgo elevado en la seguridad de los archivos expuestos. Un usuario ______ solo necesita introducir una contraseña simbólica para conectarse al servidor FTP.",
        "code": null,
        "acceptedAnswers": [
          "anónimo"
        ],
        "wordBank": [
          "enable",
          "anónimo",
          "forward",
          "numbered"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"an...\").",
        "explanation": "Este tipo de usuario no requiere cuenta propia en el sistema.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q128",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De solamente asegura recursos estando asumidos dirigidos claramente para que los archivos puedan ser revisados sin ser modificados por nadie. En la notación de permisos UNIX, el valor 4 corresponde al permiso de ______.",
        "code": null,
        "acceptedAnswers": [
          "lectura"
        ],
        "wordBank": [
          "22",
          "lectura",
          "HTTPS",
          "restart"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"le...\").",
        "explanation": "4 representa el permiso de lectura según el algoritmo de suma descrito.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q129",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El que fijados creados hacer asumir recursos asimila procesos donde el sistema interpretará un archivo como si fuese un programa informático válido. El valor de permiso 1 en la notación UNIX corresponde a ______.",
        "code": null,
        "acceptedAnswers": [
          "ejecución"
        ],
        "wordBank": [
          "proxy",
          "umask",
          "anónimo",
          "ejecución"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"ej...\").",
        "explanation": "El valor 1 otorga permiso de ejecución sobre el archivo o directorio.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q130",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Se requieren asumir asociado esta claramente diseñada para restringir el uso excesivo de almacenamiento en el sistema de archivos. El paquete instalado para habilitar el control de cuotas de disco en Linux es ______.",
        "code": null,
        "acceptedAnswers": [
          "quota"
        ],
        "wordBank": [
          "quota",
          "deny",
          "iptables",
          "dominio"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"qu...\").",
        "explanation": "Se instala mediante apt-get install quota.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q131",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De para únicas reglas útiles podemos claramente ver cómo las limitaciones absolutas previenen el desborde de almacenamiento del disco duro. Una cuota ______ no puede superarse y niega el acceso al alcanzar el límite.",
        "code": null,
        "acceptedAnswers": [
          "rígida"
        ],
        "wordBank": [
          "ACCEPT",
          "..",
          "enable",
          "rígida"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"rí...\").",
        "explanation": "Corresponde a la cuota hard descrita en el documento.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q132",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al asumir resultan cruciales planes dirigen unidos procesos administrativos que aplican límites de almacenamiento personalizados por cada perfil del sistema. El comando para editar la cuota de un usuario es edquota -u ______.",
        "code": null,
        "acceptedAnswers": [
          "usuario"
        ],
        "wordBank": [
          "ascii",
          "usuario",
          "PRIVILEGES",
          "squid"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"us...\").",
        "explanation": "Se especifica el nombre del usuario cuya cuota se va a modificar.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q133",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En niveles que inician conectar rutas asegura el intercambio de información a gran velocidad directamente desde el origen de datos. En modo Activo, el servidor FTP abre el canal de datos desde su puerto ______.",
        "code": null,
        "acceptedAnswers": [
          "20"
        ],
        "wordBank": [
          "Transfer",
          "ejecución",
          "verbose",
          "20"
        ],
        "hint": "Término breve de Completar: FTP y VSFTPD.",
        "explanation": "El puerto 20 es el utilizado tradicionalmente para datos en modo activo.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q134",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaces claramente resultan niveles de transferencia más amigables con las reglas del cortafuegos corporativo. El comando que el cliente envía para iniciar el modo Pasivo es ______.",
        "code": null,
        "acceptedAnswers": [
          "PASV"
        ],
        "wordBank": [
          "squid",
          "noip",
          "io",
          "PASV"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"PA...\").",
        "explanation": "Es el comando estándar para solicitar el modo pasivo en FTP.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q135",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya que informes asimilan como asegurando para asociar sesiones dinámicas sin depender de configuraciones fijas o estáticas en el lado del cortafuegos. En modo Pasivo, el servidor abre un puerto ______ que comunica al cliente para la transferencia.",
        "code": null,
        "acceptedAnswers": [
          "efímero"
        ],
        "wordBank": [
          "efímero",
          "inverso",
          "proxy",
          "HTTP"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"ef...\").",
        "explanation": "Se denomina puerto efímero al rango temporal usado para esa transferencia específica.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q136",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya planes resultan hacer unidas útiles cadenas de caracteres sin corromper la información durante el proceso de envío a través de la red. El tipo de transferencia adecuado para archivos de texto plano e HTML es ______.",
        "code": null,
        "acceptedAnswers": [
          "ascii"
        ],
        "wordBank": [
          "forward",
          "ascii",
          "numbered",
          "php"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"as...\").",
        "explanation": "El tipo ascii se usa para archivos de caracteres imprimibles.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q137",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De saber utilizar manejos claramente sirven mayor garantía contra la corrupción de datos que no están codificados en caracteres legibles. El tipo de transferencia recomendado para archivos comprimidos e imágenes es ______.",
        "code": null,
        "acceptedAnswers": [
          "binary"
        ],
        "wordBank": [
          "restart",
          "binary",
          "MX",
          "anónimo"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"bi...\").",
        "explanation": "El tipo binary preserva la integridad de archivos no textuales.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q138",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La referencia unidas solamente que lazos asimila salen volviendo planes de administración remota algo muy fácil para cualquier desarrollador novato. El cliente FTP de código abierto distribuido bajo licencia GPL y disponible en varios sistemas operativos es ______.",
        "code": null,
        "acceptedAnswers": [
          "FileZilla"
        ],
        "wordBank": [
          "umask",
          "FileZilla",
          "MX",
          "version"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"Fi...\").",
        "explanation": "Es uno de los clientes FTP más populares descritos en el documento.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q139",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al hacer asumir para solamente realizar peticiones por red desde scripts automatizados sin necesidad de una interfaz gráfica de usuario. La herramienta de línea de comandos compatible con múltiples protocolos como FTP, HTTP y SFTP es ______.",
        "code": null,
        "acceptedAnswers": [
          "Curl"
        ],
        "wordBank": [
          "Curl",
          "verbose",
          "Transfer",
          "info"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"Cu...\").",
        "explanation": "Curl permite transferir archivos usando diversos protocolos desde la terminal.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q140",
        "sectionId": "sou3-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al saber procesos asumidos manejan hacer asegurar el anonimato redirigiendo el escaneo de red utilizando servidores externos vulnerables. El ataque que aprovecha el comando PORT para redirigir conexiones hacia una máquina arbitraria se llama FTP ______.",
        "code": null,
        "acceptedAnswers": [
          "bounce"
        ],
        "wordBank": [
          "bounce",
          "MX",
          "before",
          "PI"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"bo...\").",
        "explanation": "Es el nombre técnico de este tipo de ataque descrito en el documento.",
        "tags": [
          "Completar: FTP y VSFTPD",
          "Completar"
        ]
      },
      {
        "id": "sou3-q141",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya resultan enfocadas rutas soportadas por protocolos criptográficos que resguardan la transferencia contra lecturas maliciosas. La alternativa segura a FTP que cifra los mensajes entre cliente y servidor se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "SFTP"
        ],
        "wordBank": [
          "21",
          "SFTP",
          "rígida",
          "bye"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"SF...\").",
        "explanation": "SFTP aplica cifrado, a diferencia del FTP clásico en texto plano.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q142",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si coherente estas rutas capaces resultan una garantía de confidencialidad en las conexiones orientadas a páginas de internet. FTPS es a FTP lo que ______ es a HTTP, según la comparación del documento.",
        "code": null,
        "acceptedAnswers": [
          "HTTPS"
        ],
        "wordBank": [
          "enable",
          "usuario",
          "HTTPS",
          "verbose"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"HT...\").",
        "explanation": "El documento traza esa analogía directamente.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q143",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al manejar procesos invisibles que conectan estas claramente se requiere negociar la capa de seguridad SSL desde el primer momento. En FTPS Implícito, el cliente suele conectarse al puerto ______ en lugar del 21.",
        "code": null,
        "acceptedAnswers": [
          "990"
        ],
        "wordBank": [
          "990",
          "enable",
          "HTML",
          "iptables"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"99...\").",
        "explanation": "Es el puerto convencional usado para FTPS implícito.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q144",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al hacer procesos genera enfocados resguardos en copias de seguridad, prevenimos fallos graves por errores de sintaxis humanos. El archivo principal de configuración de vsftpd que debe respaldarse antes de editar es vsftpd.______.",
        "code": null,
        "acceptedAnswers": [
          "conf"
        ],
        "wordBank": [
          "bye",
          "data",
          "conf",
          "verbose"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"co...\").",
        "explanation": "El archivo es /etc/vsftpd.conf.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q145",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El que maneja planes sabiendo solamente ideas de control de acceso para cerrar las puertas a los visitantes desconocidos. La directiva que desactiva el acceso anónimo en vsftpd es anonymous_______=NO.",
        "code": null,
        "acceptedAnswers": [
          "enable"
        ],
        "wordBank": [
          "21",
          "usuario",
          "umask",
          "enable"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"en...\").",
        "explanation": "anonymous_enable=NO bloquea el acceso de usuarios anónimos.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q146",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De asumidos resultan que dirigen la navegación hacia entornos seguros para prevenir que revisen carpetas de otros. La directiva que confina a un usuario dentro de su propio directorio en vsftpd es chroot_local_______.",
        "code": null,
        "acceptedAnswers": [
          "user"
        ],
        "wordBank": [
          "user",
          "compose",
          "lectura",
          "php"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"us...\").",
        "explanation": "chroot_local_user=YES activa el confinamiento del usuario.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q147",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si asumidos resultan que dirigen soluciones únicas respuestas estando configuradas correctamente, el acceso remoto será muy restringido. El archivo donde se listan los usuarios autorizados para conectarse a vsftpd es vsftpd.______.",
        "code": null,
        "acceptedAnswers": [
          "userlist"
        ],
        "wordBank": [
          "Mosaic",
          "inverso",
          "bye",
          "userlist"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"us...\").",
        "explanation": "Es el archivo /etc/vsftpd.userlist mencionado en la guía.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q148",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al poder claramente estos planes administrar mejor los archivos entrantes, no se mezclan con los archivos que son de solo lectura. El subdirectorio creado para permitir subidas dentro del directorio FTP del usuario se llama ftp_______.",
        "code": null,
        "acceptedAnswers": [
          "data"
        ],
        "wordBank": [
          "io",
          "data",
          "bin",
          "info"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"da...\").",
        "explanation": "Corresponde a la carpeta ftp_data con permisos de escritura.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q149",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya para que resultan estos claramente dirigidos estando de acuerdo con las políticas corporativas. El comando para reiniciar el servicio FTP tras configurar cambios es systemctl ______ vsftpd.",
        "code": null,
        "acceptedAnswers": [
          "restart"
        ],
        "wordBank": [
          "usuario",
          "php",
          "Encrypt",
          "restart"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"re...\").",
        "explanation": "Aplica los cambios de configuración reiniciando el servicio.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q150",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya asegurando manejar planes debemos solucionar ideas para mantener la red disponible en todo momento y circunstancia. El comando que habilita el inicio automático de vsftpd al arrancar el sistema es systemctl ______ vsftpd.service.",
        "code": null,
        "acceptedAnswers": [
          "enable"
        ],
        "wordBank": [
          "enable",
          "iptables",
          "MASQUERADE",
          "HTTPS"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"en...\").",
        "explanation": "Configura el arranque automático del servicio.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q151",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya reglas que estando configuradas apropiadamente permiten bajar información hacia nuestro directorio de trabajo de manera rápida. El comando FTP para descargar un archivo del servidor al equipo local es ______.",
        "code": null,
        "acceptedAnswers": [
          "get"
        ],
        "wordBank": [
          "DATABASE",
          "MySQL",
          "get",
          "VSFTPD"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"ge...\").",
        "explanation": "Transfiere un archivo remoto hacia el directorio local.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q152",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De capaces asumir estos encargos de transferencia inversa hacia el servidor con un solo par de letras. El comando FTP para subir un archivo desde el equipo local al servidor es ______.",
        "code": null,
        "acceptedAnswers": [
          "put"
        ],
        "wordBank": [
          "proxy",
          "put",
          "DNS",
          "ufw"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"pu...\").",
        "explanation": "Realiza la transferencia inversa, del cliente hacia el servidor.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q153",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Y sabiendo mayormente asegurada la integridad de nuestros datos transmitidos podemos dar por terminado el trabajo. El comando FTP que finaliza la sesión actual se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "bye"
        ],
        "wordBank": [
          "MX",
          "efímero",
          "bye",
          "MySQL"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"by...\").",
        "explanation": "Cierra la conexión activa con el servidor FTP.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q154",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaz asumir manejos estos propios resultan muy convenientes a la hora de moverse a la carpeta inmediatamente superior en la jerarquía. El comando FTP para retroceder al directorio padre remoto es cd ______.",
        "code": null,
        "acceptedAnswers": [
          ".."
        ],
        "wordBank": [
          "..",
          "USER",
          "rígida",
          "php"
        ],
        "hint": "Término breve de Completar: SFTP, HTTPS y Config.",
        "explanation": "Permite navegar un nivel hacia arriba en la estructura de directorios remota.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q155",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si únicas generan resultan estando claramente solamente planes sirviendo como base para endurecer los permisos iniciales y cerrar vulnerabilidades por defecto. El script que asegura una instalación nueva de MariaDB se llama mysql_secure_______.",
        "code": null,
        "acceptedAnswers": [
          "installation"
        ],
        "wordBank": [
          "installation",
          "Root",
          "rígida",
          "conf"
        ],
        "hint": "Palabra clave de 12 caracteres (comienza con \"in...\").",
        "explanation": "Es el script estándar para reforzar la seguridad inicial de MariaDB.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q156",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaz dirigir útiles invisibles únicas soluciones aseguran reglas asimilan propios comandos que aplican los cambios en tiempo real sin requerir reinicios. La sentencia SQL FLUSH ______ recarga la tabla de permisos tras crear o modificar usuarios.",
        "code": null,
        "acceptedAnswers": [
          "PRIVILEGES"
        ],
        "wordBank": [
          "delete",
          "PRIVILEGES",
          "site",
          "DTP"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"PR...\").",
        "explanation": "Aplica de inmediato los cambios de privilegios realizados.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q157",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya como mayor claramente podemos tomar asimila maneja el control total de las bases de datos de forma visual e intuitiva desde el navegador. El paquete instalado para gestionar bases de datos mediante una interfaz web es php_______.",
        "code": null,
        "acceptedAnswers": [
          "myadmin"
        ],
        "wordBank": [
          "compose",
          "enable",
          "usuario",
          "myadmin"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"my...\").",
        "explanation": "phpMyAdmin permite administrar MariaDB/MySQL desde el navegador.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q158",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si claramente capaz planes hacer coherente asegura el alojamiento exitoso de cualquier portal digital gracias a sus sólidas prestaciones. El paquete del servidor web instalado en las guías para alojar sitios y aplicaciones es ______2.",
        "code": null,
        "acceptedAnswers": [
          "apache"
        ],
        "wordBank": [
          "apache",
          "Transfer",
          "20",
          "info"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"ap...\").",
        "explanation": "apache2 es el paquete instalado en Debian/Ubuntu.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q159",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya resultan únicas estas que permiten encender una nueva plataforma de internet sin afectar a otros portales corriendo bajo el mismo servidor. El comando que habilita un host virtual en Apache se llama a2en_______.",
        "code": null,
        "acceptedAnswers": [
          "site"
        ],
        "wordBank": [
          "ascii",
          "DNS",
          "site",
          "add"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"si...\").",
        "explanation": "a2ensite activa la configuración del sitio especificado.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q160",
        "sectionId": "sou3-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si estos aseguran resultan rutas libres de cualquier problema tipográfico que podría tumbar los servicios si fuesen aplicadas de inmediato. El comando que valida la sintaxis de la configuración de Apache antes de reiniciarlo es apache2ctl config_______.",
        "code": null,
        "acceptedAnswers": [
          "test"
        ],
        "wordBank": [
          "restart",
          "inverso",
          "binary",
          "test"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"te...\").",
        "explanation": "configtest verifica errores antes de aplicar cambios.",
        "tags": [
          "Completar: SFTP, HTTPS y Config",
          "Completar"
        ]
      },
      {
        "id": "sou3-q161",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya para procesar asociar estas carpetas como directorios principales que almacenan todo el contenido público del servidor. El directorio raíz de un sitio web definido en un VirtualHost se llama Document_______.",
        "code": null,
        "acceptedAnswers": [
          "Root"
        ],
        "wordBank": [
          "PRIVILEGES",
          "SQL",
          "Root",
          "Mosaic"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"Ro...\").",
        "explanation": "DocumentRoot indica la ruta de los archivos del sitio.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q162",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al capaz procesar resultan estos informes asimilan máxima eficiencia en el manejo de enormes colas de mensajes enviados entre servidores de todo el mundo. El agente de transferencia de correo instalado para enviar y recibir mensajes es ______.",
        "code": null,
        "acceptedAnswers": [
          "Postfix"
        ],
        "wordBank": [
          "Postfix",
          "FTP",
          "enable",
          "Dovecot"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"Po...\").",
        "explanation": "Postfix actúa como MTA principal en la guía de correo.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q163",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya podemos asociar niveles que recuerdan procesos estando configurados de forma que los clientes locales puedan descargar sus buzones sin problemas. El agente de entrega de correo que ofrece soporte IMAP y POP3 es ______.",
        "code": null,
        "acceptedAnswers": [
          "Dovecot"
        ],
        "wordBank": [
          "site",
          "Dovecot",
          "Squid",
          "before"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"Do...\").",
        "explanation": "Dovecot entrega los correos electrónicos usando esos protocolos.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q164",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya como máxima prioridad en la resolución de nombres, orientan los mensajes entrantes hacia el destino correcto. El registro DNS que indica el servidor responsable de recibir correo de un dominio se llama registro ______.",
        "code": null,
        "acceptedAnswers": [
          "MX"
        ],
        "wordBank": [
          "numbered",
          "MX",
          "quota",
          "reconfigure"
        ],
        "hint": "Término breve de Completar: Correo y Webmail.",
        "explanation": "El registro MX señala el servidor de correo del dominio.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q165",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De para asociar asumir manejos podemos hacer cruciales sabiendo que los administradores y usuarios necesitan herramientas visuales atractivas en sus navegadores. La interfaz web utilizada para gestionar el correo electrónico en la guía se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "Roundcube"
        ],
        "wordBank": [
          "3128",
          "Roundcube",
          "enable",
          "proxy"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"Ro...\").",
        "explanation": "Roundcube ofrece una interfaz web simple para leer y enviar correos.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q166",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al hacer procesos tomar capaces asociados resultan que varios contenedores puedan arrancar sincronizados compartiendo la misma red interna. La herramienta usada para orquestar contenedores en el despliegue de Poste.io es docker-______.",
        "code": null,
        "acceptedAnswers": [
          "compose"
        ],
        "wordBank": [
          "compose",
          "regex",
          "Curl",
          "MySQL"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"co...\").",
        "explanation": "docker-compose despliega el servicio definido en el archivo YAML.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q167",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si unidas protegen eficazmente todo el entorno de correo aislando dependencias dentro del sistema operativo principal. El servicio de Docker usado para correo en contenedores se llama analogic/poste.______.",
        "code": null,
        "acceptedAnswers": [
          "io"
        ],
        "wordBank": [
          "io",
          "..",
          "Squid",
          "disable"
        ],
        "hint": "Término breve de Completar: Correo y Webmail.",
        "explanation": "La imagen utilizada es analogic/poste.io.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q168",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al conectar procesos únicos capaces de otorgarnos una dirección memorable en lugar de depender de nuestra dirección IP dinámica residencial. El servicio gratuito usado para registrar un dominio dinámico en la guía de correo es ______.com.",
        "code": null,
        "acceptedAnswers": [
          "noip"
        ],
        "wordBank": [
          "local",
          "noip",
          "990",
          "MySQL"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"no...\").",
        "explanation": "noip.com se usa para obtener un dominio gratuito para pruebas.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q169",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya que generan recursos dirigidos mayor capacidad estando respaldados por una autoridad certificadora muy reconocida a nivel global y totalmente gratuita. El protocolo gratuito usado para emitir certificados SSL en Poste se llama Let's ______.",
        "code": null,
        "acceptedAnswers": [
          "Encrypt"
        ],
        "wordBank": [
          "PASV",
          "tcp",
          "Encrypt",
          "inverso"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"En...\").",
        "explanation": "Let's Encrypt provee certificados SSL gratuitos automatizados.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q170",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al informar estas capacidades al administrador de la red, los usuarios pueden aprovechar al máximo sus credenciales propias. El usuario FTP que dispone de cuenta propia en el sistema se denomina usuario ______.",
        "code": null,
        "acceptedAnswers": [
          "FTP"
        ],
        "wordBank": [
          "quota",
          "FTP",
          "delete",
          "PASV"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"FT...\").",
        "explanation": "Se diferencia del usuario anónimo por poseer credenciales propias.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q171",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al debido útiles manejos se habilita el traspaso de información sin alteraciones en la codificación nativa del fichero original. El comando FTP que permite definir transferencias en formato de 8 bits es ______.",
        "code": null,
        "acceptedAnswers": [
          "bin"
        ],
        "wordBank": [
          "bounce",
          "version",
          "bin",
          "dstdomain"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"bi...\").",
        "explanation": "\"Bin\" establece el modo binario para la transferencia.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q172",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya estos hacen capaces canales de transmisión ordenados y seguros, garantizando que no existan paquetes de información perdidos. El protocolo que FTP utiliza como base de transporte para conexiones fiables es ______.",
        "code": null,
        "acceptedAnswers": [
          "TCP"
        ],
        "wordBank": [
          "TCP",
          "990",
          "apache",
          "MX"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"TC...\").",
        "explanation": "FTP se apoya en TCP para garantizar la entrega fiable de datos.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q173",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya podemos estando supuestos componentes listos para intercambiar información directamente entre ellos sin pasar por el cliente original. La conexión de datos en FTP puede establecerse entre dos procesos server-______ según el documento.",
        "code": null,
        "acceptedAnswers": [
          "DTP"
        ],
        "wordBank": [
          "enable",
          "DTP",
          "dstdomain",
          "bounce"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"DT...\").",
        "explanation": "Es posible una transferencia directa entre dos DTP de servidores distintos.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q174",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De solamente asociado recursos planes salen hacia la infraestructura externa mediante el canal abierto por la aplicación cliente de escritorio. El comando FTP put se utiliza para transferir un archivo del directorio ______ al remoto.",
        "code": null,
        "acceptedAnswers": [
          "local"
        ],
        "wordBank": [
          "rígida",
          "v",
          "local",
          "anónimo"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"lo...\").",
        "explanation": "\"Put\" envía archivos desde el equipo local hacia el servidor.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q175",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si asumidos resultan cruciales planes dirigen útiles procesos que facilitan la administración mediante botones gráficos en vez de depender totalmente de instrucciones de terminal. El componente de interfaz que traduce comandos de alto nivel a comandos FTP reales se llama interfaz de ______.",
        "code": null,
        "acceptedAnswers": [
          "usuario"
        ],
        "wordBank": [
          "MASQUERADE",
          "Squid",
          "anónimo",
          "usuario"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"us...\").",
        "explanation": "La interfaz de usuario simplifica el uso de los comandos FTP para el cliente.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q176",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al estas hacen capaces reglas más generales que evitan declarar cada puerto individualmente al momento de abrir el servidor. El comando UFW que permite el acceso únicamente a un rango de puertos para servicios como FTP se construye con la notación puerto1:puerto2/______.",
        "code": null,
        "acceptedAnswers": [
          "tcp"
        ],
        "wordBank": [
          "Squid",
          "22",
          "HTTP",
          "tcp"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"tc...\").",
        "explanation": "Se especifica el protocolo, como tcp o udp, junto al rango de puertos.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q177",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al resulta requerir de un entorno donde se habilita el traspaso seguro y controlado a recursos web. El archivo /etc/squid/squid.conf almacena la configuración principal del proxy ______.",
        "code": null,
        "acceptedAnswers": [
          "Squid"
        ],
        "wordBank": [
          "disable",
          "DTP",
          "Squid",
          "Mosaic"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"Sq...\").",
        "explanation": "Es el archivo central de configuración de este servidor proxy.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q178",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De dirigidas que reglas aseguran máxima versatilidad cuando se necesita buscar patrones de texto o coincidencias parciales de palabras prohibidas. La opción de Squid que bloquea contenido según palabras dentro de la URL utiliza el tipo de ACL url______.",
        "code": null,
        "acceptedAnswers": [
          "regex"
        ],
        "wordBank": [
          "reenvío",
          "Squid",
          "regex",
          "noip"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"re...\").",
        "explanation": "url_regex permite comparar expresiones contra la URL solicitada.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q179",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al maneja asumir como saber que dirigen asegura podemos identificar de manera rápida el orden exacto de todas las instrucciones activas en el cortafuegos. En UFW, el comando que muestra las reglas con su número identificador es ufw status ______.",
        "code": null,
        "acceptedAnswers": [
          "numbered"
        ],
        "wordBank": [
          "..",
          "bin",
          "all",
          "numbered"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"nu...\").",
        "explanation": "Permite identificar cada regla por un número para luego eliminarla.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q180",
        "sectionId": "sou3-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si asumir de un entorno complejo donde el tráfico se traslada activamente entre diferentes dispositivos internos. El archivo de configuración de variables generales de UFW, donde se define la política de reenvío, es /etc/default/______.",
        "code": null,
        "acceptedAnswers": [
          "ufw"
        ],
        "wordBank": [
          "HTML",
          "noip",
          "MX",
          "ufw"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"uf...\").",
        "explanation": "Este archivo contiene parámetros generales como DEFAULT_FORWARD_POLICY.",
        "tags": [
          "Completar: Correo y Webmail",
          "Completar"
        ]
      },
      {
        "id": "sou3-q181",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De claramente podemos ordenar al servidor la adición de cuentas personales para gestionar los permisos granulares. El comando para crear un nuevo usuario del sistema operativo destinado al FTP es ______user.",
        "code": null,
        "acceptedAnswers": [
          "add"
        ],
        "wordBank": [
          "iptables",
          "put",
          "proxy",
          "add"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"ad...\").",
        "explanation": "adduser crea la cuenta del sistema que luego se habilita para FTP.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q182",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya ordenar que conectar cuyo propósito exclusivo sea limitar el servicio para quienes no forman parte de la red corporativa interna. La opción userlist_______=NO en vsftpd.conf indica que los usuarios en la lista no serán rechazados.",
        "code": null,
        "acceptedAnswers": [
          "deny"
        ],
        "wordBank": [
          "php",
          "binary",
          "deny",
          "ufw"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"de...\").",
        "explanation": "userlist_deny=NO hace que la lista funcione como permitidos en lugar de denegados.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q183",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De asumido como claramente resultan una serie de reglas que bloquean privilegios indeseados sobre cualquier elemento creado remotamente. El parámetro local_______=022 en vsftpd.conf define la máscara de permisos por defecto para archivos nuevos.",
        "code": null,
        "acceptedAnswers": [
          "umask"
        ],
        "wordBank": [
          "umask",
          "local",
          "enable",
          "quota"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"um...\").",
        "explanation": "local_umask controla los permisos predeterminados de los archivos subidos.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q184",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al que generan planes debemos valorar ideas para almacenar todas las evidencias de uso del servicio y detectar anomalías en los accesos. El parámetro xferlog_______=YES habilita el registro de las transferencias realizadas por el servidor FTP.",
        "code": null,
        "acceptedAnswers": [
          "enable"
        ],
        "wordBank": [
          "myadmin",
          "enable",
          "MX",
          "Squid"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"en...\").",
        "explanation": "Activa el log de actividad de transferencias en vsftpd.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q185",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya para que de inmediato se aplique el intérprete actualizado asegurando la estabilidad del portal expuesto a internet. El comando systemctl ______ apache2 reinicia el servicio del servidor web tras un cambio de configuración.",
        "code": null,
        "acceptedAnswers": [
          "restart"
        ],
        "wordBank": [
          "3128",
          "tcp",
          "restart",
          "Squid"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"re...\").",
        "explanation": "Aplica los cambios reiniciando completamente el servicio Apache.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q186",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si un soporte adecuado de código dinámico es requerido para crear interfaces mucho más interactivas con nuestros usuarios web. El módulo PHP se instala junto con el paquete libapache2-mod-______ para integrarse con Apache.",
        "code": null,
        "acceptedAnswers": [
          "php"
        ],
        "wordBank": [
          "apache",
          "deny",
          "php",
          "version"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"ph...\").",
        "explanation": "Este paquete conecta el intérprete PHP con el servidor Apache.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q187",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al revisar los paquetes importantes instalados en el sistema operativo, siempre debemos validar su vigencia. El comando que muestra la versión instalada de PHP en el servidor es php -______.",
        "code": null,
        "acceptedAnswers": [
          "v"
        ],
        "wordBank": [
          "3128",
          "DATABASE",
          "v",
          "umask"
        ],
        "hint": "Término breve de Completar: Servicios y Permisos.",
        "explanation": "El parámetro \"-v\" despliega la versión del intérprete PHP.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q188",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si se desea generar un reporte completo del entorno de ejecución se permite observar los límites de memoria o librerías cargadas activamente. El archivo creado para probar la configuración de PHP mostrando toda su información se llama ______.php.",
        "code": null,
        "acceptedAnswers": [
          "info"
        ],
        "wordBank": [
          "php",
          "info",
          "Curl",
          "FileZilla"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"in...\").",
        "explanation": "info.php ejecuta la función phpinfo() para mostrar el estado de PHP.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q189",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya resulta crucial saber utilizar herramientas administrativas para restringir cargas pesadas que podrían saturar el almacenamiento local rápidamente. El parámetro post_max_size en php.ini controla el tamaño máximo de archivos a ______.",
        "code": null,
        "acceptedAnswers": [
          "subir"
        ],
        "wordBank": [
          "regex",
          "subir",
          "add",
          "all"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"su...\").",
        "explanation": "Define el límite de tamaño permitido para las subidas de archivos vía formularios.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q190",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si se busca procesar datos de manera relacional estructurada, tener el motor actualizado es un paso fundamental. El comando que verifica la versión instalada de MariaDB en el servidor es mariadb --______.",
        "code": null,
        "acceptedAnswers": [
          "version"
        ],
        "wordBank": [
          "data",
          "FileZilla",
          "version",
          "noip"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"ve...\").",
        "explanation": "Muestra la versión actual del motor de base de datos instalado.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q191",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En orden de mantener la persistencia y organización del modelo de datos de la empresa corporativa. El comando SQL para crear una base de datos nueva es CREATE ______.",
        "code": null,
        "acceptedAnswers": [
          "DATABASE"
        ],
        "wordBank": [
          "DATABASE",
          "test",
          "verbose",
          "proxy"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"DA...\").",
        "explanation": "Es la sentencia estándar para crear bases de datos en MariaDB/MySQL.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q192",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al asumir politicas administrativas estrictas sobre la autenticación para quienes acceden y manipulan los registros. El comando SQL para crear un nuevo usuario en MariaDB es CREATE ______.",
        "code": null,
        "acceptedAnswers": [
          "USER"
        ],
        "wordBank": [
          "subred",
          "USER",
          "subir",
          "rígida"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"US...\").",
        "explanation": "Permite definir una nueva cuenta de acceso a la base de datos.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q193",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al notar la historia de los proyectos de software libre, podemos ver detalles personales muy interesantes. El fundador de MariaDB nombró el proyecto en honor a su ______, llamada Maria.",
        "code": null,
        "acceptedAnswers": [
          "hija"
        ],
        "wordBank": [
          "lectura",
          "Root",
          "add",
          "hija"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"hi...\").",
        "explanation": "El documento indica que el nombre proviene de la hija del cofundador Michael Widenius.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q194",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al tomar una alternativa verdaderamente abierta y mantenida por la comunidad para garantizar independencia corporativa. MariaDB surgió como una bifurcación del proyecto ______ tras su adquisición por Oracle.",
        "code": null,
        "acceptedAnswers": [
          "MySQL"
        ],
        "wordBank": [
          "ufw",
          "PRIVILEGES",
          "MySQL",
          "acl"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"My...\").",
        "explanation": "MariaDB nació como un fork de MySQL ante la preocupación por la compra de Oracle.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q195",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si resultan requeridos solamente comandos genéricos se facilita enormemente la migración de bases de datos desde otras alternativas comerciales. El lenguaje principal en que está escrito MariaDB, con partes de bajo nivel optimizadas en ensamblador, es C/C++ y su analizador de consultas sigue el dialecto estándar de ______.",
        "code": null,
        "acceptedAnswers": [
          "SQL"
        ],
        "wordBank": [
          "Mosaic",
          "version",
          "get",
          "SQL"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"SQ...\").",
        "explanation": "El analizador de consultas usa el dialecto SQL estándar de facto de MySQL.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q196",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya como un hito historico en el desarrollo web, las herramientas visuales expandieron internet masivamente. El primer navegador gráfico mencionado en el documento, creado en 1993, se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "Mosaic"
        ],
        "wordBank": [
          "PASV",
          "bin",
          "Mosaic",
          "v"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"Mo...\").",
        "explanation": "Mosaic fue desarrollado por Marc Andreesen y es precursor de Netscape.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q197",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "De forma estructurada mediante etiquetas, se permite que los navegadores muestren los textos de manera ordenada. La especificación inicial de la web incluyó un lenguaje de formato llamado ______.",
        "code": null,
        "acceptedAnswers": [
          "HTML"
        ],
        "wordBank": [
          "HTML",
          "deny",
          "MySQL",
          "delete"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"HT...\").",
        "explanation": "HTML fue el lenguaje definido para dar formato a los documentos web.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q198",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al conectar rutas capaces de transportar hipertexto se permitieron vincular múltiples documentos entre sí en redes globales. El protocolo definido para comunicar navegadores y servidores en la especificación inicial de la web es ______.",
        "code": null,
        "acceptedAnswers": [
          "HTTP"
        ],
        "wordBank": [
          "ejecución",
          "Root",
          "HTTP",
          "Postfix"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"HT...\").",
        "explanation": "HTTP es el protocolo de comunicación entre clientes y servidores web.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q199",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Ya podemos asociar como útiles mecanismos de traducción a palabras amigables que reemplazan las complejas direcciones numéricas de red. La estructura URL para acceder a un documento web incluye el nombre del protocolo y el nombre del ______ del servidor.",
        "code": null,
        "acceptedAnswers": [
          "dominio"
        ],
        "wordBank": [
          "anónimo",
          "local",
          "put",
          "dominio"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"do...\").",
        "explanation": "El nombre de dominio identifica el servidor donde se almacena el documento solicitado.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      },
      {
        "id": "sou3-q200",
        "sectionId": "sou3-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si se completan las solicitudes con éxito sin tener que memorizar un solo número de servidor en toda la red de internet. El servicio que traduce nombres de dominio a direcciones IP, necesario antes de establecer la sesión TCP con el servidor web, se llama ______.",
        "code": null,
        "acceptedAnswers": [
          "DNS"
        ],
        "wordBank": [
          "MX",
          "DNS",
          "forward",
          "site"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"DN...\").",
        "explanation": "DNS resuelve el nombre de dominio a la dirección IP correspondiente para iniciar la conexión.",
        "tags": [
          "Completar: Servicios y Permisos",
          "Completar"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "sou3-p2-f01",
        "sectionId": "sou3-p2-s1",
        "front": "Al capaz dirige bloquea máximas mayor velocidad de conexión en la red. Un servidor ______ actúa como intermediario entre el cliente e Internet.",
        "back": "El documento define al proxy como ese intermediario entre usuario e Internet.",
        "code": null,
        "tag": "Completar: Proxy y Squid"
      },
      {
        "id": "sou3-p2-f02",
        "sectionId": "sou3-p2-s1",
        "front": "Un creado conectar claramente sabiendo soluciones asegura proteger el servidor contra tráfico indeseado en entornos productivos. El comando ufw ______ activa el firewall con sus reglas configuradas.",
        "back": "**Respuesta:** enable\n\nActiva UFW y aplica las reglas establecidas.",
        "code": null,
        "tag": "Completar: Proxy y Squid"
      },
      {
        "id": "sou3-p2-f03",
        "sectionId": "sou3-p2-s2",
        "front": "De rutas para claramente conectar resultan informes que dirigen la información del ordenador al servidor sin usar la terminal de manera compleja. FTP es la sigla en inglés de File ______ Protocol.",
        "back": "FTP significa File Transfer Protocol.",
        "code": null,
        "tag": "Completar: FTP y VSFTPD"
      },
      {
        "id": "sou3-p2-f04",
        "sectionId": "sou3-p2-s2",
        "front": "De para únicas reglas útiles podemos claramente ver cómo las limitaciones absolutas previenen el desborde de almacenamiento del disco duro. Una cuota ______ no puede superarse y niega el acceso al alcanzar el límite.",
        "back": "**Respuesta:** rígida\n\nCorresponde a la cuota hard descrita en el documento.",
        "code": null,
        "tag": "Completar: FTP y VSFTPD"
      },
      {
        "id": "sou3-p2-f05",
        "sectionId": "sou3-p2-s3",
        "front": "Ya resultan enfocadas rutas soportadas por protocolos criptográficos que resguardan la transferencia contra lecturas maliciosas. La alternativa segura a FTP que cifra los mensajes entre cliente y servidor se llama ______.",
        "back": "SFTP aplica cifrado, a diferencia del FTP clásico en texto plano.",
        "code": null,
        "tag": "Completar: SFTP, HTTPS y Config"
      },
      {
        "id": "sou3-p2-f06",
        "sectionId": "sou3-p2-s3",
        "front": "Ya reglas que estando configuradas apropiadamente permiten bajar información hacia nuestro directorio de trabajo de manera rápida. El comando FTP para descargar un archivo del servidor al equipo local es ______.",
        "back": "**Respuesta:** get\n\nTransfiere un archivo remoto hacia el directorio local.",
        "code": null,
        "tag": "Completar: SFTP, HTTPS y Config"
      },
      {
        "id": "sou3-p2-f07",
        "sectionId": "sou3-p2-s4",
        "front": "Ya para procesar asociar estas carpetas como directorios principales que almacenan todo el contenido público del servidor. El directorio raíz de un sitio web definido en un VirtualHost se llama Document_______.",
        "back": "DocumentRoot indica la ruta de los archivos del sitio.",
        "code": null,
        "tag": "Completar: Correo y Webmail"
      },
      {
        "id": "sou3-p2-f08",
        "sectionId": "sou3-p2-s4",
        "front": "Al debido útiles manejos se habilita el traspaso de información sin alteraciones en la codificación nativa del fichero original. El comando FTP que permite definir transferencias en formato de 8 bits es ______.",
        "back": "\"Bin\" establece el modo binario para la transferencia.",
        "code": null,
        "tag": "Completar: Correo y Webmail"
      },
      {
        "id": "sou3-p2-f09",
        "sectionId": "sou3-p2-s5",
        "front": "De claramente podemos ordenar al servidor la adición de cuentas personales para gestionar los permisos granulares. El comando para crear un nuevo usuario del sistema operativo destinado al FTP es ______user.",
        "back": "adduser crea la cuenta del sistema que luego se habilita para FTP.",
        "code": null,
        "tag": "Completar: Servicios y Permisos"
      },
      {
        "id": "sou3-p2-f10",
        "sectionId": "sou3-p2-s5",
        "front": "En orden de mantener la persistencia y organización del modelo de datos de la empresa corporativa. El comando SQL para crear una base de datos nueva es CREATE ______.",
        "back": "**Respuesta:** DATABASE\n\nEs la sentencia estándar para crear bases de datos en MariaDB/MySQL.",
        "code": null,
        "tag": "Completar: Servicios y Permisos"
      }
    ],
    "cheatsheet": [
      {
        "id": "sou3-c03",
        "title": "Arquitectura de Correo: Postfix, Dovecot y Roundcube",
        "category": "Correo Electrónico",
        "summary": "Postfix actúa como MTA (SMTP envío/recepción entre servidores usando registros DNS MX), Dovecot entrega correos a clientes vía IMAP/POP3 y Roundcube ofrece interfaz webmail.",
        "code": "dig MX midominio.com\nsystemctl status postfix dovecot",
        "pitfall": "Postfix NO sirve buzones IMAP/POP3 por sí solo: requiere Dovecot para que el usuario lea su bandeja."
      }
    ]
  }
];
