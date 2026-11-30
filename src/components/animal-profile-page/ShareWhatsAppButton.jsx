/* Botón para compartir el perfil de una mascota por WhatsApp (PC y celular) */
const ShareWhatsAppButton = ({ animal }) => {

    /* Link del perfil: usa el dominio donde esté publicada la página */
    const profileURL = `${window.location.origin}/perfil/${animal.id}`;

    const message = `¡Conoce a ${animal.name}! Mira su perfil de adopción: ${profileURL}`;

    /* Sin número de teléfono: WhatsApp deja que la persona elija el destinatario.
       encodeURIComponent convierte espacios y símbolos para que viajen bien en la URL */
    const whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-400 text-white px-4 py-2 rounded cursor-pointer hover:bg-sky-700 hover:font-bold transition duration-300"
        >
            Compartir por WhatsApp
        </a>
    );
}

export default ShareWhatsAppButton;
