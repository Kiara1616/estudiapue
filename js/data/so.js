/**
 * Curso: Sistemas Operativos (200 preguntas)
 * Migrado 100% fielmente desde JeffersonVargas0/examen-so
 */

export const SO_COURSE_LABS = [
  {
    "id": "so-p1",
    "number": 1,
    "shortTitle": "Parte 1 · Opción Múltiple",
    "title": "Sistemas Operativos — Primera Parte (Marcar)",
    "subtitle": "100 preguntas sobre DRBD, Docker, Samba, NFS, DNS y Keepalived",
    "sourceFile": "examen-so/js/data.js (preguntasPart1)",
    "color": "#58cc02",
    "colorDark": "#46a302",
    "icon": "🖥️",
    "sections": [
      {
        "id": "so-p1-s1",
        "title": "DRBD y Alta Disponibilidad",
        "description": "Replicación de bloques, roles Primary/Secondary y sincronización"
      },
      {
        "id": "so-p1-s2",
        "title": "NFS y Compartición Samba",
        "description": "Exportaciones NFSv4, permisos, smb.conf y clientes de red"
      },
      {
        "id": "so-p1-s3",
        "title": "Keepalived, VRRP y Redes",
        "description": "IP flotante, prioridades, autenticación y failover"
      },
      {
        "id": "so-p1-s4",
        "title": "Docker, Contenedores y Servicios",
        "description": "Imágenes, volúmenes, systemd y gestión de procesos"
      },
      {
        "id": "so-p1-s5",
        "title": "DNS, BIND9 y Resolución",
        "description": "Zonas directa/inversa, registros SOA/A/MX y named.conf"
      }
    ],
    "questions": [
      {
        "id": "so-q001",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador configura dos servidores Debian con DRBD para alta disponibilidad. Después de crear el recurso r0 y levantarlo, ambos servidores muestran role:Secondary y disk:Inconsistent. ¿Qué comando debe ejecutar en el nodo que será el primario para forzar la sincronización y comenzar la replicación?",
        "code": null,
        "options": [
          "drbdadm status r0",
          "drbdadm up r0",
          "drbdadm create-md r0",
          "drbdadm primary --force r0"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El comando drbdadm primary --force r0 establece el rol primario en el nodo designado, iniciando la sincronización de datos.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q002",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En una infraestructura con Keepalived, se desea que un servidor con IP 192.168.10.111 actúe como maestro y otro con IP 192.168.10.112 como respaldo. La IP virtual es 192.168.10.121. ¿Qué parámetro en la configuración de Keepalived determina qué servidor se convierte en MASTER?",
        "code": null,
        "options": [
          "priority",
          "state",
          "virtual_router_id",
          "advert_int"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El valor de priority define la prioridad; el servidor con mayor prioridad se convierte en MASTER, independientemente del valor de state.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q003",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Una empresa utiliza Docker para ejecutar una aplicación web en un contenedor. El desarrollador ejecuta docker run -p 9000:80 nginx. ¿Qué implica el parámetro -p 9000:80?",
        "code": null,
        "options": [
          "El contenedor usará el puerto 9000 internamente y el host usará el puerto 80.",
          "El puerto 80 del contenedor es accesible desde el puerto 9000 del host.",
          "El puerto 80 del contenedor se expone automáticamente al puerto 9000 de cualquier otro contenedor.",
          "El puerto 9000 del contenedor se mapea al puerto 80 del host."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "La opción -p 9000:80 conecta el puerto 9000 del host al puerto 80 del contenedor.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q004",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al configurar un servidor DNS con bind9, se requiere que un nombre de dominio resuelva a una dirección IPv4. ¿Qué tipo de registro debe crearse en el archivo de zona?",
        "code": null,
        "options": [
          "Registro MX",
          "Registro PTR",
          "Registro CNAME",
          "Registro A"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El registro A asocia un nombre de host con una dirección IPv4.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q005",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico debe compartir una carpeta desde un servidor Debian a clientes Windows usando Samba. Después de instalar Samba, crea la carpeta /opt/smbshare y configura el archivo smb.conf. ¿Qué directiva debe añadir en la sección [samba-share] para que los usuarios puedan escribir en la carpeta?",
        "code": null,
        "options": [
          "read-only = yes",
          "read-only = no",
          "browsable = no",
          "writeable = no"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "read-only = no (o writeable = yes) permite escritura en el recurso compartido.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q006",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de NFS, un administrador desea montar un directorio remoto desde un servidor con IP 192.168.66.113 en el cliente Linux. ¿Qué comando debe usar para montar /opt/nfsshare del servidor en /mnt/nfsshare del cliente?",
        "code": null,
        "options": [
          "nfsmount 192.168.66.113:/opt/nfsshare /mnt/nfsshare",
          "mount.nfs /opt/nfsshare 192.168.66.113:/mnt/nfsshare",
          "mount -t nfs 192.168.66.113:/opt/nfsshare /mnt/nfsshare",
          "mount 192.168.66.113:/opt/nfsshare /mnt/nfsshare"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El comando mount 192.168.66.113:/opt/nfsshare /mnt/nfsshare es el utilizado en los pasos prácticos de NFS (aunque mount -t nfs también es válido, en los documentos se usa la opción A explícitamente).",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q007",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante configura dos servidores con DRBD. Después de crear el recurso y establecer el primario, la sincronización tarda mucho tiempo. ¿Qué parámetro en la configuración de DRBD permite aumentar la velocidad de sincronización entre nodos?",
        "code": null,
        "options": [
          "protocol C",
          "wfc-timeout 15",
          "cram-hmac-alg sha1",
          "rate 100M dentro de syncer"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "syncer { rate 100M; } define la tasa de sincronización.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q008",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, un desarrollador quiere ejecutar un contenedor interactivo de Ubuntu para explorar su sistema de archivos. ¿Qué comando debe usar?",
        "code": null,
        "options": [
          "docker run ubuntu /bin/sh",
          "docker exec ubuntu /bin/sh",
          "docker run -it ubuntu /bin/sh",
          "docker start -i ubuntu"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "La opción -it (interactivo + TTY) permite ejecutar una shell dentro del contenedor.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q009",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador edita el archivo /etc/hosts para agregar nombres de servidores. ¿Qué entrada es correcta para el servidor con IP 192.168.66.100 y nombre server01?",
        "code": null,
        "options": [
          "server01 192.168.66.100",
          "192.168.66.100 server01.localhost.localdomain server01",
          "192.168.66.100 localhost",
          "127.0.0.1 server01"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El formato correcto es IP dirección nombre1 nombre2 ....",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q010",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Durante una clase, se explica que el protocolo VRRP es utilizado por Keepalived. ¿Cuál es la función principal de VRRP?",
        "code": null,
        "options": [
          "Balanceo de carga HTTP.",
          "Sincronización de archivos entre servidores.",
          "Conmutación por error de una dirección IP virtual entre múltiples routers.",
          "Resolución de nombres de dominio."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "VRRP (Virtual Router Redundancy Protocol) permite la alta disponibilidad de la puerta de enlace mediante una IP virtual.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q011",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un ingeniero revisa el estado de un contenedor Docker y nota que está detenido pero aún existe en el sistema. ¿Qué comando debe ejecutar para eliminarlo permanentemente?",
        "code": null,
        "options": [
          "docker stop <container>",
          "docker rmi <container>",
          "docker rm <container>",
          "docker kill <container>"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "docker rm elimina contenedores detenidos.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q012",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la configuración de un servidor DHCP con isc-dhcp-server, el administrador desea asignar siempre la misma dirección IP a un cliente específico según su dirección MAC. ¿Qué sección debe agregar en /etc/dhcp/dhcpd.conf?",
        "code": null,
        "options": [
          "subnet { }",
          "group { }",
          "pool { }",
          "host { }"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "La declaración host permite asignar una dirección fija basada en la dirección MAC.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q013",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador crea un Dockerfile para una aplicación Python. Para instalar dependencias desde requirements.txt, ¿qué instrucción debe usar?",
        "code": null,
        "options": [
          "COPY requirements.txt /app/ y luego RUN pip install -r /app/requirements.txt",
          "INSTALL requirements.txt",
          "RUN pip install -r requirements.txt",
          "ADD requirements.txt && pip install"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "Primero se copia el archivo y luego se ejecuta el comando de instalación (aunque la instrucción combinada es correcta; en los ejemplos se copia y luego se ejecuta RUN).",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q014",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico debe verificar la configuración del archivo de zona DNS antes de reiniciar bind9. ¿Qué comando debe usar?",
        "code": null,
        "options": [
          "named-checkzone sistemasoperativos.com /etc/bind/db.sistemasoperativos.com",
          "dig @localhost sistemasoperativos.com",
          "named-checkconf",
          "systemctl status bind9"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "named-checkzone valida un archivo de zona específico.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q015",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En un escenario de alta disponibilidad con Keepalived, el servidor BACKUP tiene una prioridad de 100 y el MASTER de 101. Si el MASTER falla, el BACKUP asume la IP virtual. ¿Qué sucede cuando el MASTER vuelve a estar en línea?",
        "code": null,
        "options": [
          "El BACKUP retiene la IP virtual hasta que se reinicie el servicio.",
          "El MASTER recupera automáticamente la IP virtual por tener mayor prioridad.",
          "Es necesario ejecutar un comando manual para devolver la IP al MASTER.",
          "Ambos servidores comparten la IP virtual de forma simultánea."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "Keepalived, por defecto, realiza una elección basada en prioridad; al reaparecer el MASTER con mayor prioridad, recupera la IP virtual.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q016",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea compartir una carpeta mediante Samba pero requiere que los usuarios se autentiquen con sus cuentas del sistema Linux. ¿Qué valor debe tener la directiva security en [global]?",
        "code": null,
        "options": [
          "security = user",
          "security = domain",
          "security = server",
          "security = share"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "security = user requiere autenticación con usuarios locales de Linux.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q017",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al construir una imagen Docker, se observa que cada instrucción RUN crea una capa. ¿Cuál es una buena práctica para reducir el tamaño de la imagen?",
        "code": null,
        "options": [
          "Usar ADD en lugar de COPY.",
          "Usar una sola instrucción RUN con múltiples comandos concatenados y limpiar archivos temporales.",
          "Usar COPY antes de RUN.",
          "Evitar usar FROM para no incluir capas base."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "Concatenar comandos en un solo RUN y limpiar temporales evita que capas intermedias retengan archivos innecesarios.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q018",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante configura dos servidores con DRBD y después de la sincronización crea un sistema de archivos ext4 en /dev/drbd0. ¿En qué directorio debe montar este dispositivo para usarlo?",
        "code": null,
        "options": [
          "/mnt/drbd",
          "/discoha",
          "/var/lib/drbd",
          "/dev/drbd0"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "En los ejemplos se crea el directorio /discoha y se monta allí.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q019",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de Docker, ¿qué comando permite ver todos los contenedores, incluidos los detenidos?",
        "code": null,
        "options": [
          "docker images -a",
          "docker ps",
          "docker ps -a",
          "docker container ls"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "docker ps -a muestra contenedores activos e inactivos.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q020",
        "sectionId": "so-p1-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador de redes necesita configurar una interfaz Ethernet con una IP estática en Debian. ¿Qué archivo debe editar para que la configuración sea persistente después de reiniciar?",
        "code": null,
        "options": [
          "/etc/hostname",
          "/etc/network/interfaces",
          "/etc/resolv.conf",
          "/etc/dhcp/dhclient.conf"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DRBD y Alta Disponibilidad.",
        "explanation": "El archivo /etc/network/interfaces es donde se definen las configuraciones de red persistentes.",
        "tags": [
          "DRBD y Alta Disponibilidad",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q021",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Una empresa utiliza NFSv4 para compartir archivos. ¿Qué característica de seguridad adicional proporciona NFSv4 respecto a versiones anteriores?",
        "code": null,
        "options": [
          "Balanceo de carga integrado.",
          "Autenticación por contraseña en texto plano.",
          "Cifrado opcional mediante Kerberos.",
          "Compresión de datos automática."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "NFSv4 puede usar Kerberos para autenticación y cifrado.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q022",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Al ejecutar docker build -t mi-usuario/mi-app ., ¿qué hace la opción -t?",
        "code": null,
        "options": [
          "Asigna un tag (nombre y versión) a la imagen.",
          "Especifica el tiempo de espera.",
          "Indica que se use un Dockerfile alternativo.",
          "Habilita el modo texto para la salida."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "-t asigna un nombre y opcionalmente un tag a la imagen.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q023",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador revisa el estado de DRBD y ve peer role:Secondary y replication:Established. ¿Qué significa replication:Established?",
        "code": null,
        "options": [
          "Se requiere reiniciar el servicio.",
          "La replicación está configurada pero no activa.",
          "El disco secundario está corrupto.",
          "La conexión entre nodos está activa y la replicación funciona."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "Established indica que la conexión de replicación está activa.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q024",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, un desarrollador quiere ejecutar un contenedor con una base de datos MySQL y pasar la contraseña root mediante una variable de entorno. ¿Qué opción debe usar?",
        "code": null,
        "options": [
          "-e MYSQL_ROOT_PASSWORD=my-secret-pw",
          "--env MYSQL_ROOT_PASSWORD=my-secret-pw",
          "-v MYSQL_ROOT_PASSWORD=my-secret-pw",
          "--set-env MYSQL_ROOT_PASSWORD=my-secret-pw"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "-e (o --env) permite definir variables de entorno.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q025",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico debe resolver el nombre www.sistemasoperativos.com desde la línea de comandos de Windows usando un servidor DNS específico con IP 192.168.66.113. ¿Qué comando debe ejecutar?",
        "code": null,
        "options": [
          "host www.sistemasoperativos.com 192.168.66.113",
          "ping www.sistemasoperativos.com",
          "nslookup www.sistemasoperativos.com 192.168.66.113",
          "dig www.sistemasoperativos.com @192.168.66.113"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "En Windows, nslookup dominio servidor_DNS es el comando típico.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q026",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En un archivo de configuración de zona DNS, el registro SOA contiene un número de serie. ¿Para qué sirve este número?",
        "code": null,
        "options": [
          "Especifica el servidor DNS primario.",
          "Indica la prioridad del servidor de correo.",
          "Define el tiempo de vida de la caché.",
          "Identifica la versión de la zona para replicación entre servidores."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "El número de serie se incrementa cada vez que se modifica la zona para que los servidores secundarios detecten cambios.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q027",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea montar una carpeta compartida de Windows en Linux usando Samba. ¿Qué comando instala las utilidades necesarias en Debian?",
        "code": null,
        "options": [
          "apt install samba-common",
          "apt install smbclient cifs-utils",
          "apt install samba-client",
          "apt install nfs-common"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "smbclient y cifs-utils son los paquetes para conectarse a recursos SMB desde Linux.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q028",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador tiene una aplicación Java compilada en un archivo JAR. Quiere crear una imagen Docker pequeña que solo contenga el JAR y el JRE. ¿Qué imagen base es la más adecuada?",
        "code": null,
        "options": [
          "alpine:3.5",
          "debian:latest",
          "maven:3.3-jdk-8",
          "openjdk:8-jre"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "openjdk:8-jre contiene solo el entorno de ejecución Java, no el JDK completo.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q029",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la configuración de Keepalived, el parámetro advert_int 1 define:",
        "code": null,
        "options": [
          "La prioridad del router virtual.",
          "El intervalo de anuncios VRRP en segundos.",
          "La dirección IP virtual.",
          "El tipo de autenticación."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "advert_int especifica el intervalo de envío de anuncios VRRP (por defecto 1 segundo).",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q030",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante ejecuta ifconfig eth0 192.168.1.10 netmask 255.255.255.0 up. ¿Qué efecto tiene este comando?",
        "code": null,
        "options": [
          "Muestra la configuración actual de la interfaz.",
          "Guarda la configuración en /etc/network/interfaces permanentemente.",
          "Configura la interfaz eth0 de forma temporal con la IP y máscara indicadas.",
          "Elimina la configuración de la interfaz."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "ifconfig aplica cambios inmediatos que se pierden al reiniciar.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q031",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea que su servidor DHCP entregue direcciones IP solo a dispositivos con MAC autorizadas y a otros no. ¿Qué opción debe usar en la declaración subnet?",
        "code": null,
        "options": [
          "deny unknown-clients;",
          "blacklist mac;",
          "allow unknown-clients;",
          "ignore client-identifiers;"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "deny unknown-clients evita asignar IP a clientes no listados en declaraciones host.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q032",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, la instrucción EXPOSE 8080 en un Dockerfile:",
        "code": null,
        "options": [
          "Abre el puerto 8080 en el firewall del host.",
          "Documenta que el contenedor escucha en el puerto 8080, pero no lo publica.",
          "Publica el puerto 8080 en el host automáticamente.",
          "Requiere que el usuario use -p 8080:8080 al ejecutar."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "EXPOSE es informativa; el puerto no se publica a menos que se use -p.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q033",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico observa que al intentar acceder a un recurso compartido Samba desde Windows 10 recibe el error \"You can't access this shared folder because your organization's security policies block unauthenticated guest access\". ¿Qué solución en el registro de Windows permite el acceso como invitado?",
        "code": null,
        "options": [
          "Eliminar la clave LanmanWorkstation.",
          "Deshabilitar el firewall.",
          "Cambiar RequireSecuritySignature a 0.",
          "Cambiar AllowInsecureGuestAuth a 1."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "La clave AllowInsecureGuestAuth debe establecerse en 1 para permitir acceso de invitado no autenticado.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q034",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En DRBD, ¿qué significa el parámetro protocol C en la configuración del recurso?",
        "code": null,
        "options": [
          "Se usa compresión de datos.",
          "Los datos se consideran escritos cuando llegan al disco del nodo primario y al secundario.",
          "Se desactiva la replicación síncrona.",
          "Solo se escribe en el nodo primario."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "El protocolo C (síncrono) confirma la escritura solo cuando ambos discos (primario y secundario) la tienen.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q035",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador necesita configurar un servidor DNS que resuelva nombres internos y también consulte servidores raíz para dominios externos. ¿Qué tipo de servidor DNS es?",
        "code": null,
        "options": [
          "Solo primario.",
          "Solo forwarder.",
          "Solo cache.",
          "Recursivo."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "Un servidor recursivo resuelve consultas completas, contactando a otros servidores si es necesario.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q036",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador crea un Dockerfile multistage. ¿Cuál es la principal ventaja de este enfoque?",
        "code": null,
        "options": [
          "Facilita la depuración de contenedores.",
          "Acelera la construcción al paralelizar etapas.",
          "Permite compilar la aplicación y generar una imagen final más pequeña sin herramientas de compilación.",
          "Reduce el número de contenedores en ejecución."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "Multistage permite usar una imagen con herramientas de compilación y luego copiar solo el artefacto a una imagen más ligera.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q037",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En NFS, ¿qué archivo controla qué directorios se comparten y con qué opciones?",
        "code": null,
        "options": [
          "/etc/nfs.conf",
          "/etc/fstab",
          "/etc/nfsd.conf",
          "/etc/exports"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "/etc/exports lista los directorios exportados y las opciones de acceso.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q038",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante desea cambiar el nombre de host de su máquina Debian de debian a server01. ¿Qué archivos debe modificar para que el cambio sea permanente?",
        "code": null,
        "options": [
          "/etc/hostname y /etc/hosts",
          "/etc/netname y /etc/resolv.conf",
          "Solo /etc/hostname",
          "/etc/sysconfig/network y /etc/hostname"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "Se edita /etc/hostname para el nombre y /etc/hosts para las entradas de resolución local.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q039",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, ¿qué comando permite ejecutar un comando dentro de un contenedor que ya está en ejecución?",
        "code": null,
        "options": [
          "docker exec",
          "docker attach",
          "docker run",
          "docker start"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "docker exec ejecuta un proceso adicional en un contenedor activo.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q040",
        "sectionId": "so-p1-s2",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador configura un servidor DHCP con el rango range 192.168.100.100 192.168.100.200. ¿Cuántas direcciones IP puede asignar dinámicamente?",
        "code": null,
        "options": [
          "99",
          "101",
          "200",
          "100"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de NFS y Compartición Samba.",
        "explanation": "200 - 100 + 1 = 101 direcciones.",
        "tags": [
          "NFS y Compartición Samba",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q041",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Keepalived, la directiva authentication { auth_type PASS auth_pass 1111 } sirve para:",
        "code": null,
        "options": [
          "Validar usuarios al acceder a la IP virtual.",
          "Cifrar el tráfico de datos entre servidores.",
          "Habilitar el modo seguro en el firewall.",
          "Autenticar los anuncios VRRP entre routers para evitar ataques."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "La autenticación en VRRP previene que routers no autorizados participen en el grupo.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q042",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador quiere crear una imagen Docker basada en Alpine Linux por su pequeño tamaño. ¿Qué instrucción debe usar en el Dockerfile?",
        "code": null,
        "options": [
          "FROM alpine:3.5",
          "FROM ubuntu:latest",
          "FROM debian:bullseye",
          "FROM centos:7"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "Alpine es una distribución Linux minimalista.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q043",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto del comando ping, ¿qué indica un tiempo de ida y vuelta (RTT) alto?",
        "code": null,
        "options": [
          "El host destino no está en la misma subred.",
          "La red está congestionada o hay alta latencia.",
          "El protocolo ICMP está deshabilitado.",
          "El paquete se perdió."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "RTT alto sugiere demoras en la red.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q044",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador necesita que dos servidores compartan un recurso de almacenamiento mediante DRBD. ¿Cuál es un requisito previo indispensable?",
        "code": null,
        "options": [
          "Los servidores deben tener exactamente la misma versión del kernel.",
          "Se requiere una conexión de red de al menos 1 Gbps.",
          "Ambos servidores deben tener un disco o partición adicional del mismo tamaño.",
          "Ambos servidores deben ser máquinas virtuales."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "DRBD requiere un dispositivo de bloque (disco o partición) dedicado en cada nodo.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q045",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Samba, la utilidad smbpasswd se usa para:",
        "code": null,
        "options": [
          "Administrar las contraseñas de los usuarios en el archivo de Samba.",
          "Ver el estado de las conexiones activas.",
          "Cambiar la contraseña del usuario root de Linux.",
          "Configurar el grupo de trabajo."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "smbpasswd añade, elimina o modifica contraseñas de usuarios en Samba.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q046",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante ejecuta docker run -d nginx. ¿Qué significa la opción -d?",
        "code": null,
        "options": [
          "Define un nombre para el contenedor.",
          "Elimina el contenedor automáticamente al terminar.",
          "Ejecuta el contenedor en primer plano (foreground).",
          "Ejecuta el contenedor en segundo plano (detached)."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "-d (detach) ejecuta el contenedor en segundo plano.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q047",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En DNS, el registro PTR se utiliza para:",
        "code": null,
        "options": [
          "Definir un alias para un nombre.",
          "Especificar el servidor de correo.",
          "Resolver una dirección IP a un nombre de dominio (resolución inversa).",
          "Resolver un nombre a una dirección IPv4."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "PTR (Pointer) se usa en zonas inversas.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q048",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico necesita que un servidor Linux obtenga configuración de red automáticamente mediante DHCP. ¿Qué línea debe agregar en /etc/network/interfaces?",
        "code": null,
        "options": [
          "iface eth0 inet dhcp",
          "iface eth0 inet static",
          "auto dhcp",
          "method dhcp"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "iface eth0 inet dhcp configura la interfaz como cliente DHCP.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q049",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, el comando docker build usa un archivo llamado Dockerfile. ¿Qué instrucción copia archivos desde el contexto de construcción a la imagen?",
        "code": null,
        "options": [
          "CP",
          "ADD o COPY",
          "RSYNC",
          "MV"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "COPY y ADD son instrucciones para copiar archivos.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q050",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En un servidor NFS, después de modificar el archivo /etc/exports, ¿qué comando debe ejecutarse para aplicar los cambios sin reiniciar completamente el servicio?",
        "code": null,
        "options": [
          "exportfs -r",
          "systemctl reload nfs",
          "systemctl restart nfs-server",
          "nfsreload"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "exportfs -r relee el archivo /etc/exports y actualiza las exportaciones.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q051",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea verificar qué recursos SMB están disponibles en un servidor Windows con IP 192.168.66.231 desde Linux. ¿Qué comando debe usar?",
        "code": null,
        "options": [
          "smbstatus",
          "smbclient -L \\\\192.168.66.231 -U%",
          "smbtree",
          "net view \\\\192.168.66.231"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "smbclient -L lista los recursos compartidos.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q052",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En DRBD, ¿qué comando muestra el estado detallado del recurso r0?",
        "code": null,
        "options": [
          "cat /proc/drbd",
          "drbdsetup status",
          "drbdadm status r0",
          "drbd-overview"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "drbdadm status r0 es el comando utilizado en los documentos (aunque cat /proc/drbd también funciona).",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q053",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador crea una imagen Docker con el siguiente Dockerfile: FROM node:14-alpine COPY . /app WORKDIR /app RUN npm install CMD [\"node\", \"app.js\"]. ¿Qué hace la instrucción WORKDIR /app?",
        "code": null,
        "options": [
          "Crea un volumen en /app.",
          "Cambia el propietario del directorio.",
          "Establece el directorio de trabajo para las siguientes instrucciones y para el comando CMD.",
          "Monta un directorio del host en /app."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "WORKDIR define el directorio actual para comandos RUN, CMD, COPY, etc.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q054",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de alta disponibilidad, el uso de DRBD + sistemas de archivos clusterizados requiere un recurso adicional para evitar la corrupción de datos. ¿Cuál es ese recurso?",
        "code": null,
        "options": [
          "Un balanceador de carga.",
          "Un fencing device (dispositivo de aislamiento).",
          "Un sistema de archivos distribuido como GlusterFS.",
          "Un switch de red redundante."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "El fencing evita que nodos en split-brain accedan al recurso simultáneamente.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q055",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante configura Keepalived y nota que la IP virtual no aparece en el interfaz del servidor MASTER. ¿Qué comando puede usar para verificar si la IP virtual está asignada?",
        "code": null,
        "options": [
          "vrrp -show",
          "keepalived -t",
          "ifconfig -a",
          "ip addr show eth0"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "ip addr show eth0 muestra las direcciones IP asignadas a la interfaz.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q056",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, la opción --rm al ejecutar un contenedor sirve para:",
        "code": null,
        "options": [
          "Reducir el uso de memoria del contenedor.",
          "Eliminar automáticamente el contenedor cuando se detiene.",
          "Montar el sistema de archivos en modo solo lectura.",
          "Eliminar la imagen después de usar el contenedor."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "--rm limpia el contenedor detenido automáticamente.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q057",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador DNS necesita delegar un subdominio a otro servidor. ¿Qué registro debe usar en la zona padre?",
        "code": null,
        "options": [
          "Registro CNAME",
          "Registro TXT",
          "Registro NS",
          "Registro A"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "Los registros NS indican qué servidores son autoritativos para una zona.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q058",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la configuración de un cliente NFS en Linux, ¿qué archivo se puede editar para montar automáticamente los recursos NFS al iniciar el sistema?",
        "code": null,
        "options": [
          "/etc/fstab",
          "/etc/auto.nfs",
          "/etc/nfsmount.conf",
          "/etc/exports"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "/etc/fstab puede contener entradas para montar sistemas de archivos NFS al inicio.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q059",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador usa el plugin jib de Google para crear imágenes Docker de aplicaciones Java. ¿Cuál es una ventaja clave de jib sobre un Dockerfile tradicional?",
        "code": null,
        "options": [
          "Requiere un archivo de configuración XML.",
          "Solo funciona con aplicaciones Spring Boot.",
          "No requiere tener Docker instalado para generar la imagen.",
          "Produce imágenes más grandes pero más rápidas."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "jib puede generar imágenes sin el daemon de Docker, usando solo Java.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q060",
        "sectionId": "so-p1-s3",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de la resolución de nombres, ¿qué archivo se consulta primero en Linux antes de recurrir a un servidor DNS?",
        "code": null,
        "options": [
          "/etc/resolv.conf",
          "/etc/nsswitch.conf",
          "/etc/gai.conf",
          "/etc/hosts"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Keepalived, VRRP y Redes.",
        "explanation": "Por configuración típica, /etc/hosts se consulta antes que DNS.",
        "tags": [
          "Keepalived, VRRP y Redes",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q061",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea que el servicio Samba se inicie automáticamente al arrancar el sistema. ¿Qué comando debe ejecutar?",
        "code": null,
        "options": [
          "service smbd enable",
          "systemctl start smbd",
          "systemctl enable smbd",
          "update-rc.d smbd on"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "systemctl enable activa el inicio automático.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q062",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, el comando docker exec -it <contenedor> /bin/bash permite:",
        "code": null,
        "options": [
          "Copiar archivos desde el contenedor al host.",
          "Ver los logs del contenedor.",
          "Iniciar un nuevo contenedor basado en la imagen.",
          "Obtener una shell interactiva dentro del contenedor en ejecución."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "exec -it lanza una terminal interactiva en el contenedor.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q063",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico observa que al hacer ping a un nombre de dominio, no se resuelve. ¿Qué comando puede usar para diagnosticar si el problema es de DNS?",
        "code": null,
        "options": [
          "nslookup o dig",
          "netstat",
          "arp -a",
          "traceroute"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "nslookup y dig prueban la resolución DNS directamente.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q064",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En DRBD, después de establecer un nodo como primario y montar el dispositivo, ¿qué debe hacer el nodo secundario para acceder a los datos?",
        "code": null,
        "options": [
          "Promoverse a primario (causaría split-brain).",
          "Acceder a través del sistema de archivos de red (NFS).",
          "Montar también el dispositivo /dev/drbd0 (no es posible, solo el primario puede montar).",
          "Ejecutar drbdadm connect r0."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "En DRBD, solo el nodo primario puede montar el dispositivo; el secundario no tiene acceso directo de lectura/escritura a menos que se promueva.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q065",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador de redes configura un servidor DHCP con la opción option routers 192.168.100.1. ¿Qué parámetro de red entrega esta opción?",
        "code": null,
        "options": [
          "La puerta de enlace predeterminada.",
          "La dirección del servidor DNS.",
          "La máscara de subred.",
          "El nombre de dominio."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "option routers define la puerta de enlace por defecto.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q066",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Keepalived, si se configura state BACKUP pero la prioridad es mayor que la del MASTER, ¿qué sucede?",
        "code": null,
        "options": [
          "El servidor BACKUP se convierte en MASTER por prioridad.",
          "El servidor con state MASTER siempre es el maestro, ignorando prioridades.",
          "Ambos servidores entran en estado de split-brain.",
          "Ninguno asume la IP virtual."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "La prioridad tiene más peso que el state declarativo.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q067",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador crea un Dockerfile y desea instalar paquetes con apt en una imagen basada en Debian. ¿Qué instrucción es correcta y eficiente?",
        "code": null,
        "options": [
          "RUN apt-get install curl",
          "RUN apt-get -y curl",
          "RUN apt update ; apt install curl",
          "RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "Actualizar e instalar en un solo RUN y limpiar la caché reduce el tamaño de la imagen.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q068",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la resolución de nombres DNS, ¿qué tipo de consulta realiza un cliente cuando pide al servidor que responda con la respuesta completa sin reenviar?",
        "code": null,
        "options": [
          "Consulta inversa.",
          "Consulta autoritativa.",
          "Consulta recursiva.",
          "Consulta iterativa."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "En una consulta recursiva, el servidor se encarga de obtener la respuesta definitiva.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q069",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador necesita compartir una impresora mediante Samba. ¿Qué directiva en la sección [printers] indica que el recurso es una impresora?",
        "code": null,
        "options": [
          "printable = yes",
          "printer = yes",
          "device = lp",
          "share = printer"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "printable = yes define el recurso como impresora.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q070",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, ¿qué comando permite ver los logs de un contenedor en ejecución?",
        "code": null,
        "options": [
          "docker logs <contenedor>",
          "docker events <contenedor>",
          "docker history <contenedor>",
          "docker inspect <contenedor>"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "docker logs muestra la salida estándar y de error del contenedor.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q071",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico modifica el archivo /etc/resolv.conf para agregar un servidor DNS. ¿Es necesario reiniciar algún servicio para que los cambios surtan efecto?",
        "code": null,
        "options": [
          "Sí, reiniciar la red.",
          "Sí, reiniciar el servidor.",
          "No, los cambios son inmediatos para nuevas consultas.",
          "Sí, reiniciar systemd-resolved."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "Los cambios en /etc/resolv.conf afectan a las aplicaciones que abren el archivo; no requieren reinicio.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q072",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de la alta disponibilidad con DRBD, ¿qué comando permite degradar un nodo primario a secundario después de desmontar el sistema de archivos?",
        "code": null,
        "options": [
          "drbdadm role secondary",
          "drbdadm demote r0",
          "drbdadm down r0",
          "drbdadm secondary r0"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "drbdadm secondary r0 cambia el rol a secundario.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q073",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante quiere ejecutar una aplicación de consola dentro de un contenedor Docker y que el contenedor se elimine automáticamente al terminar. ¿Qué opción debe agregar?",
        "code": null,
        "options": [
          "--sig-proxy",
          "--rm",
          "--detach",
          "--restart=no"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "--rm elimina el contenedor tras su finalización.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q074",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la configuración de un servidor DNS maestro-esclavo, el esclavo obtiene la zona del maestro mediante:",
        "code": null,
        "options": [
          "Notificación por correo.",
          "Transferencia de zona (AXFR/IXFR).",
          "Consulta recursiva.",
          "Sincronización manual."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "La transferencia de zona es el mecanismo estándar para replicar zonas.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q075",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea que un cliente NFS monte un recurso con opciones de solo lectura y sincronización. ¿Qué opciones debe agregar en /etc/fstab?",
        "code": null,
        "options": [
          "ro,sync",
          "rw,async",
          "ro,noatime",
          "rw,sync"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "ro (read-only) y sync (escrituras síncronas).",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q076",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Samba, el parámetro map to guest = Never en la sección [global] significa:",
        "code": null,
        "options": [
          "Los invitados tienen acceso a todos los recursos.",
          "Los invitados se mapean solo si falla la autenticación.",
          "No se permite acceso de invitados bajo ninguna circunstancia.",
          "Los usuarios invitados se mapean a un usuario local."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "map to guest = Never deniega el acceso anónimo.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q077",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador usa el comando docker build -t myapp:1.0 . pero el Dockerfile no se llama Dockerfile. ¿Cómo puede especificar un archivo con nombre diferente?",
        "code": null,
        "options": [
          "docker build --file Dockerfile.custom -t myapp:1.0 .",
          "docker build --dockerfile Dockerfile.custom -t myapp:1.0 .",
          "docker build -f Dockerfile.custom -t myapp:1.0 .",
          "docker build -name Dockerfile.custom -t myapp:1.0 ."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "La opción -f permite especificar un Dockerfile alternativo (también --file es válido).",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q078",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el protocolo NFS, ¿qué daemon es responsable de manejar las solicitudes de montaje?",
        "code": null,
        "options": [
          "rpcbind (o rpc.mountd)",
          "nfsd",
          "lockd",
          "portmap"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "rpc.mountd gestiona las solicitudes de montaje.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q079",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador ejecuta drbdadm create-md r0 y recibe un error indicando que el dispositivo ya tiene metadatos. ¿Qué opción podría usar para forzar la recreación?",
        "code": null,
        "options": [
          "--force",
          "--clear",
          "--reset",
          "--overwrite-data-of-peer"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "drbdadm create-md --force r0 sobrescribe metadatos existentes.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q080",
        "sectionId": "so-p1-s4",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, ¿qué instrucción en un Dockerfile define el comando por defecto que se ejecuta cuando se inicia el contenedor?",
        "code": null,
        "options": [
          "ENTRYPOINT",
          "RUN",
          "CMD",
          "START"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de Docker, Contenedores y Servicios.",
        "explanation": "CMD proporciona el comando por defecto, que puede ser sobrescrito.",
        "tags": [
          "Docker, Contenedores y Servicios",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q081",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico necesita resolver un dominio externo desde su servidor DNS local. Si el servidor no tiene la respuesta en caché, ¿a qué servidores recurre inicialmente?",
        "code": null,
        "options": [
          "Servidores TLD.",
          "Servidores raíz (root hints).",
          "Servidor forwarder configurado.",
          "Servidor de correo del dominio."
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "Los servidores raíz son el punto de partida para la resolución recursiva.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q082",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la práctica de Samba, después de agregar un usuario a Samba con smbpasswd -a, ¿qué archivo almacena las contraseñas cifradas (modo tdb)?",
        "code": null,
        "options": [
          "/etc/samba/smb.conf",
          "/var/cache/samba/passdb",
          "/var/lib/samba/private/passdb.tdb",
          "/etc/samba/smbpasswd"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "Con passdb backend = tdbsam, el archivo es passdb.tdb.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q083",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador necesita que un contenedor Docker tenga acceso a un directorio del host para almacenar datos persistentes. ¿Qué opción debe usar en docker run?",
        "code": null,
        "options": [
          "--link",
          "--mount",
          "--volume o -v",
          "--storage"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "-v /host/dir:/container/dir monta un volumen (--mount también es válido, pero -v es la más común).",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q084",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el contexto de la red Linux, el comando ifdown eth0 && ifup eth0 sirve para:",
        "code": null,
        "options": [
          "Reiniciar la interfaz de red después de cambios en la configuración.",
          "Ver el estado de la interfaz.",
          "Cambiar la dirección MAC.",
          "Habilitar el modo promiscuo."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "Apagar y encender la interfaz aplica la nueva configuración.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q085",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un desarrollador usa el plugin jib de Google con Maven. ¿Qué comando ejecuta para construir y subir la imagen a un registro?",
        "code": null,
        "options": [
          "mvn jib:build -Dimage=mi-repo/mi-app",
          "mvn package jib:push",
          "mvn docker:build",
          "mvn compile jib:build"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "jib:build construye y sube la imagen; -Dimage especifica el destino.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q086",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En una configuración de alta disponibilidad con Keepalived, la IP virtual debe ser una dirección:",
        "code": null,
        "options": [
          "Asignada por DHCP.",
          "Diferente al rango de la subred.",
          "Dentro de la misma subred de las interfaces físicas.",
          "Cualquier dirección pública."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "La IP virtual debe ser alcanzable en la misma red LAN.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q087",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante ejecuta docker ps y no ve ningún contenedor, pero sabe que ejecutó un contenedor en segundo plano. ¿Qué podría haber ocurrido?",
        "code": null,
        "options": [
          "Docker no está instalado correctamente.",
          "El comando docker ps solo muestra imágenes.",
          "El contenedor terminó inmediatamente y docker ps solo muestra contenedores en ejecución.",
          "El contenedor está pausado."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "docker ps sin -a solo muestra contenedores en ejecución.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q088",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En NFS, la opción sync en /etc/exports garantiza que:",
        "code": null,
        "options": [
          "Las escrituras se confirmen solo cuando los datos lleguen al almacenamiento persistente.",
          "Se sincronicen los permisos de archivo.",
          "El cliente monte el recurso en modo solo lectura.",
          "Las escrituras sean asíncronas para mayor rendimiento."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "sync asegura que los cambios se escriban en el disco antes de responder al cliente.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q089",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea cambiar el nombre de un contenedor Docker existente. ¿Qué comando debe usar?",
        "code": null,
        "options": [
          "docker rename <old_name> <new_name>",
          "docker update --name <new_name> <old_name>",
          "No es posible cambiar el nombre después de creado.",
          "docker container rename <old_name> <new_name>"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "docker rename es el comando correcto.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q090",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En DNS, el registro SRV se utiliza para:",
        "code": null,
        "options": [
          "Especificar servidores para servicios específicos (como LDAP, SIP).",
          "Alias de nombres.",
          "Resolver nombres de host a IPv6.",
          "Proporcionar información sobre el servidor de correo."
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "SRV define la ubicación de servidores para servicios concretos.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q091",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico desea que el servidor DHCP entregue siempre la misma IP a un cliente con MAC 01:23:45:67:89:10. ¿Qué declaración es correcta?",
        "code": null,
        "options": [
          "client pc01 { mac 01:23:45:67:89:10; ip 192.168.100.55; }",
          "static pc01 { hwaddr 01:23:45:67:89:10; fixed 192.168.100.55; }",
          "reservation pc01 { ethernet 01:23:45:67:89:10; address 192.168.100.55; }",
          "host pc01 { hardware ethernet 01:23:45:67:89:10; fixed-address 192.168.100.55; }"
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "La sintaxis correcta es host con hardware ethernet y fixed-address.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q092",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, un desarrollador quiere evitar que el contenedor se ejecute como root por seguridad. ¿Qué instrucción puede agregar al Dockerfile?",
        "code": null,
        "options": [
          "RUN chown -R appuser:appuser /app",
          "RUN adduser -D appuser y luego USER appuser",
          "--user solo en tiempo de ejecución.",
          "USER nobody"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "USER cambia el usuario por defecto; crear un usuario específico y usarlo es la mejor práctica.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q093",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En la resolución de nombres con /etc/hosts, ¿qué sucede si hay una entrada para un dominio y también un servidor DNS configurado?",
        "code": null,
        "options": [
          "Se produce un conflicto que impide la resolución.",
          "El archivo /etc/hosts tiene prioridad por defecto.",
          "Depende del orden en nsswitch.conf.",
          "El DNS tiene prioridad."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "El archivo /etc/nsswitch.conf define el orden de las fuentes (normalmente files antes que dns).",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q094",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador de DRBD necesita forzar un nodo a ser primario y descartar los datos del secundario (reescritura completa). ¿Qué comando debe ejecutar en el nodo que será primario?",
        "code": null,
        "options": [
          "drbdadm connect --discard-my-data r0",
          "drbdadm -- --overwrite-data-of-peer primary all",
          "drbdadm primary --force r0",
          "drbdadm invalidate r0"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "El comando drbdadm -- --overwrite-data-of-peer primary all fuerza la sincronización desde el primario sobrescribiendo el peer.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q095",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Docker, la red por defecto que crea Docker para los contenedores se llama:",
        "code": null,
        "options": [
          "none",
          "host",
          "docker0",
          "bridge"
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "Docker crea un bridge llamado docker0 para la red por defecto (el tipo de red es 'bridge').",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q096",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un estudiante observa que después de instalar bind9, el servicio no se inicia porque el puerto 53 ya está en uso. ¿Qué comando puede usar para identificar qué proceso ocupa el puerto?",
        "code": null,
        "options": [
          "netstat -tulpn | grep :53",
          "lsof -i :53",
          "ss -lpn | grep :53",
          "Todas las anteriores."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "Todos esos comandos pueden mostrar el proceso usando el puerto.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q097",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En Samba, el comando testparm se utiliza para:",
        "code": null,
        "options": [
          "Mostrar los recursos compartidos activos.",
          "Probar la conectividad con el servidor.",
          "Validar la sintaxis del archivo smb.conf.",
          "Verificar las contraseñas de los usuarios."
        ],
        "answer": 2,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "testparm comprueba la configuración de Samba en busca de errores.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q098",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un administrador desea que un contenedor Docker se reinicie automáticamente si falla. ¿Qué opción debe usar al ejecutarlo?",
        "code": null,
        "options": [
          "--restart=on-failure",
          "--restart=always",
          "--auto-restart",
          "--respawn"
        ],
        "answer": 1,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "--restart=always reinicia el contenedor siempre, incluso al reiniciar el daemon (on-failure solo si falla por error).",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q099",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "En el protocolo NFSv3, ¿qué puerto utiliza el servidor nfsd por defecto?",
        "code": null,
        "options": [
          "2049",
          "111",
          "1110",
          "2048"
        ],
        "answer": 0,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "NFS utiliza el puerto 2049 para el servicio principal.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      },
      {
        "id": "so-q100",
        "sectionId": "so-p1-s5",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Un técnico recibe el error \"System error 1272 has occurred\" al intentar net use \\\\hostname desde Windows. ¿Cuál es la causa más probable?",
        "code": null,
        "options": [
          "El firewall de Windows bloquea el puerto 445.",
          "El recurso compartido no existe.",
          "El servidor Samba no está en ejecución.",
          "Las políticas de seguridad bloquean el acceso de invitado no autenticado."
        ],
        "answer": 3,
        "hint": "Relaciona el enunciado con los conceptos clave de DNS, BIND9 y Resolución.",
        "explanation": "El error 1272 específicamente indica bloqueo por políticas de acceso de invitado.",
        "tags": [
          "DNS, BIND9 y Resolución",
          "Opción múltiple"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "so-p1-f01",
        "sectionId": "so-p1-s1",
        "front": "Un administrador configura dos servidores Debian con DRBD para alta disponibilidad. Después de crear el recurso r0 y levantarlo, ambos servidores muestran role:Secondary y disk:Inconsistent. ¿Qué comando debe ejecutar en el nodo que será el primario para forzar la sincronización y comenzar la replicación?",
        "back": "El comando drbdadm primary --force r0 establece el rol primario en el nodo designado, iniciando la sincronización de datos.",
        "code": null,
        "tag": "DRBD y Alta Disponibilidad"
      },
      {
        "id": "so-p1-f02",
        "sectionId": "so-p1-s1",
        "front": "Un ingeniero revisa el estado de un contenedor Docker y nota que está detenido pero aún existe en el sistema. ¿Qué comando debe ejecutar para eliminarlo permanentemente?",
        "back": "**Respuesta:** docker rm <container>\n\ndocker rm elimina contenedores detenidos.",
        "code": null,
        "tag": "DRBD y Alta Disponibilidad"
      },
      {
        "id": "so-p1-f03",
        "sectionId": "so-p1-s2",
        "front": "Una empresa utiliza NFSv4 para compartir archivos. ¿Qué característica de seguridad adicional proporciona NFSv4 respecto a versiones anteriores?",
        "back": "**Respuesta:** Cifrado opcional mediante Kerberos.\n\nNFSv4 puede usar Kerberos para autenticación y cifrado.",
        "code": null,
        "tag": "NFS y Compartición Samba"
      },
      {
        "id": "so-p1-f04",
        "sectionId": "so-p1-s2",
        "front": "Un administrador desea que su servidor DHCP entregue direcciones IP solo a dispositivos con MAC autorizadas y a otros no. ¿Qué opción debe usar en la declaración subnet?",
        "back": "**Respuesta:** deny unknown-clients;\n\ndeny unknown-clients evita asignar IP a clientes no listados en declaraciones host.",
        "code": null,
        "tag": "NFS y Compartición Samba"
      },
      {
        "id": "so-p1-f05",
        "sectionId": "so-p1-s3",
        "front": "En Keepalived, la directiva authentication { auth_type PASS auth_pass 1111 } sirve para:",
        "back": "**Respuesta:** Autenticar los anuncios VRRP entre routers para evitar ataques.\n\nLa autenticación en VRRP previene que routers no autorizados participen en el grupo.",
        "code": null,
        "tag": "Keepalived, VRRP y Redes"
      },
      {
        "id": "so-p1-f06",
        "sectionId": "so-p1-s3",
        "front": "Un administrador desea verificar qué recursos SMB están disponibles en un servidor Windows con IP 192.168.66.231 desde Linux. ¿Qué comando debe usar?",
        "back": "**Respuesta:** smbclient -L \\\\192.168.66.231 -U%\n\nsmbclient -L lista los recursos compartidos.",
        "code": null,
        "tag": "Keepalived, VRRP y Redes"
      },
      {
        "id": "so-p1-f07",
        "sectionId": "so-p1-s4",
        "front": "Un administrador desea que el servicio Samba se inicie automáticamente al arrancar el sistema. ¿Qué comando debe ejecutar?",
        "back": "**Respuesta:** systemctl enable smbd\n\nsystemctl enable activa el inicio automático.",
        "code": null,
        "tag": "Docker, Contenedores y Servicios"
      },
      {
        "id": "so-p1-f08",
        "sectionId": "so-p1-s4",
        "front": "Un técnico modifica el archivo /etc/resolv.conf para agregar un servidor DNS. ¿Es necesario reiniciar algún servicio para que los cambios surtan efecto?",
        "back": "**Respuesta:** No, los cambios son inmediatos para nuevas consultas.\n\nLos cambios en /etc/resolv.conf afectan a las aplicaciones que abren el archivo; no requieren reinicio.",
        "code": null,
        "tag": "Docker, Contenedores y Servicios"
      },
      {
        "id": "so-p1-f09",
        "sectionId": "so-p1-s5",
        "front": "Un técnico necesita resolver un dominio externo desde su servidor DNS local. Si el servidor no tiene la respuesta en caché, ¿a qué servidores recurre inicialmente?",
        "back": "**Respuesta:** Servidores raíz (root hints).\n\nLos servidores raíz son el punto de partida para la resolución recursiva.",
        "code": null,
        "tag": "DNS, BIND9 y Resolución"
      },
      {
        "id": "so-p1-f10",
        "sectionId": "so-p1-s5",
        "front": "Un técnico desea que el servidor DHCP entregue siempre la misma IP a un cliente con MAC 01:23:45:67:89:10. ¿Qué declaración es correcta?",
        "back": "**Respuesta:** host pc01 { hardware ethernet 01:23:45:67:89:10; fixed-address 192.168.100.55; }\n\nLa sintaxis correcta es host con hardware ethernet y fixed-address.",
        "code": null,
        "tag": "DNS, BIND9 y Resolución"
      }
    ],
    "cheatsheet": [
      {
        "id": "so-c01",
        "title": "DRBD y Alta Disponibilidad",
        "category": "Alta Disponibilidad",
        "summary": "DRBD replica dispositivos de bloque en tiempo real entre nodos Primary y Secondary sobre red TCP/IP para failover automático.",
        "code": "drbdadm status r0\ndrbdadm primary --force r0\ndrbdadm secondary r0",
        "pitfall": "El parámetro `rate` controla el ancho de banda de sincronización; evitar split-brain coordinando roles con Keepalived/Pacemaker."
      },
      {
        "id": "so-c02",
        "title": "Docker: Volúmenes, Redes y Multi-stage",
        "category": "Contenedores",
        "summary": "Los contenedores son efímeros; usa `-v`/`--volume` para persistencia, `-d` para modo detached, `--rm` para autolimpieza y multi-stage builds para imágenes ligeras.",
        "code": "docker run -d -it --rm -v /host:/data nginx\ndocker logs <contenedor>",
        "pitfall": "Recuerda diferenciar `-v` (montaje de volumen) de `-p` (publicación de puertos) y `Dockerfile` como receta de capas."
      },
      {
        "id": "so-c03",
        "title": "BIND9 (DNS), Samba y NFS",
        "category": "Servicios de Red",
        "summary": "BIND9 usa `named.conf` / `named.conf.options` y zonas con registro SOA (`serial`), MX y PTR (`in-addr.arpa.`). Samba comparte con SMB y NFS con `/etc/exports` y `nfsd`.",
        "code": "named-checkconf\nsmbclient -L //servidor\nshowmount -e <ip-nfs>",
        "pitfall": "En el registro SOA, siempre incrementa el campo `serial` al editar una zona para que los servidores secundarios repliquen el cambio."
      }
    ]
  },
  {
    "id": "so-p2",
    "number": 2,
    "shortTitle": "Parte 2 · Completar",
    "title": "Sistemas Operativos — Segunda Parte (Completar)",
    "subtitle": "100 preguntas escritas de completar comandos, parámetros y conceptos",
    "sourceFile": "examen-so/js/data.js (preguntasPart2)",
    "color": "#1cb0f6",
    "colorDark": "#1899d6",
    "icon": "✍️",
    "sections": [
      {
        "id": "so-p2-s1",
        "title": "Completar: DRBD y Configuración",
        "description": "Parámetros de sincronización, fstab y directivas base"
      },
      {
        "id": "so-p2-s2",
        "title": "Completar: Docker, Samba y DHCP",
        "description": "Flags de volúmenes, logs, smbclient y routers"
      },
      {
        "id": "so-p2-s3",
        "title": "Completar: DNS y Roles DRBD",
        "description": "Registros MX, root hints, drbdadm e interfaces"
      },
      {
        "id": "so-p2-s4",
        "title": "Completar: NFS y Contenedores",
        "description": "Demonios nfsd, secciones Samba y opciones Docker"
      },
      {
        "id": "so-p2-s5",
        "title": "Completar: SOA, Dockerfile y VRRP",
        "description": "Campos serial, virtual_router_id y conectividad"
      }
    ],
    "questions": [
      {
        "id": "so-q101",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Durante una sincronización DRBD, el administrador nota que la transferencia de datos entre nodos es muy lenta. Para aumentar la velocidad de replicación sin modificar el hardware, debe ajustar el parámetro ________ dentro de la sección syncer en el archivo de configuración.",
        "code": null,
        "acceptedAnswers": [
          "rate"
        ],
        "wordBank": [
          "serial",
          "rate",
          "MX",
          "-v"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"ra...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `rate`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q102",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor con Keepalived no asume la IP virtual a pesar de tener configurado state MASTER. Al revisar los logs, se descubre que otro nodo con menor prioridad retiene la IP porque el parámetro ________ es más alto en ese equipo.",
        "code": null,
        "acceptedAnswers": [
          "priority"
        ],
        "wordBank": [
          "priority",
          "drbd.conf.bak",
          "NS",
          "EXPOSE"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"pr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `priority`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q103",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un desarrollador ejecuta un contenedor Docker que finaliza inmediatamente después de arrancar. Para mantenerlo en segundo plano sin bloquear la terminal, debe agregar la opción ________ al comando docker run.",
        "code": null,
        "acceptedAnswers": [
          "-d"
        ],
        "wordBank": [
          "smbd",
          "lo",
          "priority",
          "-d"
        ],
        "hint": "Término breve de Completar: DRBD y Configuración.",
        "explanation": "El término o directiva correcta para completar el enunciado es `-d`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q104",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Después de instalar bind9, el servicio no resuelve nombres externos. El administrador revisa y descubre que el archivo ________ no contiene las direcciones de los servidores raíz.",
        "code": null,
        "acceptedAnswers": [
          "named.conf",
          "named.conf.options"
        ],
        "wordBank": [
          "named.conf",
          "-it",
          "systemctl enable smbd",
          "hash"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"na...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `named.conf`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q105",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un cliente NFS se reinicia y pierde el montaje del directorio remoto. Para que el recurso se monte automáticamente en cada arranque, debe agregar una línea en el archivo ________.",
        "code": null,
        "acceptedAnswers": [
          "/etc/fstab"
        ],
        "wordBank": [
          "ifconfig",
          "systemctl restart networking",
          "-v",
          "/etc/fstab"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/fstab`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q106",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un técnico comparte una carpeta con Samba, pero los clientes Windows no ven el equipo en la red. Debe verificar que la directiva ________ en [global] coincida con el nombre del grupo de trabajo de los clientes.",
        "code": null,
        "acceptedAnswers": [
          "workgroup"
        ],
        "wordBank": [
          "virtual",
          "--overwrite-data-of-peer",
          "log file",
          "workgroup"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"wo...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `workgroup`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q107",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DHCP asigna direcciones IP a cualquier dispositivo que lo solicite, pero se requiere que solo las máquinas con MAC autorizadas reciban IP. El administrador debe usar declaraciones ________ dentro de la subred.",
        "code": null,
        "acceptedAnswers": [
          "host"
        ],
        "wordBank": [
          "virtual_router_id",
          "docker rmi",
          "host",
          "testparm"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"ho...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `host`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q108",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un contenedor Docker detenido aún aparece en la lista de docker ps -a. Para liberar espacio en disco, el comando a ejecutar es ________ seguido del ID o nombre del contenedor.",
        "code": null,
        "acceptedAnswers": [
          "docker rm"
        ],
        "wordBank": [
          "exportfs -r",
          "option routers",
          "virtual",
          "docker rm"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker rm`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q109",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En una configuración DRBD, dos nodos muestran disk:Inconsistent. Para iniciar la replicación desde cero y sobrescribir los datos del secundario, se debe ejecutar en el nodo primario el comando con la opción ________.",
        "code": null,
        "acceptedAnswers": [
          "--overwrite-data-of-peer"
        ],
        "wordBank": [
          "ENTRYPOINT",
          "serial",
          "--overwrite-data-of-peer",
          "66.168.192.in-addr.arpa"
        ],
        "hint": "Palabra clave de 24 caracteres (comienza con \"--...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `--overwrite-data-of-peer`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q110",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un administrador modifica el archivo de zona DNS y desea comprobar su sintaxis antes de recargar el servicio. El comando apropiado es ________ seguido del nombre de dominio y la ruta del archivo.",
        "code": null,
        "acceptedAnswers": [
          "named-checkzone"
        ],
        "wordBank": [
          "option routers",
          "named-checkzone",
          "/etc/fstab",
          "Never"
        ],
        "hint": "Palabra clave de 15 caracteres (comienza con \"na...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `named-checkzone`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q111",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Una aplicación en Linux no resuelve nombres de dominio, pero ping 8.8.8.8 funciona. El problema probablemente está en el archivo ________, que podría estar vacío o tener servidores incorrectos.",
        "code": null,
        "acceptedAnswers": [
          "/etc/resolv.conf"
        ],
        "wordBank": [
          "priority",
          "/etc/resolv.conf",
          "estática",
          "docker exec"
        ],
        "hint": "Palabra clave de 16 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/resolv.conf`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q112",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un Dockerfile debe incluir un archivo de configuración que se descargará desde una URL. La instrucción que permite copiar desde una URL y además descomprimir automáticamente archivos tar es ________.",
        "code": null,
        "acceptedAnswers": [
          "ADD"
        ],
        "wordBank": [
          "host",
          "mount",
          "ADD",
          "nmbd"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"AD...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `ADD`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q113",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Después de montar un recurso DRBD, el administrador desea verificar el estado de la replicación en tiempo real. El comando que muestra el rol, el estado del disco y la conexión con el peer es ________.",
        "code": null,
        "acceptedAnswers": [
          "drbdadm status",
          "drbdadm status r0"
        ],
        "wordBank": [
          "Never",
          "named-checkconf",
          "workgroup",
          "drbdadm status"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbdadm status`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q114",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor Samba permite el acceso a archivos pero no comparte impresoras. El servicio encargado únicamente del acceso a impresoras y archivos es ________, mientras que el otro demonio se encarga de la resolución NetBIOS.",
        "code": null,
        "acceptedAnswers": [
          "smbd"
        ],
        "wordBank": [
          "testparm",
          "smbd",
          "lo",
          "multistage build"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"sm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `smbd`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q115",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al reiniciar un servidor Debian, la configuración de red realizada con ifconfig se pierde. Para que la IP estática sea permanente, debe editarse el archivo ________.",
        "code": null,
        "acceptedAnswers": [
          "/etc/network/interfaces"
        ],
        "wordBank": [
          "/etc/network/interfaces",
          "Never",
          "drbdadm create-md",
          "ping"
        ],
        "hint": "Palabra clave de 23 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/network/interfaces`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q116",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En un Dockerfile, después de copiar los archivos de la aplicación, se debe establecer el directorio donde se ejecutarán los siguientes comandos. La instrucción que cambia el directorio de trabajo es ________.",
        "code": null,
        "acceptedAnswers": [
          "WORKDIR"
        ],
        "wordBank": [
          "WORKDIR",
          "priority",
          "/etc/default/isc-dhcp-server",
          "systemctl restart networking"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"WO...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `WORKDIR`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q117",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DNS recibe consultas inversas frecuentes. Para resolver direcciones IP a nombres de host, debe tener configurados registros de tipo ________.",
        "code": null,
        "acceptedAnswers": [
          "PTR"
        ],
        "wordBank": [
          "namespaces",
          "bridge",
          "priority",
          "PTR"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"PT...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `PTR`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q118",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un administrador NFS modifica el archivo de exportaciones y desea aplicar los cambios sin reiniciar el servicio. El comando que relee el archivo y actualiza las exportaciones es ________.",
        "code": null,
        "acceptedAnswers": [
          "exportfs -r"
        ],
        "wordBank": [
          "exportfs -r",
          "rpc.mountd",
          "-d",
          "CNAME"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"ex...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `exportfs -r`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q119",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Keepalived está funcionando, pero después de cambiar la configuración, los cambios no se aplican. Para recargar la configuración sin interrumpir el servicio, se debe ejecutar ________.",
        "code": null,
        "acceptedAnswers": [
          "systemctl reload keepalived"
        ],
        "wordBank": [
          "systemctl reload keepalived",
          "drbd.conf.bak",
          "/etc/nsswitch.conf",
          "named.conf"
        ],
        "hint": "Palabra clave de 27 caracteres (comienza con \"sy...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `systemctl reload keepalived`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q120",
        "sectionId": "so-p2-s1",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un usuario existe en el sistema Linux pero no puede acceder a un recurso compartido por Samba. El administrador debe agregar el usuario a la base de datos de Samba con el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "smbpasswd -a"
        ],
        "wordBank": [
          "C",
          "-v",
          "smbpasswd -a",
          "host"
        ],
        "hint": "Palabra clave de 12 caracteres (comienza con \"sm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `smbpasswd -a`.",
        "tags": [
          "Completar: DRBD y Configuración",
          "Completar"
        ]
      },
      {
        "id": "so-q121",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un desarrollador necesita que un contenedor Docker tenga acceso persistente a una carpeta del host. En tiempo de ejecución, la opción que logra esto es ________, seguida de la ruta del host y la del contenedor.",
        "code": null,
        "acceptedAnswers": [
          "-v",
          "--volume"
        ],
        "wordBank": [
          "sincronizado",
          "-v",
          "smbd",
          "/etc/fstab"
        ],
        "hint": "Término breve de Completar: Docker, Samba y DHCP.",
        "explanation": "El término o directiva correcta para completar el enunciado es `-v`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q122",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En DRBD, si se requiere la máxima seguridad para garantizar que los datos estén en ambos nodos antes de confirmar una escritura, se debe usar el protocolo ________.",
        "code": null,
        "acceptedAnswers": [
          "C"
        ],
        "wordBank": [
          "/etc/resolv.conf",
          "root hints",
          "systemctl restart networking",
          "C"
        ],
        "hint": "Término breve de Completar: Docker, Samba y DHCP.",
        "explanation": "El término o directiva correcta para completar el enunciado es `C`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q123",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un cliente recibe una dirección IP por DHCP, pero no tiene acceso a Internet. El administrador del servidor DHCP olvidó configurar la opción ________ que entrega la puerta de enlace.",
        "code": null,
        "acceptedAnswers": [
          "option routers"
        ],
        "wordBank": [
          "smbpasswd -a",
          "-d",
          "testparm",
          "option routers"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"op...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `option routers`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q124",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un contenedor Docker ejecuta una aplicación web, pero no se ve ningún mensaje en la terminal porque se inició en segundo plano. Para ver la salida estándar y de error, se usa el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "docker logs"
        ],
        "wordBank": [
          "drbdadm adjust",
          "systemctl reload keepalived",
          "docker logs",
          "hash"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker logs`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q125",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Antes de reiniciar bind9, el administrador ejecuta una herramienta para detectar errores de sintaxis en todos los archivos de configuración. Dicha herramienta es ________.",
        "code": null,
        "acceptedAnswers": [
          "named-checkconf"
        ],
        "wordBank": [
          "66.168.192.in-addr.arpa",
          "hash",
          "named-checkconf",
          "Docker Hub"
        ],
        "hint": "Palabra clave de 15 caracteres (comienza con \"na...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `named-checkconf`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q126",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En un clúster de Keepalived, un servidor con state BACKUP y prioridad 120 nunca se convierte en maestro porque otro tiene prioridad 150. Para que este servidor sea el preferido, se debe aumentar el valor de ________.",
        "code": null,
        "acceptedAnswers": [
          "priority"
        ],
        "wordBank": [
          "docker inspect",
          "nslookup",
          "lo",
          "priority"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"pr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `priority`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q127",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un usuario inicia sesión en un servidor Samba y automáticamente tiene acceso a su directorio home sin una declaración explícita. Esto ocurre gracias a la sección especial llamada ________.",
        "code": null,
        "acceptedAnswers": [
          "[homes]"
        ],
        "wordBank": [
          "/etc/default/isc-dhcp-server",
          "[homes]",
          "multistage build",
          "/etc/nsswitch.conf"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"[h...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `[homes]`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q128",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Al cambiar el nombre de un servidor, se edita /etc/hostname y también se actualiza el archivo ________ para que la resolución local funcione correctamente.",
        "code": null,
        "acceptedAnswers": [
          "/etc/hosts"
        ],
        "wordBank": [
          "lo",
          "/etc/hosts",
          "rate",
          "systemctl restart networking"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/hosts`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q129",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Desde Linux, un técnico quiere enumerar todos los recursos compartidos por un servidor Windows con IP 192.168.1.10 sin autenticarse. El comando apropiado es ________ \\\\192.168.1.10 -U%.",
        "code": null,
        "acceptedAnswers": [
          "smbclient -L"
        ],
        "wordBank": [
          "option routers",
          "WORKDIR",
          "smbclient -L",
          "RUN"
        ],
        "hint": "Palabra clave de 12 caracteres (comienza con \"sm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `smbclient -L`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q130",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Una empresa quiere distribuir sus imágenes Docker internamente sin usar Internet. Para ello, debe instalar un registro privado, siendo el servicio público más conocido ________.",
        "code": null,
        "acceptedAnswers": [
          "Docker Hub"
        ],
        "wordBank": [
          "net use",
          "ifconfig",
          "log file",
          "Docker Hub"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"Do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `Docker Hub`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q131",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Dos nodos DRBD no logran autenticarse correctamente. El administrador verifica que ambos tengan el mismo valor en la directiva ________ dentro de la sección net.",
        "code": null,
        "acceptedAnswers": [
          "shared-secret"
        ],
        "wordBank": [
          "C",
          "shared-secret",
          "docker rmi",
          "/etc/network/interfaces"
        ],
        "hint": "Palabra clave de 13 caracteres (comienza con \"sh...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `shared-secret`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q132",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DNS debe responder por el dominio ejemplo.com. La declaración de la zona se agrega típicamente en el archivo ________ de bind9.",
        "code": null,
        "acceptedAnswers": [
          "named.conf.default-zones"
        ],
        "wordBank": [
          "MX",
          "ifconfig -a",
          "estática",
          "named.conf.default-zones"
        ],
        "hint": "Palabra clave de 24 caracteres (comienza con \"na...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `named.conf.default-zones`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q133",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un cliente NFS experimentó corrupción de datos porque las escrituras se confirmaron antes de llegar al disco. Para evitarlo, se debe usar la opción de montaje ________.",
        "code": null,
        "acceptedAnswers": [
          "sync"
        ],
        "wordBank": [
          "option routers",
          "sync",
          "host",
          "ifconfig -a"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"sy...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `sync`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q134",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para que el servicio Samba se inicie automáticamente después de un reinicio del sistema, se debe ejecutar ________.",
        "code": null,
        "acceptedAnswers": [
          "systemctl enable smbd"
        ],
        "wordBank": [
          "--overwrite-data-of-peer",
          "/etc/default/isc-dhcp-server",
          "systemctl enable smbd",
          "rw"
        ],
        "hint": "Palabra clave de 21 caracteres (comienza con \"sy...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `systemctl enable smbd`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q135",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En un Dockerfile, la instrucción que ejecuta comandos durante la construcción de la imagen (como instalar paquetes) es ________.",
        "code": null,
        "acceptedAnswers": [
          "RUN"
        ],
        "wordBank": [
          "systemctl reload keepalived",
          "RUN",
          "/etc/drbd.conf",
          "MX"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"RU...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `RUN`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q136",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DHCP no asigna direcciones porque la interfaz de red no está escuchando. En Debian, la interfaz se define en el archivo ________.",
        "code": null,
        "acceptedAnswers": [
          "/etc/default/isc-dhcp-server"
        ],
        "wordBank": [
          "NS",
          "ENTRYPOINT",
          "Docker Hub",
          "/etc/default/isc-dhcp-server"
        ],
        "hint": "Palabra clave de 28 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/default/isc-dhcp-server`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q137",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Antes de usar un dispositivo de bloque con DRBD, es necesario inicializar los metadatos con el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "drbdadm create-md"
        ],
        "wordBank": [
          "smbclient",
          "virtual",
          "drbdadm create-md",
          "estática"
        ],
        "hint": "Palabra clave de 17 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbdadm create-md`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q138",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un cliente no puede montar un recurso NFS porque el servidor no responde. El demonio que maneja las solicitudes de montaje es ________.",
        "code": null,
        "acceptedAnswers": [
          "rpc.mountd"
        ],
        "wordBank": [
          "MX",
          "WORKDIR",
          "ADD",
          "rpc.mountd"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"rp...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `rpc.mountd`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q139",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Samba, si se desea denegar completamente el acceso de usuarios invitados, se debe configurar map to guest = ________.",
        "code": null,
        "acceptedAnswers": [
          "Never"
        ],
        "wordBank": [
          "Dockerfile",
          "-v",
          "testparm",
          "Never"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"Ne...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `Never`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q140",
        "sectionId": "so-p2-s2",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para crear una imagen Docker a partir de un Dockerfile y etiquetarla como mi-app:1.0, se ejecuta ________ -t mi-app:1.0 .",
        "code": null,
        "acceptedAnswers": [
          "docker build"
        ],
        "wordBank": [
          "docker logs",
          "/etc/nsswitch.conf",
          "docker build",
          "docker inspect"
        ],
        "hint": "Palabra clave de 12 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker build`.",
        "tags": [
          "Completar: Docker, Samba y DHCP",
          "Completar"
        ]
      },
      {
        "id": "so-q141",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un dominio no recibe correos electrónicos porque el registro DNS que indica el servidor de correo (________) no está configurado.",
        "code": null,
        "acceptedAnswers": [
          "MX"
        ],
        "wordBank": [
          "/etc/hosts",
          "drbdadm status",
          "-it",
          "MX"
        ],
        "hint": "Término breve de Completar: DNS y Roles DRBD.",
        "explanation": "El término o directiva correcta para completar el enunciado es `MX`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q142",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En DRBD, después de desmontar el sistema de archivos, el nodo primario puede cambiar a secundario con el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "drbdadm secondary"
        ],
        "wordBank": [
          "systemctl reload keepalived",
          "drbdadm secondary",
          "jib",
          "docker exec"
        ],
        "hint": "Palabra clave de 17 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbdadm secondary`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q143",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La interfaz de red que permite a un equipo comunicarse consigo mismo sin usar hardware físico es ________.",
        "code": null,
        "acceptedAnswers": [
          "lo"
        ],
        "wordBank": [
          "drbdadm up",
          "lo",
          "docker build",
          "PASS"
        ],
        "hint": "Término breve de Completar: DNS y Roles DRBD.",
        "explanation": "El término o directiva correcta para completar el enunciado es `lo`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q144",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para obtener una terminal interactiva dentro de un contenedor Docker en ejecución, se usa la combinación de opciones ________.",
        "code": null,
        "acceptedAnswers": [
          "-it"
        ],
        "wordBank": [
          "drbdadm secondary",
          "testparm",
          "rate",
          "-it"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"-i...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `-it`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q145",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DNS no puede resolver nombres fuera de su zona porque le faltan los ________ (archivo que contiene las direcciones de los servidores raíz).",
        "code": null,
        "acceptedAnswers": [
          "root hints"
        ],
        "wordBank": [
          "EXPOSE",
          "systemctl reload keepalived",
          "root hints",
          "named-checkconf"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"ro...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `root hints`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q146",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Keepalived asigna una dirección ________ que flota entre los nodos del clúster.",
        "code": null,
        "acceptedAnswers": [
          "virtual"
        ],
        "wordBank": [
          "virtual",
          "--rm",
          "forwarders",
          "[printers]"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"vi...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `virtual`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q147",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Después de agregar una nueva carpeta compartida en /etc/exports, el administrador ejecuta ________ para activar el cambio sin reiniciar NFS.",
        "code": null,
        "acceptedAnswers": [
          "exportfs -r"
        ],
        "wordBank": [
          "root hints",
          "exportfs -r",
          "advert_int",
          "--overwrite-data-of-peer"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"ex...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `exportfs -r`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q148",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para depurar conexiones activas en un servidor Samba, el administrador usa el comando ________ que muestra los usuarios conectados y los recursos abiertos.",
        "code": null,
        "acceptedAnswers": [
          "smbstatus"
        ],
        "wordBank": [
          "smbstatus",
          "MX",
          "-v",
          "docker build"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"sm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `smbstatus`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q149",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En un Dockerfile, la instrucción ________ documenta qué puerto usa la aplicación, pero no lo publica en el host.",
        "code": null,
        "acceptedAnswers": [
          "EXPOSE"
        ],
        "wordBank": [
          "serial",
          "docker build",
          "systemctl reload keepalived",
          "EXPOSE"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"EX...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `EXPOSE`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q150",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Windows, si se desea consultar un registro DNS específico utilizando un servidor DNS con IP 10.0.0.1, se ejecuta ________ nombre.dominio 10.0.0.1.",
        "code": null,
        "acceptedAnswers": [
          "nslookup"
        ],
        "wordBank": [
          "/etc/drbd.conf",
          "multistage build",
          "-e",
          "nslookup"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"ns...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `nslookup`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q151",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El archivo de configuración global de DRBD suele ser ________, aunque puede incluir otros archivos.",
        "code": null,
        "acceptedAnswers": [
          "/etc/drbd.conf"
        ],
        "wordBank": [
          "secundario",
          "sync",
          "/etc/drbd.conf",
          "smbclient"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/drbd.conf`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q152",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Un servidor DHCP entrega el sufijo de búsqueda DNS mediante la opción ________.",
        "code": null,
        "acceptedAnswers": [
          "option domain-name"
        ],
        "wordBank": [
          "exportfs -r",
          "[homes]",
          "option domain-name",
          "host"
        ],
        "hint": "Palabra clave de 18 caracteres (comienza con \"op...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `option domain-name`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q153",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para conectarse interactivamente a un recurso compartido SMB desde Linux, se usa el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "smbclient"
        ],
        "wordBank": [
          "RUN",
          "rate",
          "virtual_router_id",
          "smbclient"
        ],
        "hint": "Palabra clave de 9 caracteres (comienza con \"sm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `smbclient`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q154",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Cada instrucción en un Dockerfile genera una nueva ________, lo que permite reutilizar pasos anteriores durante reconstrucciones.",
        "code": null,
        "acceptedAnswers": [
          "capa",
          "layer"
        ],
        "wordBank": [
          "lo",
          "capa",
          "serial",
          "/etc/drbd.conf"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"ca...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `capa`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q155",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para delegar la autoridad de un subdominio a otro servidor, se utilizan registros ________ en la zona padre.",
        "code": null,
        "acceptedAnswers": [
          "NS"
        ],
        "wordBank": [
          "workgroup",
          "NS",
          "C",
          "ifconfig"
        ],
        "hint": "Término breve de Completar: DNS y Roles DRBD.",
        "explanation": "El término o directiva correcta para completar el enunciado es `NS`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q156",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Debian, la línea iface eth0 inet static configura la interfaz con una IP ________.",
        "code": null,
        "acceptedAnswers": [
          "estática",
          "static"
        ],
        "wordBank": [
          "estática",
          "option domain-name",
          "/etc/network/interfaces",
          "RUN"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"es...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `estática`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q157",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para ver todas las interfaces de red, incluso aquellas que están administrativamente inactivas, se usa el comando ________.",
        "code": null,
        "acceptedAnswers": [
          "ifconfig -a"
        ],
        "wordBank": [
          "systemctl reload keepalived",
          "-d",
          "smbstatus",
          "ifconfig -a"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"if...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `ifconfig -a`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q158",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El protocolo de DRBD que confirma la escritura solo cuando ambos discos la han recibido se denomina protocolo ________.",
        "code": null,
        "acceptedAnswers": [
          "C"
        ],
        "wordBank": [
          "drbdadm create-md",
          "PTR",
          "lo",
          "C"
        ],
        "hint": "Término breve de Completar: DNS y Roles DRBD.",
        "explanation": "El término o directiva correcta para completar el enunciado es `C`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q159",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El archivo que define si se consulta primero /etc/hosts o el servidor DNS se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "/etc/nsswitch.conf"
        ],
        "wordBank": [
          "option routers",
          "named-checkconf",
          "/etc/drbd.conf",
          "/etc/nsswitch.conf"
        ],
        "hint": "Palabra clave de 18 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/nsswitch.conf`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q160",
        "sectionId": "so-p2-s3",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para eliminar una imagen Docker que ya no se utiliza, el comando es ________.",
        "code": null,
        "acceptedAnswers": [
          "docker rmi"
        ],
        "wordBank": [
          "docker rmi",
          "docker build",
          "priority",
          "[homes]"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker rmi`.",
        "tags": [
          "Completar: DNS y Roles DRBD",
          "Completar"
        ]
      },
      {
        "id": "so-q161",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El proceso en el servidor NFS que atiende las solicitudes de archivos es ________.",
        "code": null,
        "acceptedAnswers": [
          "nfsd"
        ],
        "wordBank": [
          "nfsd",
          "bridge",
          "[homes]",
          "[printers]"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"nf...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `nfsd`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q162",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Samba, la sección que comparte automáticamente las impresoras configuradas localmente se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "[printers]"
        ],
        "wordBank": [
          "smbclient -L",
          "net use",
          "mount",
          "[printers]"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"[p...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `[printers]`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q163",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para que un contenedor Docker se elimine automáticamente cuando termine su ejecución, se agrega la opción ________.",
        "code": null,
        "acceptedAnswers": [
          "--rm"
        ],
        "wordBank": [
          "--rm",
          "secundario",
          "sincronizado",
          "WORKDIR"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"--...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `--rm`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q164",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En bind9, una zona declarada con type master; indica que el servidor es ________ para esa zona.",
        "code": null,
        "acceptedAnswers": [
          "primario",
          "master"
        ],
        "wordBank": [
          "--rm",
          "ifconfig",
          "sincronizado",
          "primario"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"pr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `primario`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q165",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El comando ________ permite asignar temporalmente una IP a una interfaz, pero los cambios se pierden al reiniciar.",
        "code": null,
        "acceptedAnswers": [
          "ifconfig"
        ],
        "wordBank": [
          "systemctl enable smbd",
          "rpc.mountd",
          "named-checkconf",
          "ifconfig"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"if...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `ifconfig`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q166",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Cuando DRBD muestra disk:Inconsistent, significa que el disco local no está ________ con su par.",
        "code": null,
        "acceptedAnswers": [
          "sincronizado",
          "sincronizada"
        ],
        "wordBank": [
          "option domain-name",
          "ENTRYPOINT",
          "advert_int",
          "sincronizado"
        ],
        "hint": "Palabra clave de 12 caracteres (comienza con \"si...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `sincronizado`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q167",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para pasar una variable de entorno a un contenedor Docker, se usa la opción ________ seguida de VAR=valor.",
        "code": null,
        "acceptedAnswers": [
          "-e"
        ],
        "wordBank": [
          "MX",
          "-e",
          "CNAME",
          "ping"
        ],
        "hint": "Término breve de Completar: NFS y Contenedores.",
        "explanation": "El término o directiva correcta para completar el enunciado es `-e`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q168",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En NFS, la opción no_subtree_check mejora el ________ a costa de una ligera reducción en seguridad.",
        "code": null,
        "acceptedAnswers": [
          "rendimiento"
        ],
        "wordBank": [
          "--name",
          "rendimiento",
          "-e",
          "rw"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"re...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `rendimiento`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q169",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Antes de reiniciar Samba, el administrador ejecuta ________ para verificar que no haya errores de sintaxis en smb.conf.",
        "code": null,
        "acceptedAnswers": [
          "testparm"
        ],
        "wordBank": [
          "smbstatus",
          "secundario",
          "testparm",
          "rendimiento"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"te...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `testparm`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q170",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La técnica de construcción de imágenes Docker que utiliza múltiples fases para reducir el tamaño final se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "multistage build",
          "multi-stage build"
        ],
        "wordBank": [
          "multistage build",
          "root hints",
          "virtual",
          "option routers"
        ],
        "hint": "Palabra clave de 16 caracteres (comienza con \"mu...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `multistage build`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q171",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El registro DNS que permite crear un alias para un nombre de host es ________.",
        "code": null,
        "acceptedAnswers": [
          "CNAME"
        ],
        "wordBank": [
          "CNAME",
          "exportfs -r",
          "--name",
          "Never"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"CN...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `CNAME`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q172",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Después de modificar la configuración de red en /etc/network/interfaces, se debe reiniciar el servicio con ________.",
        "code": null,
        "acceptedAnswers": [
          "systemctl restart networking"
        ],
        "wordBank": [
          "priority",
          "drbdadm create-md",
          "docker logs",
          "systemctl restart networking"
        ],
        "hint": "Palabra clave de 28 caracteres (comienza con \"sy...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `systemctl restart networking`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q173",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Keepalived, el método de autenticación más simple entre nodos es mediante una contraseña común con auth_type ________.",
        "code": null,
        "acceptedAnswers": [
          "PASS"
        ],
        "wordBank": [
          "capa",
          "PASS",
          "-e",
          "smbclient -L"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"PA...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `PASS`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q174",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Si un contenedor Docker ya está corriendo y se necesita ejecutar un comando adicional dentro de él (por ejemplo, una shell), se usa ________.",
        "code": null,
        "acceptedAnswers": [
          "docker exec"
        ],
        "wordBank": [
          "testparm",
          "docker exec",
          "66.168.192.in-addr.arpa",
          "/etc/drbd.conf"
        ],
        "hint": "Palabra clave de 11 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker exec`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q175",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En DRBD, la directiva cram-hmac-alg sha1 define el algoritmo de ________ para la autenticación.",
        "code": null,
        "acceptedAnswers": [
          "hash"
        ],
        "wordBank": [
          "-d",
          "forwarders",
          "hash",
          "serial"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"ha...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `hash`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q176",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Debian, la interfaz de red que usará el servidor DHCP se define en el archivo ________.",
        "code": null,
        "acceptedAnswers": [
          "/etc/default/isc-dhcp-server"
        ],
        "wordBank": [
          "priority",
          "WORKDIR",
          "root hints",
          "/etc/default/isc-dhcp-server"
        ],
        "hint": "Palabra clave de 28 caracteres (comienza con \"/e...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `/etc/default/isc-dhcp-server`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q177",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El complemento de Maven que permite empaquetar aplicaciones Java como imágenes Docker sin necesidad de Dockerfile se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "jib"
        ],
        "wordBank": [
          "jib",
          "testparm",
          "C",
          "bridge"
        ],
        "hint": "Palabra clave de 3 caracteres (comienza con \"ji...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `jib`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q178",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El demonio de Samba encargado del anuncio NetBIOS y la resolución de nombres en la red local es ________.",
        "code": null,
        "acceptedAnswers": [
          "nmbd"
        ],
        "wordBank": [
          "ADD",
          "nmbd",
          "smbclient",
          "docker rmi"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"nm...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `nmbd`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q179",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El comando ________ se usa para montar manualmente un recurso NFS remoto en un directorio local.",
        "code": null,
        "acceptedAnswers": [
          "mount"
        ],
        "wordBank": [
          "-e",
          "mount",
          "estática",
          "priority"
        ],
        "hint": "Palabra clave de 5 caracteres (comienza con \"mo...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `mount`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q180",
        "sectionId": "so-p2-s4",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para activar un recurso DRBD después de crear los metadatos, se ejecuta ________.",
        "code": null,
        "acceptedAnswers": [
          "drbdadm up"
        ],
        "wordBank": [
          "drbdadm up",
          "Never",
          "lo",
          "testparm"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbdadm up`.",
        "tags": [
          "Completar: NFS y Contenedores",
          "Completar"
        ]
      },
      {
        "id": "so-q181",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En el registro SOA, el campo ________ se incrementa cada vez que se modifica la zona para que los secundarios detecten el cambio.",
        "code": null,
        "acceptedAnswers": [
          "serial"
        ],
        "wordBank": [
          "bridge",
          "rate",
          "secundario",
          "serial"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"se...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `serial`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q182",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Windows, el comando para conectar una unidad de red a un recurso SMB es ________.",
        "code": null,
        "acceptedAnswers": [
          "net use"
        ],
        "wordBank": [
          "66.168.192.in-addr.arpa",
          "systemctl reload keepalived",
          "forwarders",
          "net use"
        ],
        "hint": "Palabra clave de 7 caracteres (comienza con \"ne...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `net use`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q183",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El archivo por defecto que contiene las instrucciones para construir una imagen Docker se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "Dockerfile"
        ],
        "wordBank": [
          "/etc/default/isc-dhcp-server",
          "Dockerfile",
          "/etc/resolv.conf",
          "C"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"Do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `Dockerfile`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q184",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Todos los nodos que participan en un mismo grupo VRRP deben tener el mismo valor en ________.",
        "code": null,
        "acceptedAnswers": [
          "virtual_router_id"
        ],
        "wordBank": [
          "C",
          "drbdadm secondary",
          "exportfs -r",
          "virtual_router_id"
        ],
        "hint": "Palabra clave de 17 caracteres (comienza con \"vi...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `virtual_router_id`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q185",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La herramienta de diagnóstico que envía paquetes ICMP y mide el tiempo de ida y vuelta se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "ping"
        ],
        "wordBank": [
          "ping",
          "nfsd",
          "mount",
          "systemctl reload keepalived"
        ],
        "hint": "Palabra clave de 4 caracteres (comienza con \"pi...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `ping`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q186",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Antes de modificar la configuración de DRBD, es recomendable crear una copia de seguridad con el nombre ________.",
        "code": null,
        "acceptedAnswers": [
          "drbd.conf.bak"
        ],
        "wordBank": [
          "sync",
          "smbclient -L",
          "serial",
          "drbd.conf.bak"
        ],
        "hint": "Palabra clave de 13 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbd.conf.bak`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q187",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La opción ________ en docker run asigna un nombre legible al contenedor.",
        "code": null,
        "acceptedAnswers": [
          "--name"
        ],
        "wordBank": [
          "ENTRYPOINT",
          "--name",
          "PTR",
          "docker logs"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"--...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `--name`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q188",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para la red 192.168.66.0/24, el nombre de la zona de resolución inversa es ________.",
        "code": null,
        "acceptedAnswers": [
          "66.168.192.in-addr.arpa",
          "66.168.192.in-addr.arpa."
        ],
        "wordBank": [
          "Dockerfile",
          "66.168.192.in-addr.arpa",
          "drbdadm status",
          "primario"
        ],
        "hint": "Palabra clave de 23 caracteres (comienza con \"66...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `66.168.192.in-addr.arpa`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q189",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para que Samba sincronice automáticamente la contraseña con el sistema Linux, se debe habilitar unix password sync y definir el programa de contraseña con ________.",
        "code": null,
        "acceptedAnswers": [
          "passwd program"
        ],
        "wordBank": [
          "nslookup",
          "mount",
          "shared-secret",
          "passwd program"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"pa...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `passwd program`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q190",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El modo de red de Docker que aísla contenedores entre sí pero permite comunicación con el host a través de un bridge se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "bridge"
        ],
        "wordBank": [
          "bridge",
          "-e",
          "docker logs",
          "rate"
        ],
        "hint": "Palabra clave de 6 caracteres (comienza con \"br...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `bridge`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q191",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Después de cambiar la configuración de DRBD, se puede aplicar sin reiniciar el servicio con ________.",
        "code": null,
        "acceptedAnswers": [
          "drbdadm adjust"
        ],
        "wordBank": [
          "serial",
          "-v",
          "CNAME",
          "drbdadm adjust"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"dr...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `drbdadm adjust`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q192",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En bind9, los servidores DNS a los que se reenviarán consultas recursivas se definen en el bloque ________ dentro de named.conf.options.",
        "code": null,
        "acceptedAnswers": [
          "forwarders"
        ],
        "wordBank": [
          "/etc/network/interfaces",
          "drbdadm secondary",
          "exportfs -r",
          "forwarders"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"fo...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `forwarders`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q193",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La opción de exportación NFS que permite tanto lectura como escritura es ________.",
        "code": null,
        "acceptedAnswers": [
          "rw",
          "read-write"
        ],
        "wordBank": [
          "hash",
          "rw",
          "Dockerfile",
          "virtual"
        ],
        "hint": "Término breve de Completar: SOA, Dockerfile y VRRP.",
        "explanation": "El término o directiva correcta para completar el enunciado es `rw`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q194",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para obtener información detallada de una imagen Docker (capas, variables de entorno, etc.), se usa ________.",
        "code": null,
        "acceptedAnswers": [
          "docker inspect"
        ],
        "wordBank": [
          "advert_int",
          "Dockerfile",
          "--name",
          "docker inspect"
        ],
        "hint": "Palabra clave de 14 caracteres (comienza con \"do...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `docker inspect`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q195",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Cuando DRBD muestra peer role:Secondary, significa que el nodo remoto está en estado ________.",
        "code": null,
        "acceptedAnswers": [
          "secundario",
          "secondary"
        ],
        "wordBank": [
          "drbdadm adjust",
          "secundario",
          "exportfs -r",
          "docker rmi"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"se...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `secundario`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q196",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Docker utiliza ________ y cgroups para proporcionar aislamiento de procesos y limitación de recursos.",
        "code": null,
        "acceptedAnswers": [
          "namespaces"
        ],
        "wordBank": [
          "namespaces",
          "primario",
          "hash",
          "RUN"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"na...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `namespaces`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q197",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "El parámetro de Keepalived que define cada cuántos segundos se envían anuncios VRRP es ________.",
        "code": null,
        "acceptedAnswers": [
          "advert_int"
        ],
        "wordBank": [
          "-it",
          "[printers]",
          "rate",
          "advert_int"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"ad...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `advert_int`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q198",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "Para comprobar si el servicio bind9 está en ejecución, se usa ________.",
        "code": null,
        "acceptedAnswers": [
          "systemctl status bind9"
        ],
        "wordBank": [
          "named-checkconf",
          "exportfs -r",
          "drbdadm adjust",
          "systemctl status bind9"
        ],
        "hint": "Palabra clave de 22 caracteres (comienza con \"sy...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `systemctl status bind9`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q199",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "La instrucción ________ en un Dockerfile no puede ser sobrescrita fácilmente por el comando docker run, a diferencia de CMD.",
        "code": null,
        "acceptedAnswers": [
          "ENTRYPOINT"
        ],
        "wordBank": [
          "ENTRYPOINT",
          "virtual",
          "docker build",
          "jib"
        ],
        "hint": "Palabra clave de 10 caracteres (comienza con \"EN...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `ENTRYPOINT`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      },
      {
        "id": "so-q200",
        "sectionId": "so-p2-s5",
        "type": "fill",
        "subtype": "theory",
        "difficulty": "medium",
        "prompt": "En Samba, la directiva que define la ruta del archivo de registro se llama ________.",
        "code": null,
        "acceptedAnswers": [
          "log file"
        ],
        "wordBank": [
          "log file",
          "sync",
          "rpc.mountd",
          "/etc/default/isc-dhcp-server"
        ],
        "hint": "Palabra clave de 8 caracteres (comienza con \"lo...\").",
        "explanation": "El término o directiva correcta para completar el enunciado es `log file`.",
        "tags": [
          "Completar: SOA, Dockerfile y VRRP",
          "Completar"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "so-p2-f01",
        "sectionId": "so-p2-s1",
        "front": "Durante una sincronización DRBD, el administrador nota que la transferencia de datos entre nodos es muy lenta. Para aumentar la velocidad de replicación sin modificar el hardware, debe ajustar el parámetro ________ dentro de la sección syncer en el archivo de configuración.",
        "back": "El término o directiva correcta para completar el enunciado es `rate`.",
        "code": null,
        "tag": "Completar: DRBD y Configuración"
      },
      {
        "id": "so-p2-f02",
        "sectionId": "so-p2-s1",
        "front": "Una aplicación en Linux no resuelve nombres de dominio, pero ping 8.8.8.8 funciona. El problema probablemente está en el archivo ________, que podría estar vacío o tener servidores incorrectos.",
        "back": "El término o directiva correcta para completar el enunciado es `/etc/resolv.conf`.",
        "code": null,
        "tag": "Completar: DRBD y Configuración"
      },
      {
        "id": "so-p2-f03",
        "sectionId": "so-p2-s2",
        "front": "Un desarrollador necesita que un contenedor Docker tenga acceso persistente a una carpeta del host. En tiempo de ejecución, la opción que logra esto es ________, seguida de la ruta del host y la del contenedor.",
        "back": "El término o directiva correcta para completar el enunciado es `-v`.",
        "code": null,
        "tag": "Completar: Docker, Samba y DHCP"
      },
      {
        "id": "so-p2-f04",
        "sectionId": "so-p2-s2",
        "front": "Dos nodos DRBD no logran autenticarse correctamente. El administrador verifica que ambos tengan el mismo valor en la directiva ________ dentro de la sección net.",
        "back": "El término o directiva correcta para completar el enunciado es `shared-secret`.",
        "code": null,
        "tag": "Completar: Docker, Samba y DHCP"
      },
      {
        "id": "so-p2-f05",
        "sectionId": "so-p2-s3",
        "front": "Un dominio no recibe correos electrónicos porque el registro DNS que indica el servidor de correo (________) no está configurado.",
        "back": "El término o directiva correcta para completar el enunciado es `MX`.",
        "code": null,
        "tag": "Completar: DNS y Roles DRBD"
      },
      {
        "id": "so-p2-f06",
        "sectionId": "so-p2-s3",
        "front": "El archivo de configuración global de DRBD suele ser ________, aunque puede incluir otros archivos.",
        "back": "El término o directiva correcta para completar el enunciado es `/etc/drbd.conf`.",
        "code": null,
        "tag": "Completar: DNS y Roles DRBD"
      },
      {
        "id": "so-p2-f07",
        "sectionId": "so-p2-s4",
        "front": "El proceso en el servidor NFS que atiende las solicitudes de archivos es ________.",
        "back": "El término o directiva correcta para completar el enunciado es `nfsd`.",
        "code": null,
        "tag": "Completar: NFS y Contenedores"
      },
      {
        "id": "so-p2-f08",
        "sectionId": "so-p2-s4",
        "front": "El registro DNS que permite crear un alias para un nombre de host es ________.",
        "back": "El término o directiva correcta para completar el enunciado es `CNAME`.",
        "code": null,
        "tag": "Completar: NFS y Contenedores"
      },
      {
        "id": "so-p2-f09",
        "sectionId": "so-p2-s5",
        "front": "En el registro SOA, el campo ________ se incrementa cada vez que se modifica la zona para que los secundarios detecten el cambio.",
        "back": "El término o directiva correcta para completar el enunciado es `serial`.",
        "code": null,
        "tag": "Completar: SOA, Dockerfile y VRRP"
      },
      {
        "id": "so-p2-f10",
        "sectionId": "so-p2-s5",
        "front": "Después de cambiar la configuración de DRBD, se puede aplicar sin reiniciar el servicio con ________.",
        "back": "El término o directiva correcta para completar el enunciado es `drbdadm adjust`.",
        "code": null,
        "tag": "Completar: SOA, Dockerfile y VRRP"
      }
    ],
    "cheatsheet": [
      {
        "id": "so-c04",
        "title": "Keepalived y Protocolo VRRP",
        "category": "Failover",
        "summary": "Keepalived gestiona una IP virtual compartida entre un nodo `MASTER` (mayor `priority`) y nodos `BACKUP` identificados por el mismo `virtual_router_id`.",
        "code": "vrrp_instance VI_1 {\n  state MASTER\n  virtual_router_id 51\n  priority 100\n}",
        "pitfall": "Si dos nodos tienen distinto `virtual_router_id`, no formarán parte del mismo grupo VRRP y provocarán conflicto de IP."
      }
    ]
  }
];
