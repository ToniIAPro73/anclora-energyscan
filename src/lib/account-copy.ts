import type { PdfLanguage } from '@/lib/preferences';

type MailCopy = { subject: string; title: string; body: string; cta: string; note: string; };
type AccountCopy = {
  notice: string;
  noticeCta: string;
  title: string;
  intro: string;
  send: string;
  sent: string;
  sendFailed: string;
  confirm: string;
  signInFirst: string;
  invalid: string;
  already: string;
  signInAgain: string;
  confirmed: string;
  back: string;
  providerRequired: string;
  userUnverified: string;
  dismiss: string;
  verifyMail: MailCopy;
  resetMail: MailCopy;
};

/** E-mail verification and password reset copy (UI and messages), in the seven app languages. */
export const accountCopy: Record<PdfLanguage, AccountCopy> = {
  es: {
    notice: "Verifica tu correo para usar los permisos de proveedor, profesional o administración.",
    noticeCta: "Verificar",
    title: "Verifica tu correo",
    intro: "Te enviaremos un enlace de un solo uso. Ábrelo con la sesión de esta cuenta iniciada.",
    send: "Enviar enlace de verificación",
    sent: "Enlace enviado. Revisa tu correo (también el spam). Caduca en 24 horas.",
    sendFailed: "No se ha podido enviar el correo. Inténtalo de nuevo en unos minutos.",
    confirm: "Confirmar mi correo",
    signInFirst: "Inicia sesión en la cuenta que quieres verificar y vuelve a abrir el enlace del correo.",
    invalid: "El enlace no es válido o ha caducado. Pide uno nuevo.",
    already: "Este correo ya está verificado. Vuelve a iniciar sesión para activar tus permisos.",
    signInAgain: "Volver a iniciar sesión",
    confirmed: "Correo verificado. Inicia sesión de nuevo.",
    back: "Volver al panel",
    providerRequired: "Verifica tu correo antes de registrarte como proveedor.",
    userUnverified: "Este usuario aún no ha verificado su correo.",
    dismiss: "Cerrar aviso",
    verifyMail: { subject: "Verifica tu correo en Anclora EnergyScan", title: "Verifica tu correo", body: "Confirma que esta dirección es tuya. Abre el enlace con la sesión de tu cuenta iniciada.", cta: "Verificar correo", note: "El enlace caduca en 24 horas. Si no has creado esta cuenta, ignora este mensaje." },
    resetMail: { subject: "Restablece tu contraseña de Anclora EnergyScan", title: "Restablecer contraseña", body: "Hemos recibido una solicitud para cambiar tu contraseña.", cta: "Elegir contraseña nueva", note: "El enlace caduca en 1 hora y solo funciona una vez. Si no lo has pedido, ignora este mensaje." },
  },
  ca: {
    notice: "Verifica el correu per usar els permisos de proveïdor, professional o administració.",
    noticeCta: "Verificar",
    title: "Verifica el teu correu",
    intro: "T’enviarem un enllaç d’un sol ús. Obre’l amb la sessió d’aquest compte iniciada.",
    send: "Envia l’enllaç de verificació",
    sent: "Enllaç enviat. Revisa el correu (també el correu brossa). Caduca en 24 hores.",
    sendFailed: "No s’ha pogut enviar el correu. Torna-ho a provar d’aquí a uns minuts.",
    confirm: "Confirma el meu correu",
    signInFirst: "Inicia sessió al compte que vols verificar i torna a obrir l’enllaç del correu.",
    invalid: "L’enllaç no és vàlid o ha caducat. Demana’n un de nou.",
    already: "Aquest correu ja està verificat. Torna a iniciar sessió per activar els permisos.",
    signInAgain: "Torna a iniciar sessió",
    confirmed: "Correu verificat. Inicia sessió de nou.",
    back: "Torna al tauler",
    providerRequired: "Verifica el correu abans de registrar-te com a proveïdor.",
    userUnverified: "Aquest usuari encara no ha verificat el correu.",
    dismiss: "Tanca l’avís",
    verifyMail: { subject: "Verifica el teu correu a Anclora EnergyScan", title: "Verifica el teu correu", body: "Confirma que aquesta adreça és teva. Obre l’enllaç amb la sessió del compte iniciada.", cta: "Verificar correu", note: "L’enllaç caduca en 24 hores. Si no has creat aquest compte, ignora el missatge." },
    resetMail: { subject: "Restableix la contrasenya d’Anclora EnergyScan", title: "Restablir contrasenya", body: "Hem rebut una sol·licitud per canviar la teva contrasenya.", cta: "Triar contrasenya nova", note: "L’enllaç caduca en 1 hora i només funciona una vegada. Si no l’has demanat, ignora el missatge." },
  },
  en: {
    notice: "Verify your email to use provider, professional or administrator permissions.",
    noticeCta: "Verify",
    title: "Verify your email",
    intro: "We will send you a single-use link. Open it while signed in to this account.",
    send: "Send verification link",
    sent: "Link sent. Check your inbox (and spam). It expires in 24 hours.",
    sendFailed: "The email could not be sent. Try again in a few minutes.",
    confirm: "Confirm my email",
    signInFirst: "Sign in to the account you want to verify, then open the link in the email again.",
    invalid: "The link is invalid or has expired. Request a new one.",
    already: "This email is already verified. Sign in again to activate your permissions.",
    signInAgain: "Sign in again",
    confirmed: "Email verified. Please sign in again.",
    back: "Back to dashboard",
    providerRequired: "Verify your email before registering as a provider.",
    userUnverified: "This user has not verified their email yet.",
    dismiss: "Dismiss notice",
    verifyMail: { subject: "Verify your email for Anclora EnergyScan", title: "Verify your email", body: "Confirm that this address is yours. Open the link while signed in to your account.", cta: "Verify email", note: "The link expires in 24 hours. If you did not create this account, ignore this message." },
    resetMail: { subject: "Reset your Anclora EnergyScan password", title: "Reset password", body: "We received a request to change your password.", cta: "Choose a new password", note: "The link expires in 1 hour and works once. If you did not request it, ignore this message." },
  },
  de: {
    notice: "Bestätigen Sie Ihre E-Mail, um Anbieter-, Fachpersonen- oder Administratorrechte zu nutzen.",
    noticeCta: "Bestätigen",
    title: "E-Mail bestätigen",
    intro: "Wir senden Ihnen einen Einmal-Link. Öffnen Sie ihn, während Sie in diesem Konto angemeldet sind.",
    send: "Bestätigungslink senden",
    sent: "Link gesendet. Prüfen Sie Ihr Postfach (auch Spam). Er läuft in 24 Stunden ab.",
    sendFailed: "Die E-Mail konnte nicht gesendet werden. Versuchen Sie es in einigen Minuten erneut.",
    confirm: "Meine E-Mail bestätigen",
    signInFirst: "Melden Sie sich im zu bestätigenden Konto an und öffnen Sie den Link erneut.",
    invalid: "Der Link ist ungültig oder abgelaufen. Fordern Sie einen neuen an.",
    already: "Diese E-Mail ist bereits bestätigt. Melden Sie sich erneut an, um Ihre Rechte zu aktivieren.",
    signInAgain: "Erneut anmelden",
    confirmed: "E-Mail bestätigt. Bitte melden Sie sich erneut an.",
    back: "Zurück zur Übersicht",
    providerRequired: "Bestätigen Sie Ihre E-Mail, bevor Sie sich als Anbieter registrieren.",
    userUnverified: "Dieser Benutzer hat seine E-Mail noch nicht bestätigt.",
    dismiss: "Hinweis schließen",
    verifyMail: { subject: "Bestätigen Sie Ihre E-Mail für Anclora EnergyScan", title: "E-Mail bestätigen", body: "Bestätigen Sie, dass diese Adresse Ihnen gehört. Öffnen Sie den Link angemeldet in Ihrem Konto.", cta: "E-Mail bestätigen", note: "Der Link läuft in 24 Stunden ab. Wenn Sie dieses Konto nicht erstellt haben, ignorieren Sie die Nachricht." },
    resetMail: { subject: "Passwort für Anclora EnergyScan zurücksetzen", title: "Passwort zurücksetzen", body: "Wir haben eine Anfrage zur Änderung Ihres Passworts erhalten.", cta: "Neues Passwort wählen", note: "Der Link läuft in 1 Stunde ab und funktioniert einmal. Falls Sie ihn nicht angefordert haben, ignorieren Sie die Nachricht." },
  },
  fr: {
    notice: "Vérifiez votre e-mail pour utiliser les droits de prestataire, de professionnel ou d’administration.",
    noticeCta: "Vérifier",
    title: "Vérifiez votre e-mail",
    intro: "Nous vous enverrons un lien à usage unique. Ouvrez-le en étant connecté à ce compte.",
    send: "Envoyer le lien de vérification",
    sent: "Lien envoyé. Consultez votre messagerie (et les spams). Il expire dans 24 heures.",
    sendFailed: "L’e-mail n’a pas pu être envoyé. Réessayez dans quelques minutes.",
    confirm: "Confirmer mon e-mail",
    signInFirst: "Connectez-vous au compte à vérifier, puis rouvrez le lien reçu par e-mail.",
    invalid: "Le lien est invalide ou a expiré. Demandez-en un nouveau.",
    already: "Cet e-mail est déjà vérifié. Reconnectez-vous pour activer vos droits.",
    signInAgain: "Se reconnecter",
    confirmed: "E-mail vérifié. Reconnectez-vous.",
    back: "Retour au tableau de bord",
    providerRequired: "Vérifiez votre e-mail avant de vous inscrire comme prestataire.",
    userUnverified: "Cet utilisateur n’a pas encore vérifié son e-mail.",
    dismiss: "Fermer l’avis",
    verifyMail: { subject: "Vérifiez votre e-mail pour Anclora EnergyScan", title: "Vérifiez votre e-mail", body: "Confirmez que cette adresse est la vôtre. Ouvrez le lien en étant connecté à votre compte.", cta: "Vérifier l’e-mail", note: "Le lien expire dans 24 heures. Si vous n’avez pas créé ce compte, ignorez ce message." },
    resetMail: { subject: "Réinitialisez votre mot de passe Anclora EnergyScan", title: "Réinitialiser le mot de passe", body: "Nous avons reçu une demande de changement de mot de passe.", cta: "Choisir un nouveau mot de passe", note: "Le lien expire dans 1 heure et ne fonctionne qu’une fois. Si vous ne l’avez pas demandé, ignorez ce message." },
  },
  it: {
    notice: "Verifica la tua e-mail per usare i permessi di fornitore, professionista o amministratore.",
    noticeCta: "Verifica",
    title: "Verifica la tua e-mail",
    intro: "Ti invieremo un link monouso. Aprilo mentre hai effettuato l’accesso a questo account.",
    send: "Invia link di verifica",
    sent: "Link inviato. Controlla la posta (anche lo spam). Scade tra 24 ore.",
    sendFailed: "Impossibile inviare l’e-mail. Riprova tra qualche minuto.",
    confirm: "Conferma la mia e-mail",
    signInFirst: "Accedi all’account da verificare e riapri il link ricevuto.",
    invalid: "Il link non è valido o è scaduto. Richiedine uno nuovo.",
    already: "Questa e-mail è già verificata. Accedi di nuovo per attivare i permessi.",
    signInAgain: "Accedi di nuovo",
    confirmed: "E-mail verificata. Accedi di nuovo.",
    back: "Torna al pannello",
    providerRequired: "Verifica la tua e-mail prima di registrarti come fornitore.",
    userUnverified: "Questo utente non ha ancora verificato l’e-mail.",
    dismiss: "Chiudi avviso",
    verifyMail: { subject: "Verifica la tua e-mail per Anclora EnergyScan", title: "Verifica la tua e-mail", body: "Conferma che questo indirizzo è tuo. Apri il link dopo aver effettuato l’accesso.", cta: "Verifica e-mail", note: "Il link scade tra 24 ore. Se non hai creato tu l’account, ignora il messaggio." },
    resetMail: { subject: "Reimposta la password di Anclora EnergyScan", title: "Reimposta password", body: "Abbiamo ricevuto una richiesta di modifica della password.", cta: "Scegli una nuova password", note: "Il link scade tra 1 ora e funziona una sola volta. Se non l’hai richiesto, ignora il messaggio." },
  },
  pt: {
    notice: "Verifique o seu e-mail para usar permissões de fornecedor, profissional ou administração.",
    noticeCta: "Verificar",
    title: "Verifique o seu e-mail",
    intro: "Enviaremos uma ligação de utilização única. Abra-a com a sessão desta conta iniciada.",
    send: "Enviar ligação de verificação",
    sent: "Ligação enviada. Consulte o correio (e o spam). Expira em 24 horas.",
    sendFailed: "Não foi possível enviar o e-mail. Tente novamente dentro de alguns minutos.",
    confirm: "Confirmar o meu e-mail",
    signInFirst: "Inicie sessão na conta que quer verificar e volte a abrir a ligação do e-mail.",
    invalid: "A ligação é inválida ou expirou. Peça uma nova.",
    already: "Este e-mail já está verificado. Inicie sessão novamente para ativar as permissões.",
    signInAgain: "Iniciar sessão novamente",
    confirmed: "E-mail verificado. Inicie sessão novamente.",
    back: "Voltar ao painel",
    providerRequired: "Verifique o seu e-mail antes de se registar como fornecedor.",
    userUnverified: "Este utilizador ainda não verificou o e-mail.",
    dismiss: "Fechar aviso",
    verifyMail: { subject: "Verifique o seu e-mail na Anclora EnergyScan", title: "Verifique o seu e-mail", body: "Confirme que este endereço é seu. Abra a ligação com a sessão iniciada.", cta: "Verificar e-mail", note: "A ligação expira em 24 horas. Se não criou esta conta, ignore a mensagem." },
    resetMail: { subject: "Redefina a palavra-passe da Anclora EnergyScan", title: "Redefinir palavra-passe", body: "Recebemos um pedido para alterar a sua palavra-passe.", cta: "Escolher nova palavra-passe", note: "A ligação expira em 1 hora e só funciona uma vez. Se não a pediu, ignore a mensagem." },
  },
};
