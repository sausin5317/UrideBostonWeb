/**
 * You-Ride Boston — Coming Soon & Driver Pre-Registration
 * Multi-Language Support: English (en), Spanish (es), Portuguese (pt)
 */

// Form submission endpoints
var FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/brandaovicente4@gmail.com';
// Paste your deployed Google Apps Script Web App URL here (from google_sheet_integration.js):
var GOOGLE_SCRIPT_URL = '';

var TRANSLATIONS = {
    en: {
        langName: "English",
        pageTitle: "You-Ride — Coming Soon to Boston | Built for the Driver",
        metaDesc: "You-Ride is coming soon to Greater Boston, USA. A rideshare app built for the driver with honest fares and 90%+ earnings transferred after every ride. Register for the pilot today.",
        "header.locationBadge": "Boston Pilot Launch",
        "header.faqLink": "Policies & FAQ",
        "hero.statusTag": "COMING SOON",
        "hero.driverTag": "BUILT FOR THE DRIVER",
        "hero.title": "A Rideshare App Built for the Driver",
        "hero.desc": "You-Ride is preparing for an exclusive pilot launch in Greater Boston. Experience honest fares, transparent payouts, and total schedule freedom.",
        "hero.promiseTitle": "Honest Fares & 90%+ Earnings Transferred",
        "hero.promiseDesc": "90%+ of your earnings are transferred directly to you after every completed ride.",
        "form.title": "Driver Pre-Registration",
        "form.subtitle": "Register your interest to be among the first drivers invited to the Boston pilot.",
        "form.fullNameLabel": "Full Legal Name",
        "form.fullNamePlaceholder": "e.g. David Martinez",
        "form.phoneLabel": "Phone Number",
        "form.phonePlaceholder": "(617) 000-0000",
        "form.emailLabel": "Email Address",
        "form.emailPlaceholder": "name@example.com",
        "form.areaLabel": "Primary Driving Area / Neighborhood in Boston",
        "form.areaPlaceholder": "e.g. Boston Core, Cambridge, Allston, Quincy",
        "form.vehicleLabel": "Vehicle Make & Model",
        "form.vehiclePlaceholder": "e.g. Toyota Camry",
        "form.vehicleYearLabel": "Vehicle Year",
        "form.vehicleYearPlaceholder": "e.g. 2022",
        "form.experienceLabel": "Current Driving Background",
        "form.expOption1": "Current Rideshare Driver (Uber / Lyft)",
        "form.expOption2": "Commercial / Taxi / Livery",
        "form.expOption3": "Delivery Driver",
        "form.expOption4": "New to Rideshare",
        "form.commentsLabel": "Additional Notes / Preferred Hours (Optional)",
        "form.commentsPlaceholder": "Tell us about your driving preferences or any questions...",
        "form.submitBtn": "Register for Boston Pilot",
        "form.submittingBtn": "Submitting...",
        "form.successTitle": "You're on the Boston Pilot Roster!",
        "form.successDefaultMsg": "Thank you! Your registration has been received. We will contact you with onboarding instructions as pilot runs begin.",
        "form.successPersonalMsg": "Thank you, {name}! Your registration for the You-Ride Boston pilot has been sent to our team. We will be in touch at {email} / {phone} with onboarding details.",
        "form.registerAnotherBtn": "Register another driver",
        "err.name": "Please enter your name.",
        "err.phone": "Please enter your phone number.",
        "err.email": "Please enter a valid email address.",
        "err.area": "Please enter your neighborhood or area.",
        "err.vehicle": "Please enter vehicle make and model.",
        "err.year": "Please enter vehicle year.",
        "err.submit": "We couldn't submit your registration right now. Please check your connection and try again.",
        "qr.tag": "SCAN & SHARE",
        "qr.title": "Scan to Open on Mobile",
        "qr.desc": "Scan with your smartphone camera to load this page directly on your phone or share it with other drivers.",
        "qr.downloadBtn": "Download QR Code",
        "qr.copyBtn": "Copy Page Link",
        "qr.copiedBtn": "Link Copied!",
        "qr.shareLabel": "Share with fellow drivers:",
        "share.title": "You-Ride Boston — Built for the Driver",
        "share.msg": "Join You-Ride in Boston! A new rideshare app built for drivers with honest fares and 90%+ earnings transferred after each ride. Register for the pilot here: ",
        "share.tweet": "You-Ride is coming to Boston! Built for drivers with honest fares & 90%+ earnings transferred. Register:",
        "info.title": "Boston Pilot Snapshot",
        "info.platformLabel": "Platform:",
        "info.missionLabel": "Mission:",
        "info.missionVal": "Built for the Driver",
        "info.earningsLabel": "Earnings:",
        "info.earningsVal": "90%+ Transferred After Ride",
        "info.areaLabel": "Launch Area:",
        "info.areaVal": "Greater Boston, MA",
        "info.statusLabel": "Status:",
        "info.statusVal": "Pilot Driver Enrollment",
        "faq.tag": "POLICIES & DETAILS",
        "faq.title": "Frequently Asked Questions",
        "faq.subtitle": "Clear information regarding our payout model, deductions, and Boston pilot policies.",
        "faq.q1": "How does the 90%+ earning transfer work?",
        "faq.a1": "You-Ride is built with a driver-first philosophy. 90%+ of the ride revenue paid by the rider is transferred directly to the driver once the ride is completed. Unlike legacy platforms, we do not take 40% to 50% arbitrary commission cuts.",
        "faq.q2": "What deductions apply to my earnings?",
        "faq.a2": "To ensure full transparency: standard bank processing charges for electronic fund transfers and required commercial ride insurance are deducted. There are zero hidden platform markups—every deduction is itemized clearly on your trip summary.",
        "faq.q3": "When and where is the pilot launching?",
        "faq.a3": "The initial pilot is limited to Greater Boston, Massachusetts (including Boston Core, Cambridge, Somerville, Allston/Brighton, and neighboring areas). Registered drivers will receive rolling invitations as pilot batches open.",
        "faq.q4": "Can I drive for You-Ride while also driving for other apps?",
        "faq.a4": "Yes. You are completely independent. Participating in our Boston pilot runs does not prevent you from using other platforms.",
        "faq.q5": "What are the basic driver and vehicle requirements?",
        "faq.a5": "A valid Massachusetts driver's license, an eligible 4-door vehicle in clean mechanical condition, and standard personal auto insurance. Further onboarding instructions will be shared prior to your first pilot run.",
        "footer.copy": "© 2026 You-Ride. All rights reserved. • Boston, Massachusetts",
        "footer.backToTop": "Back to top ↑"
    },
    es: {
        langName: "Español",
        pageTitle: "You-Ride — Próximamente en Boston | Creada para el Conductor",
        metaDesc: "You-Ride llegará pronto al Gran Boston, EE. UU. Una aplicación de viajes compartidos creada para el conductor con tarifas justas y 90%+ de las ganancias transferidas después de cada viaje. Regístrate hoy para el piloto.",
        "header.locationBadge": "Lanzamiento Piloto en Boston",
        "header.faqLink": "Políticas y Preguntas",
        "hero.statusTag": "PRÓXIMAMENTE",
        "hero.driverTag": "CREADA PARA EL CONDUCTOR",
        "hero.title": "Una App de Viajes Creada para el Conductor",
        "hero.desc": "You-Ride se prepara para un lanzamiento piloto exclusivo en el Gran Boston. Disfruta de tarifas justas, pagos transparentes y total libertad de horario.",
        "hero.promiseTitle": "Tarifas Justas y 90%+ de Ganancias Transferidas",
        "hero.promiseDesc": "90%+ de tus ganancias se transfiere directamente a ti después de cada viaje completado.",
        "form.title": "Pre-Registro de Conductores",
        "form.subtitle": "Registra tu interés para estar entre los primeros conductores invitados al piloto en Boston.",
        "form.fullNameLabel": "Nombre Legal Completo",
        "form.fullNamePlaceholder": "ej. David Martínez",
        "form.phoneLabel": "Número de Teléfono",
        "form.phonePlaceholder": "(617) 000-0000",
        "form.emailLabel": "Correo Electrónico",
        "form.emailPlaceholder": "nombre@ejemplo.com",
        "form.areaLabel": "Zona Principal de Conducción / Vecindario en Boston",
        "form.areaPlaceholder": "ej. Centro de Boston, Cambridge, Allston, Quincy",
        "form.vehicleLabel": "Marca y Modelo del Vehículo",
        "form.vehiclePlaceholder": "ej. Toyota Camry",
        "form.vehicleYearLabel": "Año del Vehículo",
        "form.vehicleYearPlaceholder": "ej. 2022",
        "form.experienceLabel": "Experiencia Actual de Conducción",
        "form.expOption1": "Conductor Actual de Apps (Uber / Lyft)",
        "form.expOption2": "Comercial / Taxi / Transporte Privado",
        "form.expOption3": "Conductor de Entregas (Delivery)",
        "form.expOption4": "Nuevo en Viajes Compartidos",
        "form.commentsLabel": "Notas Adicionales / Horario Preferido (Opcional)",
        "form.commentsPlaceholder": "Cuéntanos sobre tus preferencias de conducción o cualquier pregunta...",
        "form.submitBtn": "Registrarse para el Piloto en Boston",
        "form.submittingBtn": "Enviando...",
        "form.successTitle": "¡Estás en la Lista del Piloto de Boston!",
        "form.successDefaultMsg": "¡Gracias! Hemos recibido tu registro. Te contactaremos con las instrucciones de incorporación cuando comiencen las pruebas piloto.",
        "form.successPersonalMsg": "¡Gracias, {name}! Tu registro para el piloto de You-Ride en Boston ha sido enviado a nuestro equipo. Nos pondremos en contacto contigo en {email} / {phone} con los detalles de incorporación.",
        "form.registerAnotherBtn": "Registrar a otro conductor",
        "err.name": "Por favor ingresa tu nombre.",
        "err.phone": "Por favor ingresa tu número de teléfono.",
        "err.email": "Por favor ingresa un correo electrónico válido.",
        "err.area": "Por favor ingresa tu vecindario o zona.",
        "err.vehicle": "Por favor ingresa la marca y modelo del vehículo.",
        "err.year": "Por favor ingresa el año del vehículo.",
        "err.submit": "No pudimos enviar tu registro en este momento. Verifica tu conexión e inténtalo de nuevo.",
        "qr.tag": "ESCANEA Y COMPARTE",
        "qr.title": "Escanea para Abrir en el Móvil",
        "qr.desc": "Escanea con la cámara de tu teléfono para abrir esta página directamente en tu móvil o compartirla con otros conductores.",
        "qr.downloadBtn": "Descargar Código QR",
        "qr.copyBtn": "Copiar Enlace de la Página",
        "qr.copiedBtn": "¡Enlace Copiado!",
        "qr.shareLabel": "Comparte con otros conductores:",
        "share.title": "You-Ride Boston — Creada para el Conductor",
        "share.msg": "¡Únete a You-Ride en Boston! Una nueva app de viajes creada para conductores con tarifas justas y 90%+ de las ganancias transferidas tras cada viaje. Regístrate en el piloto aquí: ",
        "share.tweet": "¡You-Ride llega a Boston! Creada para conductores con tarifas justas y 90%+ de las ganancias transferidas. Regístrate:",
        "info.title": "Resumen del Piloto en Boston",
        "info.platformLabel": "Plataforma:",
        "info.missionLabel": "Misión:",
        "info.missionVal": "Creada para el Conductor",
        "info.earningsLabel": "Ganancias:",
        "info.earningsVal": "90%+ Transferido Tras el Viaje",
        "info.areaLabel": "Zona de Lanzamiento:",
        "info.areaVal": "Gran Boston, MA",
        "info.statusLabel": "Estado:",
        "info.statusVal": "Inscripción de Conductores Piloto",
        "faq.tag": "POLÍTICAS Y DETALLES",
        "faq.title": "Preguntas Frecuentes",
        "faq.subtitle": "Información clara sobre nuestro modelo de pagos, deducciones y políticas del piloto en Boston.",
        "faq.q1": "¿Cómo funciona la transferencia del 90%+ de las ganancias?",
        "faq.a1": "You-Ride está construida con una filosofía que prioriza al conductor. Más del 90% de los ingresos del viaje pagados por el pasajero se transfiere directamente al conductor una vez finalizado el recorrido. A diferencia de las plataformas tradicionales, no cobramos comisiones arbitrarias del 40% al 50%.",
        "faq.q2": "¿Qué deducciones se aplican a mis ganancias?",
        "faq.a2": "Para garantizar total transparencia: únicamente se deducen los cargos bancarios estándar por transferencia electrónica de fondos y el seguro comercial obligatorio por viaje. No existen recargos ocultos de la plataforma; cada deducción se detalla claramente en el resumen de tu viaje.",
        "faq.q3": "¿Cuándo y dónde se lanzará el programa piloto?",
        "faq.a3": "El piloto inicial está limitado al área metropolitana del Gran Boston, Massachusetts (incluyendo el centro de Boston, Cambridge, Somerville, Allston/Brighton y áreas cercanas). Los conductores registrados recibirán invitaciones de forma progresiva a medida que se abran los grupos piloto.",
        "faq.q4": "¿Puedo conducir con You-Ride mientras también conduzco para otras aplicaciones?",
        "faq.a4": "Sí. Eres completamente independiente. Participar en nuestras pruebas piloto en Boston no te impide utilizar otras plataformas.",
        "faq.q5": "¿Cuáles son los requisitos básicos para el conductor y el vehículo?",
        "faq.a5": "Contar con una licencia de conducir válida de Massachusetts, un vehículo elegible de 4 puertas en buenas condiciones mecánicas y seguro de auto personal vigente. Compartiremos más instrucciones de incorporación antes de tu primer recorrido piloto.",
        "footer.copy": "© 2026 You-Ride. Todos los derechos reservados. • Boston, Massachusetts",
        "footer.backToTop": "Volver arriba ↑"
    },
    pt: {
        langName: "Português",
        pageTitle: "You-Ride — Em Breve em Boston | Feito para o Motorista",
        metaDesc: "A You-Ride está chegando à Grande Boston, EUA. Um aplicativo de transporte feito para o motorista com tarifas justas e 90%+ dos ganhos transferidos após cada corrida. Cadastre-se hoje para o piloto.",
        "header.locationBadge": "Lançamento Piloto em Boston",
        "header.faqLink": "Políticas e Perguntas",
        "hero.statusTag": "EM BREVE",
        "hero.driverTag": "FEITO PARA O MOTORISTA",
        "hero.title": "Um App de Transporte Feito para o Motorista",
        "hero.desc": "A You-Ride está se preparando para um lançamento piloto exclusivo na Grande Boston. Tenha tarifas justas, pagamentos transparentes e total liberdade de horário.",
        "hero.promiseTitle": "Tarifas Justas e 90%+ dos Ganhos Transferidos",
        "hero.promiseDesc": "90%+ dos seus ganhos são transferidos diretamente para você após cada corrida concluída.",
        "form.title": "Pré-Cadastro de Motoristas",
        "form.subtitle": "Cadastre seu interesse para estar entre os primeiros motoristas convidados para o piloto em Boston.",
        "form.fullNameLabel": "Nome Completo Legal",
        "form.fullNamePlaceholder": "ex. David Martinez",
        "form.phoneLabel": "Número de Telefone",
        "form.phonePlaceholder": "(617) 000-0000",
        "form.emailLabel": "Endereço de E-mail",
        "form.emailPlaceholder": "nome@exemplo.com",
        "form.areaLabel": "Área Principal de Direção / Bairro em Boston",
        "form.areaPlaceholder": "ex. Centro de Boston, Cambridge, Allston, Quincy",
        "form.vehicleLabel": "Marca e Modelo do Veículo",
        "form.vehiclePlaceholder": "ex. Toyota Camry",
        "form.vehicleYearLabel": "Ano do Veículo",
        "form.vehicleYearPlaceholder": "ex. 2022",
        "form.experienceLabel": "Experiência Atual como Motorista",
        "form.expOption1": "Motorista de App Atual (Uber / Lyft)",
        "form.expOption2": "Comercial / Táxi / Executivo",
        "form.expOption3": "Motorista de Entregas (Delivery)",
        "form.expOption4": "Novo em Transporte por Aplicativo",
        "form.commentsLabel": "Observações Adicionais / Horários Preferidos (Opcional)",
        "form.commentsPlaceholder": "Conte-nos sobre suas preferências de horário ou dúvidas...",
        "form.submitBtn": "Cadastrar no Piloto de Boston",
        "form.submittingBtn": "Enviando...",
        "form.successTitle": "Você está na Lista do Piloto de Boston!",
        "form.successDefaultMsg": "Obrigado! Seu cadastro foi recebido. Entraremos em contato com as instruções de ativação assim que os testes piloto começarem.",
        "form.successPersonalMsg": "Obrigado, {name}! Seu cadastro para o piloto da You-Ride em Boston foi enviado para nossa equipe. Entraremos em contato pelo {email} / {phone} com os detalhes de ativação.",
        "form.registerAnotherBtn": "Cadastrar outro motorista",
        "err.name": "Por favor, informe seu nome.",
        "err.phone": "Por favor, informe seu número de telefone.",
        "err.email": "Por favor, informe um endereço de e-mail válido.",
        "err.area": "Por favor, informe seu bairro ou região.",
        "err.vehicle": "Por favor, informe a marca e o modelo do veículo.",
        "err.year": "Por favor, informe o ano do veículo.",
        "err.submit": "Não foi possível enviar seu cadastro agora. Verifique sua conexão e tente novamente.",
        "qr.tag": "ESCANEIE E COMPARTILHE",
        "qr.title": "Escaneie para Abrir no Celular",
        "qr.desc": "Aponte a câmera do seu smartphone para abrir esta página diretamente no celular ou compartilhá-la com outros motoristas.",
        "qr.downloadBtn": "Baixar QR Code",
        "qr.copyBtn": "Copiar Link da Página",
        "qr.copiedBtn": "Link Copiado!",
        "qr.shareLabel": "Compartilhe com outros motoristas:",
        "share.title": "You-Ride Boston — Feito para o Motorista",
        "share.msg": "Venha para a You-Ride em Boston! Um novo app de transporte feito para motoristas com tarifas justas e 90%+ dos ganhos transferidos após cada corrida. Cadastre-se no piloto aqui: ",
        "share.tweet": "A You-Ride está chegando a Boston! Feita para motoristas com tarifas justas e 90%+ dos ganhos transferidos. Cadastre-se:",
        "info.title": "Resumo do Piloto em Boston",
        "info.platformLabel": "Plataforma:",
        "info.missionLabel": "Missão:",
        "info.missionVal": "Feito para o Motorista",
        "info.earningsLabel": "Ganhos:",
        "info.earningsVal": "90%+ Transferido Após a Corrida",
        "info.areaLabel": "Área de Lançamento:",
        "info.areaVal": "Grande Boston, MA",
        "info.statusLabel": "Status:",
        "info.statusVal": "Cadastro de Motoristas Piloto",
        "faq.tag": "POLÍTICAS E DETALHES",
        "faq.title": "Perguntas Frequentes",
        "faq.subtitle": "Informações claras sobre nosso modelo de repasse, taxas operacionais e políticas do piloto em Boston.",
        "faq.q1": "Como funciona a transferência de 90%+ dos ganhos?",
        "faq.a1": "A You-Ride foi criada com uma filosofia que coloca o motorista em primeiro lugar. 90%+ da receita da corrida paga pelo passageiro é transferida diretamente para o motorista assim que a corrida é concluída. Diferente das plataformas tradicionais, não retemos comissões arbitrárias de 40% a 50%.",
        "faq.q2": "Quais deduções se aplicam aos meus ganhos?",
        "faq.a2": "Para garantir total transparência: apenas as taxas bancárias padrão para transferência eletrônica e o seguro comercial obrigatório da corrida são descontados. Não há taxas ocultas da plataforma — cada item é detalhado com clareza no resumo da sua viagem.",
        "faq.q3": "Quando e onde o programa piloto será lançado?",
        "faq.a3": "O piloto inicial é dedicado à Grande Boston, Massachusetts (incluindo Boston Central, Cambridge, Somerville, Allston/Brighton e cidades vizinhas). Os motoristas cadastrados receberão convites em lotes à medida que as operações piloto forem abertas.",
        "faq.q4": "Posso dirigir pela You-Ride enquanto também dirijo por outros aplicativos?",
        "faq.a4": "Sim. Você é totalmente independente. Participar do nosso programa piloto em Boston não impede você de trabalhar com outras plataformas.",
        "faq.q5": "Quais são os requisitos básicos para motorista e veículo?",
        "faq.a5": "Carteira de motorista válida de Massachusetts, veículo elegível de 4 portas em boas condições mecânicas e seguro automotivo pessoal válido. Instruções adicionais de ativação serão enviadas antes da sua primeira corrida no piloto.",
        "footer.copy": "© 2026 You-Ride. Todos os direitos reservados. • Boston, Massachusetts",
        "footer.backToTop": "Voltar ao topo ↑"
    }
};

