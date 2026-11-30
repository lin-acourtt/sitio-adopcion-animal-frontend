const Animal_Card = ({ imageSrc, altText, name, gender, age, ID, status = "Disponible" }) => {
  return (
    <>
      {/* Tarjeta de mascota */}
      <div className="bg-white h-full rounded-lg shadow-md overflow-hidden">
        <img src={imageSrc} alt={altText} className="w-full h-48 object-cover" />
        <div className="mx-2 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-xl font-bold font-assistant">{name}</h2>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-teal-100 text-teal-800">
              {status}
            </span>
          </div>
          <p className="text-gray-700 mb-4">{gender}</p>
          <p className="text-gray-700 mb-4">{age}</p>
          <Link to={`/perfil/${ID}`}>
            <button className="bg-teal-400 hover:bg-pink1 cursor-pointer px-4 py-2 rounded">
              Ver perfil
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};
export default Animal_Card;