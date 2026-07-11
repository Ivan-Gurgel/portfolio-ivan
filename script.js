/**
 * script.js
 * High-performance multilingual client engine
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Translation System Data ---
    const translations = {
        'en-US': {
            'page-title': "Ivan | Network Automation & Infrastructure Engineer",
            'nav-about': "About",
            'nav-projects': "Projects",
            'nav-skills': "Skills",
            'nav-contact': "Contact",
            'status-online': "Online",
            'hero-headline': "Network Automation <br>& Infrastructure Engineer",
            'hero-subheadline': "Bridging the gap between robust routing protocols and modern infrastructure-as-code.",
            'hero-btn-github': "View GitHub",
            'hero-btn-cv': "Download CV",
            'hero-btn-contact': "Contact Me",
            'status-bgp-label': "BGP Peers:",
            'status-bgp-value': "ESTABLISHED",
            'status-pipe-label': "Pipeline:",
            'status-pipe-value': "PASSING",
            'status-latency-label': "Core Latency:",
            'status-latency-value': "8ms (Dublin)",
            'status-sys-label': "System:",
            'status-sys-value': "Ubuntu 22.04 LTS",
            'about-title': "About Me",
            'about-p1': "With over 5 years of progressive experience in IT infrastructure and telecommunications, my career has evolved from leading technical support teams to currently serving as an integral member of the Network Operations Center (NOC). My expertise lies in bridging the gap between robust routing protocols (OSPF, BGP) and modern infrastructure-as-code.",
            'about-p2': "I specialize in proactive monitoring (Zabbix), Root Cause Analysis (RCA), and ensuring high availability across complex, multi-vendor environments. Beyond the terminal, I have a proven track record of mentoring N2 support teams, optimizing SLA workflows, and translating technical challenges into business resilience.",
            'about-exp-title': "Core Expertise",
            'about-exp-h1': "Hybrid Multi-Vendor Environments",
            'about-exp-p1': "Integrating Cisco, MikroTik, and Datacom hardware.",
            'about-exp-h2': "Linux Administration",
            'about-exp-p2': "Hardening and optimizing Ubuntu Linux ecosystems.",
            'about-exp-h3': "Deep Diagnostics",
            'about-exp-p3': "Advanced packet-level network troubleshooting.",
            'projects-title': "Key Projects",
            'proj1-title': "Automated Network Backups (Oxidized)",
            'proj1-desc': "Engineered a centralized backup automation pipeline for multi-vendor hardware (Cisco, MikroTik, Datacom). Developed custom Ruby models to parse DmOS CLI outputs seamlessly, ensuring zero garbage characters via Regex filtering.",
            'proj2-title': "Linux Server Hardening & Administration",
            'proj2-desc': "Deployed secure, automated access management protocols and SSH key orchestration on Ubuntu environments. Ensured robust system defenses meeting strict enterprise security baselines.",
            'proj3-title': "High-Density Event Infrastructure & IP Monitoring",
            'proj3-desc': "Architected and deployed rapid-response network infrastructures for live events. Managed the end-to-end rollout of high-density, cloud-managed Ruijie Wireless Access Points. Integrated Hikvision and Intelbras IP CCTV systems, ensuring strict network segmentation (VLANs) to isolate security video streams from public Wi-Fi. Utilized PoE switches and optimized RF channels for high-availability under heavy concurrent user loads.",
            'nav-certifications': "Certifications",
            'certifications-title': "Certifications",
            'cert1-title': "MikroTik Certified Network Associate (MTCNA)",
            'cert1-issuer': "MikroTik",
            'cert1-date': "2026-2029",
            'cert2-title': "MikroTik Certified Routing Engineer (MTCRE)",
            'cert2-issuer': "MikroTik",
            'cert2-date': "2026-2029",
            'cert3-title': "MPLS e L2VPN",
            'cert3-issuer': "Datacom",
            'cert3-date': "2024",
            'cert4-title': "Switches DmOS - Layer 3",
            'cert4-issuer': "Datacom",
            'cert4-date': "2024",
            'cert5-title': "Switches DmOS - MPLS",
            'cert5-issuer': "Datacom",
            'cert5-date': "2024",
            'cert6-title': "RSE SMB Associate",
            'cert6-issuer': "Ruijie Networks",
            'cert6-date': "2026",
            'cert7-title': "RSE SMB Advanced",
            'cert7-issuer': "Ruijie Networks",
            'cert7-date': "2026",
            'cert8-title': "2026 Reyee CCTV",
            'cert8-issuer': "Ruijie Networks",
            'cert8-date': "2026",
            'cert-btn': "View Certification",
            'skills-title': "Technical Stack",
            'contact-title': "Let's Connect",
            'contact-desc': "Currently open to new opportunities across Europe, particularly in Ireland. Feel free to reach out to discuss network engineering and automation.",
            'contact-location': "Brasília-DF",
            'contact-name-label': "Name",
            'contact-name-ph': "name",
            'contact-email-label': "Email",
            'contact-email-ph': "your@email.com",
            'contact-msg-label': "Message",
            'contact-msg-ph': "How can we work together?",
            'contact-btn': "Send Message",
            'footer-copyright': "Ivan. All rights reserved.",
            'form-success': "Form submission simulation successful."
        },
        'es': {
            'page-title': "Ivan | Ingeniero de Automatización de Redes e Infraestructura",
            'nav-about': "Sobre Mí",
            'nav-projects': "Proyectos",
            'nav-skills': "Habilidades",
            'nav-contact': "Contacto",
            'status-online': "En Línea",
            'hero-headline': "Ingeniero de Automatización <br>de Redes e Infraestructura",
            'hero-subheadline': "Uniendo la brecha entre protocolos de enrutamiento robustos y la infraestructura como código moderna.",
            'hero-btn-github': "Ver GitHub",
            'hero-btn-cv': "Descargar CV",
            'hero-btn-contact': "Contáctame",
            'status-bgp-label': "Pares BGP:",
            'status-bgp-value': "ESTABLECIDOS",
            'status-pipe-label': "Pipeline:",
            'status-pipe-value': "APROBADO",
            'status-latency-label': "Latencia Core:",
            'status-latency-value': "8ms (Dublín)",
            'status-sys-label': "Sistema:",
            'status-sys-value': "Ubuntu 22.04 LTS",
            'about-title': "Sobre Mí",
            'about-p1': "Con más de 5 años de experiencia progresiva en infraestructura de TI y telecomunicaciones, mi carrera ha evolucionado desde liderar equipos de soporte técnico hasta ser hoy un miembro integral del Centro de Operaciones de Red (NOC). Mi experiencia radica en cerrar la brecha entre protocolos de enrutamiento robustos (OSPF, BGP) y la moderna infraestructura como código.",
            'about-p2': "Me especializo en monitoreo proactivo (Zabbix), Análisis de Causa Raíz (RCA) y en garantizar la alta disponibilidad en entornos complejos de múltiples proveedores. Más allá de la terminal, tengo un historial comprobado de mentoría a equipos de soporte N2, optimización de flujos de trabajo SLA y traducción de desafíos técnicos en resiliencia empresarial.",
            'about-exp-title': "Experiencia Principal",
            'about-exp-h1': "Entornos Híbridos Multi-Proveedor",
            'about-exp-p1': "Integrando hardware de Cisco, MikroTik y Datacom.",
            'about-exp-h2': "Administración de Linux",
            'about-exp-p2': "Fortalecimiento y optimización de ecosistemas Ubuntu Linux.",
            'about-exp-h3': "Diagnóstico Profundo",
            'about-exp-p3': "Resolución avanzada de problemas de red a nivel de paquetes.",
            'projects-title': "Proyectos Clave",
            'proj1-title': "Copias de Seguridad de Red Automatizadas (Oxidized)",
            'proj1-desc': "Diseñó un pipeline de automatización de copias de seguridad centralizado para hardware multi-proveedor (Cisco, MikroTik, Datacom). Desarrolló modelos Ruby personalizados para analizar salidas de CLI de DmOS sin problemas, garantizando cero caracteres basura mediante filtrado Regex.",
            'proj2-title': "Fortalecimiento y Administración de Servidores Linux",
            'proj2-desc': "Implementó protocolos de gestión de acceso seguro y automatizado y orquestación de claves SSH en entornos Ubuntu. Aseguró defensas de sistema robustas cumpliendo con las pautas de seguridad empresarial.",
            'proj3-title': "Infraestructura de Eventos de Alta Densidad y Monitoreo IP",
            'proj3-desc': "Diseñó y desplegó infraestructuras de red de respuesta rápida para eventos en vivo. Gestionó el despliegue de extremo a extremo de Puntos de Acceso Inalámbricos Ruijie de alta densidad gestionados en la nube. Integró sistemas de CCTV IP de Hikvision e Intelbras, garantizando una estricta segmentación de red (VLANs) para aislar las transmisiones de video de seguridad del Wi-Fi público. Utilizó switches PoE y optimizó canales RF para alta disponibilidad bajo cargas pesadas de usuarios simultáneos.",
            'nav-certifications': "Certificaciones",
            'certifications-title': "Certificaciones",
            'cert1-title': "MikroTik Certified Network Associate (MTCNA)",
            'cert1-issuer': "MikroTik",
            'cert1-date': "2026-2029",
            'cert2-title': "MikroTik Certified Routing Engineer (MTCRE)",
            'cert2-issuer': "MikroTik",
            'cert2-date': "2026-2029",
            'cert3-title': "MPLS e L2VPN",
            'cert3-issuer': "Datacom",
            'cert3-date': "2024",
            'cert4-title': "Switches DmOS - Layer 3",
            'cert4-issuer': "Datacom",
            'cert4-date': "2024",
            'cert5-title': "Switches DmOS - MPLS",
            'cert5-issuer': "Datacom",
            'cert5-date': "2024",
            'cert6-title': "RSE SMB Associate",
            'cert6-issuer': "Ruijie Networks",
            'cert6-date': "2026",
            'cert7-title': "RSE SMB Advanced",
            'cert7-issuer': "Ruijie Networks",
            'cert7-date': "2026",
            'cert8-title': "2026 Reyee CCTV",
            'cert8-issuer': "Ruijie Networks",
            'cert8-date': "2026",
            'cert-btn': "Ver Certificación",
            'skills-title': "Stack Tecnológico",
            'contact-title': "Conectemos",
            'contact-desc': "Actualmente disponible para nuevas oportunidades en Europa, especialmente en Irlanda. No dudes en contactarme para hablar de ingeniería y automatización de redes.",
            'contact-location': "Brasília-DF",
            'contact-name-label': "Nombre",
            'contact-name-ph': "nombre",
            'contact-email-label': "Correo electrónico",
            'contact-email-ph': "tu@email.com",
            'contact-msg-label': "Mensaje",
            'contact-msg-ph': "¿Cómo podemos colaborar?",
            'contact-btn': "Enviar Mensaje",
            'footer-copyright': "Ivan. Todos los derechos reservados.",
            'form-success': "Simulación de envío de formulario exitosa."
        },
        'pt-BR': {
            'page-title': "Ivan | Engenheiro de Automação de Rede e Infraestrutura",
            'nav-about': "Sobre",
            'nav-projects': "Projetos",
            'nav-skills': "Habilidades",
            'nav-contact': "Contato",
            'status-online': "Online",
            'hero-headline': "Engenheiro de Automação <br>de Rede & Infraestrutura",
            'hero-subheadline': "Unindo o espaço entre protocolos de roteamento robustos e a moderna infraestrutura como código.",
            'hero-btn-github': "Ver GitHub",
            'hero-btn-cv': "Baixar CV",
            'hero-btn-contact': "Fale Comigo",
            'status-bgp-label': "Pares BGP:",
            'status-bgp-value': "ESTABELECIDO",
            'status-pipe-label': "Pipeline:",
            'status-pipe-value': "PASSANDO",
            'status-latency-label': "Latência Core:",
            'status-latency-value': "8ms (Dublin)",
            'status-sys-label': "Sistema:",
            'status-sys-value': "Ubuntu 22.04 LTS",
            'about-title': "Sobre Mim",
            'about-p1': "Com mais de 5 anos de experiência progressiva em infraestrutura de TI e telecomunicações, minha carreira evoluiu desde a liderança de equipes de suporte técnico até integrar hoje a equipe do Centro de Operações de Rede (NOC). Minha expertise está em unir protocolos de roteamento robustos (OSPF, BGP) com a moderna infraestrutura como código.",
            'about-p2': "Especializo-me em monitoramento proativo (Zabbix), Análise de Causa Raiz (RCA) e em garantir alta disponibilidade em ambientes complexos e multi-vendor. Além do terminal, tenho um histórico comprovado de mentoria de equipes de suporte N2, otimização de fluxos de trabalho SLA e tradução de desafios técnicos em resiliência de negócios.",
            'about-exp-title': "Especialidades",
            'about-exp-h1': "Ambientes Híbridos Multi-Vendor",
            'about-exp-p1': "Integração de hardware Cisco, MikroTik e Datacom.",
            'about-exp-h2': "Administração de Linux",
            'about-exp-p2': "Hardening e otimização de ecossistemas Ubuntu Linux.",
            'about-exp-h3': "Diagnóstico Profundo",
            'about-exp-p3': "Resolução avançada de problemas de rede no nível de pacotes.",
            'projects-title': "Principais Projetos",
            'proj1-title': "Backups de Rede Automatizados (Oxidized)",
            'proj1-desc': "Projetou um pipeline centralizado de automação de backup para hardware multi-vendor (Cisco, MikroTik, Datacom). Desenvolveu modelos Ruby customizados para analisar saídas de CLI do DmOS de forma contínua, garantindo zero caracteres de lixo via filtragem por Regex.",
            'proj2-title': "Hardening e Administração de Servidores Linux",
            'proj2-desc': "Implantou protocolos seguros e automatizados de gerenciamento de acesso e orquestração de chaves SSH em ambientes Ubuntu. Garantiu defesas robustas de sistemas atendendo a requisitos rígidos de segurança.",
            'proj3-title': "Infraestrutura de Eventos de Alta Densidade e Monitoramento IP",
            'proj3-desc': "Projetou e implantou infraestruturas de rede de resposta rápida para eventos ao vivo. Gerenciou a implantação de ponta a ponta de Pontos de Acesso Sem Fio Ruijie de alta densidade gerenciados na nuvem. Integrou sistemas de CCTV IP da Hikvision e Intelbras, garantindo a segmentação rigorosa da rede (VLANs) para isolar os fluxos de vídeo de segurança do Wi-Fi público. Utilizou switches PoE e otimizou os canais de RF para alta disponibilidade sob cargas pesadas de usuários simultâneos.",
            'nav-certifications': "Certificações",
            'certifications-title': "Certificações",
            'cert1-title': "MikroTik Certified Network Associate (MTCNA)",
            'cert1-issuer': "MikroTik",
            'cert1-date': "2026-2029",
            'cert2-title': "MikroTik Certified Routing Engineer (MTCRE)",
            'cert2-issuer': "MikroTik",
            'cert2-date': "2026-2029",
            'cert3-title': "MPLS e L2VPN",
            'cert3-issuer': "Datacom",
            'cert3-date': "2024",
            'cert4-title': "Switches DmOS - Layer 3",
            'cert4-issuer': "Datacom",
            'cert4-date': "2024",
            'cert5-title': "Switches DmOS - MPLS",
            'cert5-issuer': "Datacom",
            'cert5-date': "2024",
            'cert6-title': "RSE SMB Associate",
            'cert6-issuer': "Ruijie Networks",
            'cert6-date': "2026",
            'cert7-title': "RSE SMB Advanced",
            'cert7-issuer': "Ruijie Networks",
            'cert7-date': "2026",
            'cert8-title': "2026 Reyee CCTV",
            'cert8-issuer': "Ruijie Networks",
            'cert8-date': "2026",
            'cert-btn': "Ver Certificado",
            'skills-title': "Stack Tecnológico",
            'contact-title': "Vamos nos Conectar",
            'contact-desc': "Atualmente aberto a novas oportunidades na Europa, particularmente na Irlanda. Sinta-se à vontade para entrar em contato para discutir engenharia de redes e automação.",
            'contact-location': "Brasília-DF",
            'contact-name-label': "Nome",
            'contact-name-ph': "nome",
            'contact-email-label': "E-mail",
            'contact-email-ph': "seu@email.com",
            'contact-msg-label': "Mensagem",
            'contact-msg-ph': "Como podemos trabalhar juntos?",
            'contact-btn': "Enviar Mensagem",
            'footer-copyright': "Ivan. Todos os direitos reservados.",
            'form-success': "Simulação de envio de formulário bem-sucedida."
        }
    };

    // --- 2. Terminal Script Configurations per Language ---
    const terminalScripts = {
        'en-US': [
            { type: 'cmd', text: 'ssh admin@core-router-01' },
            { type: 'out', text: 'Authentication successful.' },
            { type: 'out', text: 'Last login: Tue Oct 24 10:14:02 2026 from 10.0.50.5' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: 'show ip bgp summary | include 192.168.100.1' },
            { type: 'out', text: 'BGP router identifier 10.0.0.1, local AS number 65001' },
            { type: 'success', text: '192.168.100.1   4 65002  154231  154245 40120155    0    0 12w4d    ESTABLISHED' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: './run_oxidized_backup.rb --target all' },
            { type: 'out', text: '[INFO] Initializing Oxidized node fetcher...' },
            { type: 'out', text: '[WARN] DmOS CLI regex filter active (stripping garbage chars)...' },
            { type: 'success', text: '[SUCCESS] Configuration pulled from 45 nodes.' },
            { type: 'out', text: '[INFO] Pushing diffs to remote Git repository...' },
            { type: 'success', text: '[SUCCESS] Backup pipeline complete.' },
            { type: 'prompt', text: 'admin@core-router-01:~$' }
        ],

        'es': [
            { type: 'cmd', text: 'ssh admin@core-router-01' },
            { type: 'out', text: 'Autenticación exitosa.' },
            { type: 'out', text: 'Último inicio de sesión: Mar Oct 24 10:14:02 2026 desde 10.0.50.5' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: 'show ip bgp summary | include 192.168.100.1' },
            { type: 'out', text: 'BGP router identifier 10.0.0.1, local AS number 65001' },
            { type: 'success', text: '192.168.100.1   4 65002  154231  154245 40120155    0    0 12w4d    ESTABLISHED' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: './run_oxidized_backup.rb --target all' },
            { type: 'out', text: '[INFO] Inicializando el extractor de nodos Oxidized...' },
            { type: 'out', text: '[WARN] Filtro regex de CLI DmOS activo (eliminando caracteres basura)...' },
            { type: 'success', text: '[ÉXITO] Configuración extraída de 45 nodos.' },
            { type: 'out', text: '[INFO] Subiendo diferencias al repositorio Git remoto...' },
            { type: 'success', text: '[ÉXITO] Pipeline de copia de seguridad completo.' },
            { type: 'prompt', text: 'admin@core-router-01:~$' }
        ],
        'pt-BR': [
            { type: 'cmd', text: 'ssh admin@core-router-01' },
            { type: 'out', text: 'Autenticação bem-sucedida.' },
            { type: 'out', text: 'Último login: Ter Out 24 10:14:02 2026 de 10.0.50.5' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: 'show ip bgp summary | include 192.168.100.1' },
            { type: 'out', text: 'BGP router identifier 10.0.0.1, local AS number 65001' },
            { type: 'success', text: '192.168.100.1   4 65002  154231  154245 40120155    0    0 12w4d    ESTABLISHED' },
            { type: 'prompt', text: 'admin@core-router-01:~$' },
            { type: 'cmd', text: './run_oxidized_backup.rb --target all' },
            { type: 'out', text: '[INFO] Inicializando o coletor de nós do Oxidized...' },
            { type: 'out', text: '[WARN] Filtro regex da CLI do DmOS ativo (removendo caracteres indesejados)...' },
            { type: 'success', text: '[SUCESSO] Configuração obtida de 45 nós.' },
            { type: 'out', text: '[INFO] Enviando diferenças para o repositório Git remoto...' },
            { type: 'success', text: '[SUCESSO] Pipeline de backup concluído.' },
            { type: 'prompt', text: 'admin@core-router-01:~$' }
        ]
    };

    // --- 3. Language Translation Handler ---
    let currentLang = localStorage.getItem('preferred-lang') || 'en-US';
    
    function applyTranslations(lang) {
        const dict = translations[lang];
        if (!dict) return;

        // Translate innerHTML/textContent for items with [data-i18n]
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                // If tag is page-title, translate document.title
                if (key === 'page-title') {
                    document.title = dict[key];
                } else {
                    el.innerHTML = dict[key];
                }
            }
        });

        // Translate placeholders for items with [data-i18n-ph]
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (dict[key]) {
                el.placeholder = dict[key];
            }
        });

        // Update form success alert string
        window.formAlertMsg = dict['form-success'];

        // Update active class on flag buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Restart terminal animation with the new script
        runTerminal(lang);
    }

    // Set Copyright Year
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Attach click events to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedLang = btn.getAttribute('data-lang');
            if (selectedLang !== currentLang) {
                currentLang = selectedLang;
                localStorage.setItem('preferred-lang', currentLang);
                applyTranslations(currentLang);
            }
        });
    });

    // --- 4. Terminal Simulation Core Engine ---
    const terminalBody = document.getElementById('terminal-body');
    let activeIntervals = [];

    function clearAllIntervals() {
        activeIntervals.forEach(id => {
            clearInterval(id);
            clearTimeout(id);
        });
        activeIntervals = [];
    }

    function runTerminal(lang) {
        clearAllIntervals();
        terminalBody.innerHTML = ''; // reset output
        
        const script = terminalScripts[lang] || terminalScripts['en-US'];
        let currentLine = 0;

        function typeLine() {
            if (currentLine >= script.length) return;
            
            const line = script[currentLine];
            
            // Remove existing cursor if present
            const cursors = terminalBody.querySelectorAll('.term-cursor');
            cursors.forEach(c => c.remove());

            if (line.type === 'cmd') {
                const div = document.createElement('div');
                div.className = 'terminal-line';
                const promptText = script[currentLine-1]?.text || 'admin@core-router-01:~$';
                div.innerHTML = `<span class="term-prompt">${promptText}</span> <span class="term-cmd"></span><span class="term-cursor"></span>`;
                terminalBody.appendChild(div);
                
                let charIndex = 0;
                const cmdSpan = div.querySelector('.term-cmd');
                
                const typeChar = setInterval(() => {
                    cmdSpan.textContent += line.text.charAt(charIndex);
                    charIndex++;
                    if (charIndex >= line.text.length) {
                        clearInterval(typeChar);
                        currentLine++;
                        const delayId = setTimeout(typeLine, 400);
                        activeIntervals.push(delayId);
                    }
                }, 45); // typing speed
                
                activeIntervals.push(typeChar);
            } else {
                const div = document.createElement('div');
                div.className = 'terminal-line';
                
                if (line.type === 'prompt') {
                    div.innerHTML = `<span class="term-prompt">${line.text}</span><span class="term-cursor"></span>`;
                } else {
                    let colorClass = line.type === 'success' ? 'term-success' : 'term-out';
                    div.innerHTML = `<span class="${colorClass}">${line.text}</span>`;
                }
                
                terminalBody.appendChild(div);
                terminalBody.scrollTop = terminalBody.scrollHeight;
                
                currentLine++;
                let delay = 120;
                if (line.type === 'out' || line.type === 'success') {
                    delay = Math.random() * 250 + 100;
                }
                if (line.type === 'prompt' && currentLine < script.length) {
                    delay = 900; // pause at prompt before typing command
                }
                
                const delayId = setTimeout(typeLine, delay);
                activeIntervals.push(delayId);
            }
        }

        // Start with a local prompt simulation
        const initialPromptDiv = document.createElement('div');
        initialPromptDiv.className = 'terminal-line';
        initialPromptDiv.innerHTML = `<span class="term-prompt">admin@local:~$</span><span class="term-cursor"></span>`;
        terminalBody.appendChild(initialPromptDiv);
        
        const startTimeout = setTimeout(() => {
            terminalBody.innerHTML = '';
            typeLine();
        }, 800);
        activeIntervals.push(startTimeout);
    }

    // --- 5. Navigation & Navbar effects ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(11, 15, 25, 0.9)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(11, 15, 25, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- 6. Initialise Application state ---
    applyTranslations(currentLang);
});