document.addEventListener('DOMContentLoaded', function () {
    // Target URL for QR Code & redirection (MUST include https:// so smartphone cameras trigger direct website link prompt)
    var targetUrl = 'https://www.licow.com/';

    var currentLang = 'en';
    var lastSubmission = null;

    var qrCanvas = document.getElementById('qrCanvas');
    var qrUrlLabel = document.getElementById('qrUrlLabel');
    var downloadQrBtn = document.getElementById('downloadQrBtn');
    var copyLinkBtn = document.getElementById('copyLinkBtn');
    var copyLinkBtnText = document.getElementById('copyLinkBtnText');
    var submitBtn = document.getElementById('submitBtn');
    var submitBtnText = document.getElementById('submitBtnText');
    var shareWhatsApp = document.getElementById('shareWhatsApp');
    var shareFacebook = document.getElementById('shareFacebook');
    var shareTwitter = document.getElementById('shareTwitter');
    var shareInstagram = document.getElementById('shareInstagram');
    var driverForm = document.getElementById('driverForm');
    var submitError = document.getElementById('submitError');
    var successBox = document.getElementById('successBox');
    var successMessage = document.getElementById('successMessage');
    var registerAnotherBtn = document.getElementById('registerAnotherBtn');

    function t(key) {
        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || '');
    }

    function updateSocialLinks() {
        var shareMsg = t('share.msg') + targetUrl;
        var encodedShareMsg = encodeURIComponent(shareMsg);
        var encodedUrl = encodeURIComponent(targetUrl);

        if (shareWhatsApp) {
            shareWhatsApp.href = "https://api.whatsapp.com/send?text=" + encodedShareMsg;
        }
        if (shareFacebook) {
            shareFacebook.href = "https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl;
        }
        if (shareTwitter) {
            shareTwitter.href = "https://twitter.com/intent/tweet?url=" + encodedUrl + "&text=" + encodeURIComponent(t('share.tweet'));
        }
    }

    function setLanguage(lang) {
        if (!TRANSLATIONS[lang]) {
            lang = 'en';
        }
        currentLang = lang;

        try {
            localStorage.setItem('uride_lang', lang);
        } catch (e) {}

        document.documentElement.lang = lang;
        document.title = t('pageTitle');

        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', t('metaDesc'));
        }

        // Update all static text nodes with data-i18n
        var i18nNodes = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < i18nNodes.length; i++) {
            var node = i18nNodes[i];
            var key = node.getAttribute('data-i18n');
            if (key) {
                node.textContent = t(key);
            }
        }

        // Update all input/textarea placeholders with data-i18n-placeholder
        var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
        for (var j = 0; j < placeholderNodes.length; j++) {
            var pNode = placeholderNodes[j];
            var pKey = pNode.getAttribute('data-i18n-placeholder');
            if (pKey) {
                pNode.setAttribute('placeholder', t(pKey));
            }
        }

        // Update language switcher button states
        var langBtns = document.querySelectorAll('.lang-btn');
        for (var k = 0; k < langBtns.length; k++) {
            var btn = langBtns[k];
            var isMatch = btn.getAttribute('data-lang') === lang;
            if (isMatch) {
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            }
        }

        // Re-translate any active validation errors currently displayed
        var errorMap = [
            { id: 'nameError', key: 'err.name' },
            { id: 'phoneError', key: 'err.phone' },
            { id: 'emailError', key: 'err.email' },
            { id: 'areaError', key: 'err.area' },
            { id: 'vehicleError', key: 'err.vehicle' },
            { id: 'yearError', key: 'err.year' }
        ];
        for (var m = 0; m < errorMap.length; m++) {
            var errEl = document.getElementById(errorMap[m].id);
            if (errEl && errEl.textContent.trim() !== '') {
                errEl.textContent = t(errorMap[m].key);
            }
        }

        // Re-translate active form submission error if shown
        if (submitError && submitError.style.display !== 'none') {
            submitError.textContent = t('err.submit');
        }

        // Re-translate personalized confirmation message if shown
        if (lastSubmission && successBox && successBox.style.display !== 'none' && successMessage) {
            successMessage.textContent = t('form.successPersonalMsg')
                .replace('{name}', lastSubmission.name)
                .replace('{email}', lastSubmission.email)
                .replace('{phone}', lastSubmission.phone);
        }

        updateSocialLinks();
    }

    // Bind Language Switcher Buttons
    var langButtons = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < langButtons.length; b++) {
        langButtons[b].addEventListener('click', function () {
            var selectedLang = this.getAttribute('data-lang');
            setLanguage(selectedLang);
        });
    }

    // Determine initial language: URL ?lang= param -> localStorage -> default 'en'
    var initialLang = 'en';
    try {
        var urlParams = new URLSearchParams(window.location.search);
        var queryLang = (urlParams.get('lang') || '').toLowerCase();
        var savedLang = (localStorage.getItem('uride_lang') || '').toLowerCase();
        if (TRANSLATIONS[queryLang]) {
            initialLang = queryLang;
        } else if (TRANSLATIONS[savedLang]) {
            initialLang = savedLang;
        }
    } catch (e) {}

    setLanguage(initialLang);

    if (qrUrlLabel) {
        qrUrlLabel.textContent = targetUrl;
    }

    // Render Scannable QR Code
    if (qrCanvas && window.QRCodeGenerator) {
        window.QRCodeGenerator.renderToCanvas(qrCanvas, targetUrl, {
            size: 240,
            foreground: '#000000', // Pure high-contrast black for instant phone camera detection
            background: '#FFFFFF',
            correctLevel: 1 // Level M
        });
    }

    // Download QR Code as PNG
    if (downloadQrBtn && qrCanvas) {
        downloadQrBtn.addEventListener('click', function () {
            var link = document.createElement('a');
            link.download = 'licow-qr.png';
            link.href = qrCanvas.toDataURL('image/png');
            link.click();
        });
    }

    // Copy Link
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function () {
            var showCopiedFeedback = function () {
                if (copyLinkBtnText) {
                    copyLinkBtnText.textContent = t('qr.copiedBtn');
                    setTimeout(function () {
                        copyLinkBtnText.textContent = t('qr.copyBtn');
                    }, 2000);
                }
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(targetUrl).then(showCopiedFeedback);
            } else {
                var temp = document.createElement('input');
                temp.value = targetUrl;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
                showCopiedFeedback();
            }
        });
    }

    // Instagram / Native Share
    if (shareInstagram) {
        shareInstagram.addEventListener('click', function () {
            var shareMsg = t('share.msg') + targetUrl;
            if (navigator.share) {
                navigator.share({
                    title: t('share.title'),
                    text: shareMsg,
                    url: targetUrl
                }).catch(function () {});
            } else if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(shareMsg).then(function () {
                    var span = shareInstagram.querySelector('span');
                    if (span) span.textContent = t('qr.copiedBtn');
                    setTimeout(function () { if (span) span.textContent = 'Instagram'; }, 2200);
                });
            }
        });
    }

    if (driverForm) {
        driverForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var fullName = document.getElementById('fullName').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var email = document.getElementById('email').value.trim();
            var area = document.getElementById('area').value.trim();
            var vehicle = document.getElementById('vehicle').value.trim();
            var vehicleYear = document.getElementById('vehicleYear').value.trim();

            // Clear errors
            document.getElementById('nameError').textContent = '';
            document.getElementById('phoneError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('areaError').textContent = '';
            document.getElementById('vehicleError').textContent = '';
            document.getElementById('yearError').textContent = '';
            if (submitError) {
                submitError.textContent = '';
                submitError.style.display = 'none';
            }

            var hasError = false;
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!fullName) {
                document.getElementById('nameError').textContent = t('err.name');
                hasError = true;
            }
            if (!phone) {
                document.getElementById('phoneError').textContent = t('err.phone');
                hasError = true;
            }
            if (!email || !emailPattern.test(email)) {
                document.getElementById('emailError').textContent = t('err.email');
                hasError = true;
            }
            if (!area) {
                document.getElementById('areaError').textContent = t('err.area');
                hasError = true;
            }
            if (!vehicle) {
                document.getElementById('vehicleError').textContent = t('err.vehicle');
                hasError = true;
            }
            if (!vehicleYear) {
                document.getElementById('yearError').textContent = t('err.year');
                hasError = true;
            }

            if (hasError) return;

            if (submitBtn) {
                submitBtn.disabled = true;
                if (submitBtnText) {
                    submitBtnText.textContent = t('form.submittingBtn');
                }
            }

            var langLabel = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang].langName) || 'English';

            var record = {
                "Full Name": fullName,
                "Phone Number": phone,
                "Email Address": email,
                "Boston Area": area,
                "Vehicle": vehicleYear + ' ' + vehicle,
                "Driving Background": document.getElementById('experience').value,
                "Preferred Language": langLabel,
                "Notes / Availability": document.getElementById('comments').value.trim() || 'None',
                "Submitted At": new Date().toLocaleString()
            };

            // 1. Local backup in browser
            try {
                var submissions = JSON.parse(localStorage.getItem('uride_driver_registrations') || '[]');
                submissions.push(record);
                localStorage.setItem('uride_driver_registrations', JSON.stringify(submissions));
            } catch (err) {}

            // 2. Direct email delivery to brandaovicente4@gmail.com via FormSubmit
            var payload = {
                name: fullName,
                phone: phone,
                email: email,
                area: area,
                vehicle: vehicleYear + ' ' + vehicle,
                background: document.getElementById('experience').value,
                preferred_language: langLabel,
                notes: document.getElementById('comments').value.trim() || 'N/A',
                _subject: "New You-Ride Boston Driver Registration (" + langLabel + "): " + fullName,
                _template: "table",
                _captcha: "false"
            };

            // 3. Google Apps Script Webhook URL (configured in GOOGLE_SCRIPT_URL above, with localStorage fallback for testing)
            var googleSheetWebhookUrl = (GOOGLE_SCRIPT_URL || '').trim();
            if (!googleSheetWebhookUrl) {
                try {
                    googleSheetWebhookUrl = (localStorage.getItem('uride_google_sheet_webhook') || '').trim();
                } catch (err) {}
            }

            function sendToFormSubmit(attempt) {
                return fetch(FORMSUBMIT_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }).then(function (response) {
                    if (response.status >= 500 && attempt < 2) {
                        return new Promise(function (resolve) {
                            setTimeout(resolve, 1500);
                        }).then(function () {
                            return sendToFormSubmit(attempt + 1);
                        });
                    }
                    if (!response.ok) {
                        throw new Error('FormSubmit HTTP ' + response.status);
                    }
                    return response.json();
                }).then(function (data) {
                    if (data && (data.success === false || data.success === 'false')) {
                        throw new Error(data.message || 'FormSubmit rejected submission');
                    }
                    return true;
                });
            }

            var formSubmitRequest = sendToFormSubmit(1);

            var sheetRequest = Promise.resolve(false);
            if (googleSheetWebhookUrl) {
                sheetRequest = fetch(googleSheetWebhookUrl, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(record)
                }).then(function () {
                    return true;
                }).catch(function (err) {
                    console.error('Google Sheet submission error:', err);
                    return false;
                });
            }

            formSubmitRequest
                .then(function () {
                    return sheetRequest;
                })
                .then(function () {
                    lastSubmission = {
                        name: fullName,
                        email: email,
                        phone: phone
                    };

                    driverForm.style.display = 'none';
                    if (successBox) {
                        successBox.style.display = 'block';
                        if (successMessage) {
                            successMessage.textContent = t('form.successPersonalMsg')
                                .replace('{name}', fullName)
                                .replace('{email}', email)
                                .replace('{phone}', phone);
                        }
                    }
                })
                .catch(function (err) {
                    console.error('Driver registration submission failed:', err);
                    if (submitError) {
                        submitError.textContent = t('err.submit');
                        submitError.style.display = 'block';
                    }
                })
                .then(function () {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        if (submitBtnText) {
                            submitBtnText.textContent = t('form.submitBtn');
                        }
                    }
                });
        });
    }

    if (registerAnotherBtn) {
        registerAnotherBtn.addEventListener('click', function () {
            lastSubmission = null;
            if (submitError) {
                submitError.textContent = '';
                submitError.style.display = 'none';
            }
            if (driverForm) {
                driverForm.reset();
                driverForm.style.display = 'block';
            }
            if (successBox) {
                successBox.style.display = 'none';
            }
        });
    }
});
