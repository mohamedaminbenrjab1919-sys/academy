function CourseCard({ cour }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden">
      <img
        src={cour.image}
        alt={cour.titre}
        className="w-full h-44 object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {cour.titre}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-3">
          {cour.description}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
            {cour.niveau}
          </span>

          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            {cour.categorie}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
